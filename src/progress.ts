import { type Game, total, utcDay, advance } from './game'
import type { Hit } from './content'
import { deck, rounds } from './deck'

export interface Profile {
  sound: boolean
  reduced: boolean
  ship: number
  games: number
  record: number
  streak: number
  discoveries: Record<string, Hit & { category: string }>
  daily: Game | null
  active: Game | null
  previous: string[]
}

export function fresh(): Profile {
  return {
    sound: true,
    reduced: false,
    ship: 0,
    games: 0,
    record: 0,
    streak: 0,
    discoveries: {},
    daily: null,
    active: null,
    previous: [],
  }
}
export function currentStreak(profile: Profile, now: number) {
  return profile.daily && profile.daily.seed >= utcDay(now - 86400000) ? profile.streak : 0
}

export function update(profile: Profile, game: Game): Profile {
  if (game.phase !== 'done') return { ...profile, active: game }
  if (!profile.active || (game.mode === 'daily' && profile.daily?.seed === game.seed)) return profile
  const daily = game.mode === 'daily'
  const prompts = deck(game.seed)
  const discoveries = { ...profile.discoveries }
  game.guesses.forEach((hits, i) => {
    for (const hit of hits)
      if (hit.score >= 50) {
        const p = prompts[i]
        discoveries[p.id + ':' + hit.name] = { ...hit, category: p.text }
      }
  })
  return {
    ...profile,
    active: null,
    previous: prompts.map((p) => p.id),
    games: profile.games + 1,
    discoveries,
    record: Math.max(profile.record, total(game)),
    daily: daily ? game : profile.daily,
    streak: daily ? currentStreak(profile, Date.parse(game.seed)) + 1 : profile.streak,
  }
}

export const storageKey = 'zillion.v1'
function validGame(game: Game | null) {
  return (
    game === null ||
    (game &&
      typeof game.seed === 'string' &&
      Number.isInteger(game.index) &&
      game.index >= 0 &&
      game.index < rounds &&
      Number.isFinite(game.deadline) &&
      ['play', 'reveal', 'done'].includes(game.phase) &&
      ['daily', 'challenge', 'unlimited'].includes(game.mode) &&
      (game.mode !== 'daily' ||
        (Number.isFinite(Date.parse(game.seed)) && /^\d{4}-\d\d-\d\d$/.test(game.seed))) &&
      Array.isArray(game.guesses) &&
      game.guesses.length === rounds &&
      game.guesses.every(
        (group) =>
          Array.isArray(group) &&
          group.every((h) => h && typeof h.name === 'string' && typeof h.score === 'number'),
      ))
  )
}

export function load(now: number, storage?: Pick<Storage, 'getItem'>) {
  let profile = fresh()
  try {
    const saved: Profile | null = JSON.parse((storage ?? localStorage).getItem(storageKey) ?? 'null')
    if (
      saved &&
      typeof saved === 'object' &&
      validGame(saved.active) &&
      validGame(saved.daily) &&
      Array.isArray(saved.previous) &&
      saved.discoveries &&
      typeof saved.discoveries === 'object' &&
      Object.values(saved.discoveries).every(
        (d) => d && typeof d.name === 'string' && typeof d.category === 'string',
      ) &&
      [saved.games, saved.record, saved.streak, saved.ship].every((n) => Number.isInteger(n) && n >= 0) &&
      saved.ship <= 3 &&
      typeof saved.sound === 'boolean'
    )
      profile = { ...saved, reduced: saved.reduced === true }
  } catch {
    /* Private browsing and damaged saves should not prevent play. */
  }
  const game = profile.active ? advance(profile.active, now) : null
  return { profile: game ? update(profile, game) : profile, game }
}

export function save(profile: Profile, storage?: Pick<Storage, 'setItem'>) {
  try {
    ;(storage ?? localStorage).setItem(storageKey, JSON.stringify(profile))
    return true
  } catch {
    return false
  }
}
