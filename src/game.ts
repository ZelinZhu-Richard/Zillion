import type { Hit } from './content'
import { rounds } from './deck'

export const roundTime = 20_000
export const revealTime = 1_600
export type Mode = 'daily' | 'unlimited' | 'challenge'
export interface Game {
  seed: string
  mode: Mode
  target?: number
  index: number
  phase: 'play' | 'reveal' | 'done'
  deadline: number
  guesses: Hit[][]
}
export function begin(seed: string, mode: Mode, now: number, target?: number): Game {
  return {
    seed,
    mode,
    target,
    index: 0,
    phase: 'play',
    deadline: now + roundTime,
    guesses: Array.from({ length: rounds }, () => []),
  }
}
export function best(hits: Hit[]) {
  return hits.reduce<Hit | undefined>((high, h) => (!high || high.score < h.score ? h : high), undefined)
}
export function total(game: Game) {
  return game.guesses.reduce((sum, round) => sum + (best(round)?.score ?? 0), 0)
}
export function reveal(game: Game, now: number): Game {
  if (game.phase !== 'play') return game
  return { ...game, phase: 'reveal', deadline: Math.min(game.deadline, now) + revealTime }
}
export function accept(game: Game, hit: Hit, now: number): Game {
  if (game.phase !== 'play' || now >= game.deadline) return advance(game, now)
  const guesses = game.guesses.slice()
  if (guesses[game.index].some((g) => g.name === hit.name)) return game
  guesses[game.index] = [...guesses[game.index], hit]
  const next = { ...game, guesses }
  return hit.score === 100 ? reveal(next, now) : next
}
// Use absolute deadlines so slow frames, background tabs and reloads don't
// extend the daily clock or lose the final accepted answer.
export function advance(game: Game, now: number): Game {
  let next = game
  while (next.phase !== 'done' && now >= next.deadline) {
    if (next.phase === 'play') next = reveal(next, next.deadline)
    else if (next.index === rounds - 1) next = { ...next, phase: 'done' }
    else next = { ...next, phase: 'play', index: next.index + 1, deadline: next.deadline + roundTime }
  }
  return next
}
export function utcDay(now = Date.now()) {
  return new Date(now).toISOString().slice(0, 10)
}
