export const points = [10, 25, 50, 80, 100] as const
export type Score = (typeof points)[number]
export const rarity = { 10: 'Common', 25: 'Unusual', 50: 'Rare', 80: 'Epic', 100: 'Legendary' }
export type Hit = { name: string; score: Score }
export type Prompt = {
  id: string
  text: string
  answers: Hit[]
  lookup: Map<string, Hit>
}

export function normalize(input: string) {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/ß/g, 'ss')
    .replace(/ø/g, 'o')
    .replace(/ł/g, 'l')
    .replace(/æ/g, 'ae')
    .replace(/\+/g, 'plus')
    .replace(/#/g, 'sharp')
    .replace(/&/g, 'and')
    .replace(/[^\p{L}\p{N}]/gu, '')
}

export function prompt(id: string, text: string, tiers: [string, string, string, string, string]): Prompt {
  const answers: Hit[] = []
  const lookup = new Map<string, Hit>()
  tiers.forEach((row, index) => {
    for (const entry of row.split(',')) {
      const names = entry.split('|').map((n) => n.trim())
      const hit = { name: names[0], score: points[index] }
      answers.push(hit)
      for (const name of names) {
        const key = normalize(name)
        if (!key || (lookup.has(key) && lookup.get(key) !== hit))
          throw new Error(id + ' ambiguous entry: ' + name + ' / ' + lookup.get(key)?.name)
        lookup.set(key, hit)
      }
    }
  })
  return { id, text, answers, lookup }
}

function variant(p: Prompt, word: string) {
  // Never complete abbreviations such as "U" to "US" or "C" to "Cs".
  if (word.length < 3) return
  const plural = /[^aeiou]y$/.test(word)
    ? word.slice(0, -1) + 'ies'
    : /(s|ch|sh|x|z)$/.test(word)
      ? word + 'es'
      : word + 's'
  if (p.lookup.has(plural)) return p.lookup.get(plural)
  if (word.length < 4 || !/[^s]s$/.test(word)) return
  const simple = p.lookup.get(word.slice(0, -1))
  if (simple) return simple
  if (/ies$/.test(word)) return p.lookup.get(word.slice(0, -3) + 'y')
  if (/(s|ch|sh|x|z)es$/.test(word)) return p.lookup.get(word.slice(0, -2))
}

// Exactly one insertion, deletion, substitution or adjacent transposition.
function near(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false
  if (a.length > b.length) return near(b, a)
  let i = 0
  while (i < a.length && a[i] === b[i]) i++
  if (a.length !== b.length) return a.slice(i) === b.slice(i + 1)
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2))
  )
}

function autocorrect(p: Prompt, key: string): Hit | undefined {
  if (key.length < 4) return
  let candidate: Hit | undefined
  for (const [alias, hit] of p.lookup) {
    if (!near(key, alias)) continue
    // Several spellings can point to one answer. Never choose between two answers.
    if (candidate && candidate !== hit) return
    candidate = hit
  }
  return candidate
}

export type Match = { kind: 'accepted' | 'repeat'; hit: Hit } | { kind: 'unknown' }
export function match(p: Prompt, guess: string, found: Hit[] = []): Match {
  const key = normalize(guess)
  const withoutArticle = key.startsWith('the') ? normalize(guess.trim().replace(/^the\s+/i, '')) : key
  const hit = p.lookup.get(key) ?? p.lookup.get(withoutArticle) ?? variant(p, withoutArticle) ?? autocorrect(p, key)
  if (!hit) return { kind: 'unknown' }
  return { kind: found.some((f) => f.name === hit.name) ? 'repeat' : 'accepted', hit }
}
