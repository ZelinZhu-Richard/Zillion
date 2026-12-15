import { describe, expect, it } from 'vitest'
import { deck } from '../src/deck'
import { begin, accept, advance } from '../src/game'
import { currentStreak, fresh, load, save, storageKey, update, type Profile } from '../src/progress'

function memory() {
  const values = new Map<string, string>()
  return {
    getItem: (k: string) => values.get(k) ?? null,
    setItem: (k: string, v: string) => {
      values.set(k, v)
    },
  }
}

function fly(profile: Profile, date: string) {
  let game = begin(date, 'daily', Date.parse(date))
  const active = update(profile, game)
  for (const score of [10, 50, 80, 100]) {
    const hit = deck(date)[0].answers.find((h) => h.score === score)!
    game = accept(game, hit, game.deadline - 1)
  }
  return update(active, advance(game, Infinity))
}

describe('saved progress', () => {
  it('starts fresh if storage is empty, corrupt or blocked', () => {
    const db = memory()
    for (const raw of ['', '{broken', 'null', '{"active":{},"daily":{},"games":7}']) {
      db.setItem(storageKey, raw)
      expect(load(0, db)).toEqual({ profile: fresh(), game: null })
    }
    function denied(): never {
      throw new Error('unavailable')
    }
    expect(load(0, { getItem: denied }).profile).toEqual(fresh())
    expect(save(fresh(), { setItem: denied })).toBe(false)
  })
  it('restores an in-progress clock, answers, settings and results exactly once', () => {
    const db = memory()
    const seed = '2026-12-15'
    const start = Date.parse(seed)
    const match = accept(begin(seed, 'daily', start), deck(seed)[0].answers[0], start + 10)
    const profile = update({ ...fresh(), sound: false, reduced: true }, match)
    expect(save(profile, db)).toBe(true)
    expect(load(start + 15000, db)).toEqual({ profile, game: match })
    expect(load(start + 22000, db).game?.index).toBe(1)
    const result = load(start + 110000, db)
    expect(result.game?.phase).toBe('done')
    expect(result.profile).toMatchObject({
      active: null,
      games: 1,
      streak: 1,
      record: 10,
      daily: result.game,
    })
    expect(update(result.profile, result.game!)).toEqual(result.profile)
    save(result.profile, db)
    expect(load(start + 130000, db)).toEqual({ profile: result.profile, game: null })
  })
  it('stores each discovery once and keeps the selected design and high score', () => {
    const profile = fly(fresh(), '2026-12-17')
    const practice = begin('2026-12-17', 'challenge', 4, 100)
    const sameHits = { ...practice, guesses: profile.daily!.guesses }
    const completed = update(update(profile, sameHits), advance(sameHits, Infinity))
    expect(completed.games).toBe(2)
    expect(completed.streak).toBe(1)
    expect(Object.keys(completed.discoveries)).toHaveLength(3)
    const db = memory()
    save({ ...completed, ship: 1 }, db)
    expect(load(10, db).profile).toEqual({ ...completed, ship: 1 })
    const empty = begin('test', 'unlimited', 5)
    expect(update(update(completed, empty), advance(empty, Infinity)).record).toBe(100)
  })
  it('continues a daily streak across UTC New Year, then resets after a missed day', () => {
    const first = fly(fresh(), '2026-12-31')
    const second = fly(first, '2027-01-01')
    expect(second.streak).toBe(2)
    expect(currentStreak(second, Date.parse('2027-01-02T23:59:59Z'))).toBe(2)
    expect(currentStreak(second, Date.parse('2027-01-03'))).toBe(0)
    expect(fly(second, '2027-01-03').streak).toBe(1)
  })
})
