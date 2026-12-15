import { describe, expect, it, vi } from 'vitest'
import { match, normalize, points, prompt, type Prompt } from '../src/content'
import { deck, newSeed, prompts, readChallenge, rounds } from '../src/deck'
import { accept, advance, begin, best, reveal, revealTime, roundTime, total, utcDay } from '../src/game'

const sample = prompt('sample', 'Name a fruit', [
  'Apple, Pear',
  'Peach',
  'Berry, Cherry',
  'Dragon fruit|Pitaya',
  'Cupuaçu',
])
const [apple, pear, peach, berry, cherry, dragon, winner] = sample.answers

describe('matching', () => {
  it('scores the five examples from the rules and avoids guessing short abbreviations', () => {
    const countries = prompts.find((p) => p.id === 'country')!
    const scores = ['France', 'Thailand', 'Mongolia', 'Kiribati', 'Tuvalu'].map(
      (name) => countries.lookup.get(normalize(name))?.score,
    )
    expect(scores).toEqual(points)
    expect(match(countries, 'U').kind).toBe('unknown')
    expect(match(countries, 'U.S.A.')).toMatchObject({ kind: 'accepted', hit: { name: 'United States' } })
  })

  it('handles punctuation, accents, articles, plurals and aliases before checking repeats', () => {
    expect(normalize('C++ / C# & ŁÆßø')).toBe('cpluspluscsharpandlaesso')
    for (const [guess, hit] of [
      [' CUPUACU! ', winner],
      ['the dragon-fruits', dragon],
      ['PITAYA', dragon],
      ['Berries', berry],
      ['the peaches', peach],
    ] as const)
      expect(match(sample, guess)).toEqual({ kind: 'accepted', hit })
    expect(match(sample, 'Pitaya', [dragon])).toEqual({ kind: 'repeat', hit: dragon })
  })

  it('accepts a unique one-edit typo from four characters and catches corrected repeats', () => {
    for (const guess of ['applle', 'aple', 'appke', 'appel', 'pitay']) {
      const hit = guess === 'pitay' ? dragon : apple
      expect(match(sample, guess)).toEqual({ kind: 'accepted', hit })
      expect(match(sample, guess, [{ ...hit }])).toEqual({ kind: 'repeat', hit })
    }
    for (const guess of ['', '?!', 'pea', 'apqqe', 'peach pie']) {
      expect(match(sample, guess).kind).toBe('unknown')
    }
  })

  it('prefers exact matches and only treats distinct nearby answers as ambiguous', () => {
    const ambiguous = prompt('test', 'Test', ['Bat', 'Mate', 'Gate', 'Dog', 'Fish'])
    expect(match(ambiguous, 'gate')).toEqual({ kind: 'accepted', hit: ambiguous.answers[2] })
    expect(match(ambiguous, 'late').kind).toBe('unknown')
    const aliases = prompt('test', 'Test', ['Bat', 'Grey|Gray', 'Gate', 'Dog', 'Fish'])
    expect(match(aliases, 'gry')).toEqual({ kind: 'unknown' })
    expect(match(aliases, 'groy')).toEqual({ kind: 'accepted', hit: aliases.answers[1] })
  })

  it('scores a corrected legendary answer on the first submission', () => {
    const result = match(sample, 'cupuac')
    if (result.kind !== 'accepted') throw new Error('Expected a corrected answer')
    const game = accept(begin('a', 'unlimited', 0), result.hit, 1)
    expect(game.guesses[0]).toEqual([winner])
    expect(total(game)).toBe(100)
    expect(game.phase).toBe('reveal')
  })

  it('rejects conflicting names after normalization', () => {
    expect(() => prompt('test', 'Test', ['Apple|Pomme', 'Pommé', 'A', 'B', 'C'])).toThrow(/ambiguous/)
  })
})

describe('scoring and clock', () => {
  it('keeps the first best answer, ignoring repeats and lower scores', () => {
    const initial = begin('a', 'unlimited', 0)
    expect(best([])).toBeUndefined()
    const game = [apple, berry, cherry, pear, { ...berry }].reduce((g, hit) => accept(g, hit, 1), initial)
    expect(game.guesses[0]).toEqual([apple, berry, cherry, pear])
    expect(best(game.guesses[0])).toEqual(berry)
    expect(total(initial)).toBe(0)
    expect(total(game)).toBe(50)
    const next = advance(reveal(game, 2), 2 + revealTime)
    expect(total(accept(next, dragon, next.deadline - 1))).toBe(130)
  })

  it('accepts the last millisecond but rejects the deadline and reveal inputs', () => {
    const initial = begin('a', 'daily', 100)
    expect(initial.deadline).toBe(20_100)
    const end = initial.deadline
    const game = accept(initial, peach, end - 1)
    expect(game.phase).toBe('play')
    const locked = accept(game, winner, end)
    expect(locked).toMatchObject({ phase: 'reveal', deadline: end + revealTime })
    expect(total(locked)).toBe(25)
    expect(accept(locked, winner, locked.deadline - 1)).toEqual(locked)
    expect(advance(locked, locked.deadline)).toMatchObject({
      index: 1,
      phase: 'play',
      deadline: locked.deadline + roundTime,
    })
  })

  it('catches up after a background pause without applying a stale guess to the next round', () => {
    const game = begin('a', 'daily', 0)
    const interval = roundTime + revealTime
    const late = accept(game, winner, 3 * interval + 1)
    expect(late).toMatchObject({ index: 3, phase: 'play', deadline: 3 * interval + roundTime })
    expect(total(late)).toBe(0)
    expect(advance(late, rounds * interval - 1).phase).toBe('reveal')
    expect(advance(late, rounds * interval).phase).toBe('done')
  })

  it('ends each round early on a legendary hit and caps a full run at 500', () => {
    let game = begin('a', 'challenge', 0, 350)
    for (const [index, p] of deck(game.seed).entries()) {
      expect(game).toMatchObject({ phase: 'play', index })
      const now = game.deadline - 5000
      game = accept(
        game,
        p.answers.find((hit) => hit.score === 100)!,
        now,
      )
      expect(game).toMatchObject({ phase: 'reveal', deadline: now + revealTime })
      expect(total(game)).toBe(100 * (index + 1))
      game = advance(game, game.deadline)
    }
    expect(game).toMatchObject({ phase: 'done', index: 4, mode: 'challenge', target: 350 })
    expect(total(game)).toBe(500)
    expect(accept(game, apple, game.deadline + 1)).toEqual(game)
  })
})

describe('decks and challenges', () => {
  it('preserves earlier daily games and links while introducing the expanded deck', () => {
    const ids = (seed: string) => deck(seed).map((p) => p.id)
    expect(ids('2026-12-15')).toEqual(['fruit', 'capital', 'sport', 'hospital-job', 'instrument'])
    expect(ids('583686396-2723446913')).toEqual([
      'dance', 'world-cup-host', 'uk-city', 'nuts-seeds', 'stationery',
    ])
    expect(ids('2026-12-16')).toEqual(['emotion', 'hospital-job', 'camp-gear', 'shell-animal', 'novelist'])
    const fresh = new Set(prompts.slice(103))
    expect(fresh.size).toBe(50)
    for (let i = 0; i < 500; i++) {
      const flight = deck('v2-' + i + '-7')
      expect(flight.some((p) => fresh.has(p))).toBe(true)
      expect(new Set(flight).size).toBe(5)
    }
  })

  it('changes the daily seed at UTC midnight regardless of time zone', () => {
    const midnight = Date.parse('2026-12-31T19:00:00-05:00')
    expect(utcDay(midnight - 1)).toBe('2026-12-31')
    expect(utcDay(midnight)).toBe('2027-01-01')
    expect(utcDay(midnight + 86_399_999)).toBe('2027-01-01')
  })

  it('deals reproducible, varied five-subject games over a year', () => {
    const groups = import.meta.glob<Prompt[]>('../src/data/*.ts', { eager: true, import: 'default' })
    const subject = new Map(
      Object.entries(groups).flatMap(([file, list]) => list.map((p) => [p.id, file] as const)),
    )
    expect(subject.size).toBe(prompts.length)
    const seen = new Set<string>()
    const played = new Set<string>()
    for (let day = 1; day <= 365; day++) {
      const seed = utcDay(Date.UTC(2027, 0, day))
      const game = deck(seed)
      const ids = game.map((p) => p.id)
      ids.forEach((id) => played.add(id))
      expect(ids).toHaveLength(5)
      expect(new Set(ids.map((id) => subject.get(id))).size).toBe(5)
      expect(deck(seed).map((p) => p.id)).toEqual(ids)
      seen.add(ids.join(','))
    }
    expect(seen.size).toBeGreaterThan(350)
    expect(played.size).toBe(prompts.length)
  })

  it('retries a repeated deck and produces a playable challenge link', () => {
    const previous = deck('v2-0-1').map((p) => p.id)
    let index = 0
    vi.stubGlobal('crypto', { getRandomValues: () => Uint32Array.of(index++, 1) })
    try {
      const seed = newSeed(previous)
      expect(seed.startsWith('v2-')).toBe(true)
      expect(deck(seed).some((p) => previous.includes(p.id))).toBe(false)
      expect(readChallenge('#race=' + seed + '.350')).toEqual({ seed, target: 350 })
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('parses share links and rejects invalid seeds, scores and extra input', () => {
    for (const target of [0, 175, 500]) {
      expect(readChallenge('#race=2027-01-01.' + target)).toEqual({ seed: '2027-01-01', target })
    }
    for (const hash of [
      '',
      'race=a.10',
      '#race=.10',
      '#race=' + 'a'.repeat(33) + '.10',
      '#race=x/y.10',
      '#race=a.505',
      '#race=a.17',
      '#race=a.-5',
      '#race=a.10&b',
    ]) {
      expect(readChallenge(hash)).toBeNull()
    }
  })
})

describe('prompt quality', () => {
  it('offers at least 153 distinct prompts', () => {
    expect(prompts.length).toBeGreaterThanOrEqual(153)
    expect(new Set(prompts.map((p) => p.id)).size).toBe(prompts.length)
    expect(new Set(prompts.map((p) => p.text)).size).toBe(prompts.length)
    expect(points).toEqual([10, 25, 50, 80, 100])
  })

  it.each(prompts)('$id has playable tiers and consistent aliases', (p) => {
    expect(p.id).toMatch(/^[a-z0-9-]+$/)
    expect(p.text.trim()).not.toBe('')
    expect(new Set(p.answers.map((h) => h.score))).toEqual(new Set(points))
    expect(p.answers.filter((h) => h.score === 10).length).toBeGreaterThanOrEqual(2)
    expect(p.answers.filter((h) => h.score === 100).length).toBeGreaterThanOrEqual(2)
    for (const hit of p.answers) expect(p.lookup.get(normalize(hit.name))).toBe(hit)
    for (const [alias, hit] of p.lookup) {
      const result = match(p, alias)
      expect(result.kind === 'accepted' && result.hit === hit, alias).toBe(true)
    }
  })
})
