import { memo } from 'react'
import { Pixels } from './pixels'

function dice(seed: number) {
  let n = seed
  return () => ((n = (Math.imul(n, 1664525) + 1013904223) | 0) >>> 0) / 4294967296
}

function saturn() {
  const p = new Pixels(92, 64)
  const rand = dice(884)
  const disk = ['#ffe69e', '#ffbd72', '#ff975c', '#ff7859', '#e75367', '#bf4778', '#923e85']
  const shifts = [
    0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, -1, -1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0, 0, 0, 0, 0,
  ]
  for (let y = -32; y < 32; y++)
    for (let x = -46; x < 46; x++) {
      const a = x * 0.944 - y * 0.33,
        b = x * 0.33 + y * 0.944
      const r = Math.hypot(x, y)
      const ring = Math.hypot(a, b * 5)
      let c = ''
      if (r <= 23) {
        const band = Math.max(0, Math.floor(21 + b - 0.004 * a * a))
        const d = Math.hypot(x + 10, y + 14)
        const tint = Math.max(0, Math.min(6, Math.floor(d / 6.8) + (shifts[band] ?? 0)))
        c = disk[tint]
        if (r > 21.8 && y < 0 && x < 15) c = '#ffe999'
        if (b > 2 && ring > 23 && ring < 40) c = disk[Math.min(6, tint + 1)]
        if (rand() < 0.025 && r < 20) c = disk[Math.min(6, tint + 1)]
      }
      if ((r > 23 || b > 0) && ring < 45 && ring > 27) {
        if (ring < 29) c = '#eb758a'
        if (ring > 31 && ring < 42) c = b < 0 ? '#dd75a3' : ring > 38 ? '#ffaf85' : '#ffe6ac'
        if (ring >= 43) c = '#ffd6a3'
      }
      if (c) p.set(x + 46, y + 32, c)
    }
  p.rect(31, 22, 4, 2, '#fff1b0')
  p.rect(34, 20, 3, 2, '#fff1b0')
  return p.svg()
}

function moon() {
  const p = new Pixels(44, 44)
  const c = ['#d7e7ff', '#96d1ff', '#84a7ff', '#737aef', '#6258cb', '#513dab', '#473699']
  for (let y = -21; y < 22; y++)
    for (let x = -21; x < 22; x++) {
      const r = Math.hypot(x, y)
      if (r > 21) continue
      let i = Math.min(6, Math.floor(Math.hypot(x + 13, y + 11) / 6.5))
      if (x + y < -12 && r > 19) i = 0
      for (const [cx, cy, rad] of [
        [-11, -7, 4],
        [3, -10, 2],
        [4, 4, 6],
        [-9, 9, 2],
        [12, -5, 2],
        [-4, 15, 3],
        [12, 12, 2],
        [-3, -3, 1],
      ]) {
        if (Math.hypot(x - cx, y - cy) <= rad) i += y < cy + rad - 1 ? 1 : -1
      }
      p.set(x + 22, y + 22, c[Math.max(0, Math.min(6, i))])
    }
  return p.svg()
}

function spiral() {
  const p = new Pixels(132, 84)
  const random = dice(83)
  const shades = ['#703ac670', '#834dcc90', '#b673ffbc', '#f6aaff', '#fce0f4', '#fff7ce']
  for (let y = -42; y < 42; y++)
    for (let x = -66; x < 66; x++) {
      const u = x * 0.927 - y * 0.375,
        v = (x * 0.375 + y * 0.927) * 2.4
      const r = Math.hypot(u, v)
      const arm = Math.cos(2 * Math.atan2(v, u) + r * 0.145 + random() * 0.7)
      const brightness = 5 - r / 13 + arm * 1.4 + random() * 1.5
      if (r < 64 && brightness > 1.7) {
        const tone = Math.max(0, Math.min(5, Math.floor(brightness - 1.7)))
        p.set(x + 66, y + 42, shades[tone])
      }
    }
  p.oval(66, 42, 6, 3, '#ffffcf')
  p.rect(65, 33, 2, 18, '#ffffff')
  p.rect(55, 41, 22, 2, '#ffffff')
  return p.svg()
}

const star = (
  <svg viewBox="0 0 11 13" shapeRendering="crispEdges">
    <path fill="currentColor" d="M5 0h1v3h1v2h2v1h2v1H9v1H7v2H6v3H5v-3H4V8H2V7H0V6h2V5h2V3h1z" />
    <path fill="white" d="M5 4h1v2h2v1H6v2H5V7H3V6h2z" />
  </svg>
)
function stars() {
  const random = dice(711)
  return Array.from({ length: 235 }, (_, i) => {
    const x = random() * 100,
      y = random() * 100
    const size = i < 28 ? 6 + random() * 12 : 1 + Math.floor(random() * 2.5)
    return (
      <span
        key={i}
        className={i < 28 ? 'sparkle' : 'dot'}
        style={{
          top: y + '%',
          left: x + '%',
          width: size,
          height: size,
          color: i % 3 ? '#fff8d9' : '#ffd060',
          opacity: i < 28 ? 0.95 : 0.25 + random() * 0.7,
          animationDelay: -random() * 5 + 's',
        }}
      >
        {i < 28 && star}
      </span>
    )
  })
}
function meteor() {
  const p = new Pixels(52, 23)
  for (let j = 0; j < 44; j++) {
    const top = 18 - Math.floor(j * 0.4)
    p.rect(
      j + 4,
      top,
      1,
      j < 11 ? 3 : j < 28 ? 2 : 1,
      j < 4
        ? '#ffffd2'
        : j < 10
          ? '#ffd391'
          : j < 19
            ? '#ff9eb0'
            : j < 29
              ? '#d08cec'
              : j < 36
                ? '#a791ee'
                : '#887cd052',
    )
  }
  p.rect(2, 17, 5, 4, '#fff5b2')
  p.rect(3, 16, 3, 6, '#fff5b2')
  p.rect(1, 18, 7, 2, '#ffffff')
  return p.svg()
}

// Cloud banks are the silhouette of many overlapping ellipses. Short,
// staggered strokes along the sunlit edges give them stepped highlights.
function clouds() {
  const w = 480,
    h = 160
  const random = dice(5432)
  const p = new Pixels(w, h)
  function bank(base: number, lift: number, scale: number, palette: string[]) {
    const edge = Array<number>(w).fill(h)
    function puff(cx: number, cy: number, r: number, ry: number) {
      for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(w - 1, cx + r); x++) {
        const t = (x - cx) / r
        if (Math.abs(t) <= 1) edge[x] = Math.min(edge[x], Math.floor(cy - ry * Math.sqrt(1 - t * t)))
      }
    }
    for (let x = -10; x < w + 30; x += Math.floor(scale * (10 + random() * 16))) {
      const y = base - lift * Math.pow(Math.abs(x - 238) / 240, 1.8) + scale * (random() * 20 - 8)
      const r = (11 + random() * 17) * scale
      puff(x, y, r, r * 0.83)
      puff(x - r * 0.85, y + 2, r * 0.5, r * 0.46)
      puff(x + r * 0.72, y + 1, r * 0.6, r * 0.51)
      puff(x + r * 0.42, y - r * 0.52, r * 0.41, r * 0.35)
    }
    const rim = (x: number) => edge[Math.max(0, Math.min(w - 1, x))]
    for (let x = 0; x < w; x++) {
      const toward = x < w / 2 ? 1 : -1
      for (let y = edge[x]; y < h; y++) {
        const d = y - edge[x]
        const lit = y - (rim(x + toward * 3) + 5 + Math.floor(Math.cos(x * 0.23) * 3))
        const mid = y - (rim(x + toward * 7) + 11 + Math.floor(Math.sin(x * 0.14) * 5))
        let tone = 3
        if (mid < 0) tone = 2
        if (lit < 0) tone = 1
        if (d < 2 || (lit < -6 && d < 6)) tone = 0
        if ((lit === 0 || mid === 0) && random() > 0.55) tone--
        p.set(x, y, palette[Math.max(0, tone)])
      }
    }
    for (let i = 0; i < 35; i++) {
      const x = Math.floor(random() * w)
      const y = edge[x] + 8 + Math.floor(random() * 10)
      if (y >= h) continue
      const l = Math.floor(random() * 7 + 3)
      const c = palette[1 + Math.round(random())]
      if (y > rim(x + l) + 3) {
        p.rect(x, y, l, 1, c)
        p.rect(x + 2, y - 1, Math.ceil(l / 2), 1, c)
      }
    }
  }
  bank(94, 60, 0.85, ['#fff1b0', '#ffd69d', '#ffad95', '#ff909b'])
  bank(116, 60, 1.1, ['#ffcbad', '#ffadb4', '#e885bc', '#ad71ce'])
  bank(137, 60, 1.15, ['#ec9fc9', '#be81df', '#8961ce', '#6953bd'])
  bank(162, 65, 1.05, ['#9874e7', '#7554c4', '#5140a6', '#38368b'])
  bank(183, 63, 1.25, ['#5b4dc3', '#453da2', '#322b79', '#211f63'])
  return (
    <svg viewBox={'0 0 ' + w + ' ' + h} preserveAspectRatio="none" shapeRendering="crispEdges">
      {p.paths()}
    </svg>
  )
}
const ringed = saturn(),
  orb = moon(),
  galaxy = spiral(),
  shooting = meteor(),
  specks = stars(),
  banks = clouds()

export const Sky = memo(function Sky({ score = 0, playing = false }: { score?: number; playing?: boolean }) {
  const altitude = Math.min(1, score / 280)
  return (
    <div aria-hidden="true" className={'sky' + (playing ? ' flying' : '')}>
      <div className="deep-sky" style={{ opacity: altitude }} />
      <div className="stars">{specks}</div>
      <div className="meteor m1">{shooting}</div>
      <div className="meteor m2">{shooting}</div>
      <div className="planet planet-left" style={{ translate: '0 ' + Math.min(100, score * 0.31) + 'vh' }}>
        {ringed}
      </div>
      <div className="planet planet-right" style={{ translate: '0 ' + score * 0.18 + 'vh' }}>
        {orb}
      </div>
      <div
        className="lunar"
        style={{
          translate: '0 ' + (score * 0.245 - 53) + 'vh',
          opacity: Math.min(1, Math.max(0, (score - 110) / 85)),
        }}
      >
        {orb}
      </div>
      <div
        className="galaxy"
        style={{ opacity: Math.max(0, (score - 200) / 150), translate: '0 ' + (score - 350) * 0.08 + 'vh' }}
      >
        {galaxy}
      </div>
      <div className="clouds" style={{ translate: '0 ' + Math.min(67, score * 0.35) + 'vh' }}>
        {banks}
      </div>
    </div>
  )
})
