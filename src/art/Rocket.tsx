import { Pixels } from './pixels'

export const ships = [
  { name: 'Comet', needs: 0, colors: ['#ffb76b', '#ff5b38', '#e1243d', '#941c50'] },
  { name: 'Mint', needs: 3, colors: ['#c5ffbe', '#46eab6', '#169eae', '#275c91'] },
  { name: 'Nova', needs: 10, colors: ['#ffc8ff', '#f76fde', '#ab4ad7', '#56268c'] },
  { name: 'Sol', needs: 25, colors: ['#fffec2', '#ffe250', '#fc951b', '#c25235'] },
]
const line = '#180e40'
function hull(colors: string[], model: number) {
  const [light, main, shade, deep] = colors
  const p = new Pixels(40, 48)
  // Fins
  for (let y = 20; y < 45; y++) {
    const l = Math.max(1, 12 - Math.floor((y - 20) * 0.88))
    const r = Math.min(14, 5 + Math.floor((44 - y) * 1.1))
    for (let x = l; x <= r; x++) {
      p.set(
        x,
        y,
        x < l + 2 || x > r - 2 || y >= 43 ? line : x === l + 2 ? light : x > 7 ? deep : x > 5 ? shade : main,
      )
      p.set(39 - x, y, x < l + 2 || x > r - 2 || y >= 43 ? line : x === l + 2 ? main : x < 5 ? shade : deep)
    }
  }
  // Thruster and ceramic body
  p.rect(11, 38, 18, 6, line)
  p.rect(13, 40, 14, 2, '#4a406e')
  p.rect(14, 40, 3, 2, '#9584aa')
  p.rect(10, 42, 20, 4, line)
  p.rect(12, 43, 16, 1, '#8272a0')
  const widths = [
    2, 3, 4, 5, 6, 7, 8, 8, 9, 9, 10, 10, 11, 11, 11, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13, 13,
    13, 12, 12, 12, 12, 11, 11, 11, 10, 10, 9, 9,
  ]
  for (let y = 0; y < widths.length; y++) {
    const w = widths[y]
    for (let x = 20 - w; x < 20 + w; x++) {
      const dx = x - 20 + w
      const right = 19 + w - x
      const tip = 11 - (Math.abs(x - 19.5) > 6 ? 2 : Math.abs(x - 19.5) > 3 ? 1 : 0)
      let c =
        dx < 4 ? '#ffead9' : right < 4 ? '#776697' : right < 7 ? '#acafdd' : right < 9 ? '#dfe3ff' : '#fffef4'
      if (y <= tip || y >= 35) c = dx < 4 ? light : right < 5 ? deep : right < 8 ? shade : main
      if (y === tip + 1 || y === 34) c = y === 34 ? '#554266' : deep
      if (dx < 2 || right < 2 || y < 2 || y >= 39) c = line
      p.set(x, y, c)
    }
  }
  p.rect(17, 5, 2, 2, '#fff5de')
  p.rect(16, 7, 2, 1, '#fff5de')
  if (model === 1) p.rect(12, 31, 15, 2, shade)
  if (model === 2) {
    p.rect(5, 17, 2, 7, line)
    p.oval(5, 16, 2, 2, line)
    p.oval(5, 16, 1, 1, main)
  }
  if (model === 3) {
    for (const x of [11, 26]) p.rect(x, 12, 3, 21, main)
  }
  // Porthole, including the pilot's two eyes and reflected sunlight
  p.oval(19.5, 23, 9.3, 9, '#a3a2c6')
  p.oval(19.5, 22, 9.3, 9.2, line)
  p.oval(19.5, 22, 7.7, 7.6, '#66629b')
  p.oval(19.5, 21.5, 7.4, 7, '#d7dcfa')
  p.oval(19.5, 22, 6.6, 6.4, line)
  p.oval(19.5, 22, 5.6, 5.4, '#2075ce')
  p.oval(19.5, 21, 5.2, 4.4, '#3bcefa')
  p.oval(19, 20, 4, 2.7, '#87f7ff')
  p.rect(16, 19, 2, 2, 'white')
  p.rect(18, 18, 2, 1, 'white')
  p.rect(17, 21, 2, 4, line)
  p.rect(22, 21, 2, 4, line)
  p.rect(12, 32, 2, 1, '#a3a2c6')
  p.rect(25, 32, 2, 1, '#716b94')
  return p.paths()
}
const bodies = ships.map((s, i) => hull(s.colors, i))
export function Rocket({ model = 0, fire = true }: { model?: number; fire?: boolean }) {
  return (
    <svg
      className="rocket"
      aria-hidden="true"
      viewBox={'0 0 40 ' + (fire ? 65 : 46)}
      shapeRendering="crispEdges"
    >
      {fire && (
        <g className="flame">
          <path fill="#ff5d20" d="M12 44h16v6h-2v4h-2v4h-2v4h-1v2h-2v-3h-2v-4h-2v-4h-2v-4h-1z" />
          <path fill="#ffbf29" d="M14 45h12v5h-2v3h-2v4h-1v3h-2v-4h-2v-3h-1v-4h-2z" />
          <path fill="#ffffb4" d="M16 45h8v4h-2v4h-1v2h-2v-3h-1v-3h-2z" />
          <path fill="#fff" d="M18 45h4v4h-1v2h-2v-2h-1z" />
        </g>
      )}
      {bodies[model] ?? bodies[0]}
    </svg>
  )
}
