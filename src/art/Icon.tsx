const art = {
  play: <path d="M4 2h2v1h2v1h2v1h2v1h2v4h-2v1h-2v1H8v1H6v1H4z" />,
  volume: (
    <path
      fillRule="evenodd"
      d="M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1zm9-1h1v1h1v4h-1v1h-1V9h1V7h-1zm2-3h1v1h1v2h1v6h-1v2h-1v1h-1v-2h1v-2h1V6h-1V4h-1z"
    />
  ),
  muted: (
    <path d="M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1zm9 0h1V5h1v1h1v1h1V6h1V5h1v2h-1v1h-1v1h1v1h1v1h-2v-1h-1V9h-1v1h-1v1h-1V9h1V8h1V7h-2z" />
  ),
  stats: (
    <>
      <path fill="#64e2ff" d="M1 7h4v7H1z" />
      <path fill="#ffda56" d="M6 2h4v12H6z" />
      <path fill="#ff8e9d" d="M11 9h4v5h-4z" />
    </>
  ),
  close: (
    <path d="M2 2h2v1h1v1h1v1h1v1h2V5h1V4h1V3h1V2h2v2h-1v1h-1v1h-1v1h-1v2h1v1h1v1h1v1h1v2h-2v-1h-1v-1h-1v-1H9v-1H7v1H6v1H5v1H4v1H2v-2h1v-1h1v-1h1V9h1V7H5V6H4V5H3V4H2z" />
  ),
  send: <path d="M12 3h2v7H5v1h1v1h1v1H4v-1H3v-1H2v-1H1V8h1V7h1V6h1V5h3v1H6v1H5v1h7z" />,
  next: <path d="M3 3h2v1h2v1h2v1h2v4H9v1H7v1H5v1H3zm9 0h2v10h-2z" />,
  infinity: (
    <path
      fillRule="evenodd"
      d="M1 5h1V4h4v1h1v1h2V5h1V4h4v1h1v1h1v4h-1v1h-1v1h-4v-1H9v-1H7v1H6v1H2v-1H1v-1H0V6h1zm2 1v1H2v2h1v1h2V9h1V7H5V6zm8 0v1h-1v2h1v1h2V9h1V7h-1V6z"
    />
  ),
  help: (
    <path
      fillRule="evenodd"
      d="M4 0h8v1h2v1h1v2h1v8h-1v2h-1v1h-2v1H4v-1H2v-1H1v-2H0V4h1V2h1V1h2zm2 3v1H5v2h2V5h2v2H8v1H7v2h2V9h1V8h1V4h-1V3zm1 8v2h2v-2z"
    />
  ),
  back: <path d="M1 7h1V6h1V5h1V4h1V3h1V2h2v3H7v1H6v1h9v2H6v1h1v1h1v3H6v-1H5v-1H4v-1H3v-1H2V9H1z" />,
}
export type IconName = keyof typeof art
export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      {art[name]}
    </svg>
  )
}
