import { Pixels } from './pixels'

// Every glyph is drawn on the same 16-row grid, from the bottom shadow up.
function makeTitle() {
  const ink = new Pixels(113, 28)
  const face: [number, number, number][] = []
  const glyphs = [
    ['Z', 16],
    ['I', 6],
    ['L', 13],
    ['L', 13],
    ['I', 6],
    ['O', 16],
    ['N', 16],
  ] as const
  let start = 5
  for (const [letter, w] of glyphs) {
    for (let y = 0; y < 16; y++)
      for (let x = 0; x < w; x++) {
        let fill = true
        const edge = Math.min(y, 15 - y)
        switch (letter) {
          case 'Z':
            fill = edge < 4 || Math.abs(x - (15 - y)) <= 3
            break
          case 'L':
            fill = x < 6 || y >= 12
            break
          case 'O': {
            const rim = Math.min(x, w - 1 - x)
            fill = (rim < 5 || edge < 4 || (rim === 5 && edge === 4)) && rim + edge >= 2
            break
          }
          case 'N':
            fill = x < 5 || x >= w - 5 || Math.abs(x - (y * 0.65 + 3)) < 3.2
            break
        }
        if (fill) face.push([start + x + Math.floor((15 - y) / 4), y + 3, y])
      }
    start += w + 3
  }
  const occupied = new Set(face.map(([x, y]) => y * ink.width + x))
  const has = (x: number, y: number) => occupied.has(y * ink.width + x)
  for (const [x, y] of face) {
    ink.rect(x - 2, y - 2, 5, 10, '#140e42')
    ink.rect(x - 3, y + 3, 5, 6, '#140e42')
  }
  for (const [x, y] of face) ink.rect(x - 2, y + 2, 3, 5, '#522581')
  for (const [x, y] of face) ink.rect(x - 1, y, 3, 5, '#a7375a')
  for (const [x, y] of face) ink.rect(x - 1, y - 1, 3, 4, '#f97027')
  for (const [x, y, i] of face) {
    const light = !has(x, y - 1) || !has(x - 1, y)
    const shadow = !has(x, y + 1) || !has(x + 1, y)
    ink.set(
      x,
      y,
      light
        ? '#ffffec'
        : shadow
          ? '#ffb239'
          : i < 6
            ? '#fffde4'
            : i < 8
              ? '#fff4b8'
              : i < 11
                ? '#ffe367'
                : i < 14
                  ? '#ffd142'
                  : '#ffc135',
    )
  }
  return ink.svg()
}

const title = makeTitle()
export function Logo() {
  return (
    <h1 className="logo" aria-label="Zillion">
      {title}
      <i className="glint" />
      <i className="glint" />
      <i className="glint" />
    </h1>
  )
}
