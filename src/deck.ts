import geography from './data/geography'
import animals from './data/animals'
import food from './data/food'
import science from './data/science'
import sports from './data/sports'
import entertainment from './data/entertainment'
import everyday from './data/everyday'
import household from './data/household'
import outings from './data/outings'
import words from './data/words'
import machines from './data/machines'
import nature from './data/nature'

const original = [geography, animals, food, science, sports, entertainment, everyday]
const additions = [household, outings, words, machines, nature]
const groups = [...original, ...additions]
export const prompts = groups.flat()
export const rounds = 5
const easy = new Set([
  'fruit',
  'country',
  'color',
  'sport',
  'pizza-topping',
  'dog-breed',
  'fish',
  'vegetable',
  'bird',
  'instrument',
  'ice-cream',
  'shape',
  'weather',
  'dance',
  'ball-sport',
  'footwear',
  'hat',
  'bread',
  'us-state',
  'insect',
  'kitchen-tool',
  'bathroom',
  'toy',
  'clothes',
  'beach-bag',
  'fair-food',
  'picnic',
  'emotion',
  'animal-sound',
  'family',
  'car-brand',
  'car-part',
  'wheels',
  'farm-animal',
  'night-sky',
  'underground',
])

// Keep the first round approachable, with a different subject for every round.
export function deck(seed: string) {
  // Keep historical daily runs and unversioned challenge links reproducible.
  const newDaily = /^\d{4}-\d{2}-\d{2}$/.test(seed) && seed >= '2026-12-16'
  const dealSeed = newDaily ? 'v2-' + seed : seed
  const expanded = dealSeed.startsWith('v2-')
  let state = 2166136261
  for (const c of dealSeed) state = Math.imul(state ^ c.charCodeAt(0), 16777619)
  function take<T>(items: T[]) {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return items.splice((state >>> 0) % items.length, 1)[0]
  }
  const pool = (expanded ? groups : original).slice()
  const first = take(pool)
  const result = [take(first.filter((p) => easy.has(p.id)))]
  while (result.length < rounds) {
    // Every expanded flight includes at least one question from the new subjects.
    const needsNew = expanded && result.length === rounds - 1 && additions.every((group) => pool.includes(group))
    const group = take(needsNew ? additions.slice() : pool)
    result.push(take(group.slice()))
  }
  return result
}

export function newSeed(avoid: string[]) {
  let seed = ''
  for (let attempt = 0; attempt < 50; attempt++) {
    seed = 'v2-' + crypto.getRandomValues(new Uint32Array(2)).join('-')
    if (!deck(seed).some((p) => avoid.includes(p.id))) break
  }
  return seed
}

export function readChallenge(hash: string) {
  const m = /^#race=([a-z0-9-]{1,32})\.(\d{1,3})$/.exec(hash)
  if (!m || +m[2] > 500 || +m[2] % 5 !== 0) return null
  return { seed: m[1], target: +m[2] }
}
