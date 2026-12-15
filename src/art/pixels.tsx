// A small pixel canvas for drawing crisp, scalable sprites. Merge horizontal
// runs into SVG paths so a detailed sprite needs only one node per color.
export class Pixels {
  rows: string[][]
  constructor(
    public width: number,
    public height: number,
  ) {
    this.rows = Array.from({ length: height }, () => Array(width).fill(''))
  }
  set(x: number, y: number, color: string) {
    if (this.rows[y] && x >= 0 && x < this.width) this.rows[y][x] = color
  }
  rect(x: number, y: number, w: number, h: number, color: string) {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.set(i, j, color)
  }
  oval(x: number, y: number, rx: number, ry: number, color: string) {
    for (let j = Math.ceil(y - ry); j <= y + ry; j++) {
      const half = rx * Math.sqrt(1 - ((j - y) / ry) ** 2)
      for (let i = Math.ceil(x - half); i <= x + half; i++) this.set(i, j, color)
    }
  }
  paths() {
    const paths = new Map<string, string>()
    this.rows.forEach((row, y) => {
      for (let x = 0; x < this.width;) {
        const color = row[x]
        let end = x + 1
        while (end < this.width && row[end] === color) end++
        const n = end - x
        if (color) paths.set(color, (paths.get(color) ?? '') + 'M' + x + ' ' + y + 'h' + n + 'v1h-' + n + 'z')
        x = end
      }
    })
    return [...paths].map(([color, d]) => <path key={color} fill={color} d={d} />)
  }
  svg() {
    return (
      <svg aria-hidden="true" viewBox={'0 0 ' + this.width + ' ' + this.height} shapeRendering="crispEdges">
        {this.paths()}
      </svg>
    )
  }
}
