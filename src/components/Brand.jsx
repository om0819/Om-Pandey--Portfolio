import { brands } from '../lib/brands'

/** Official brand mark (Simple Icons) in its brand colour. */
export default function Brand({ name, size = 22, mono = false }) {
  const b = brands[name]
  // no icon in brands.js: show the first letter instead of an empty space
  if (!b) return <b className="brand" aria-hidden="true" style={{ fontSize: size * 0.8 }}>{name.charAt(0)}</b>
  return (
    <svg className="brand" width={size} height={size} viewBox="0 0 24 24" role="img" aria-label={b.title}>
      <path d={b.path} fill={mono ? 'currentColor' : b.hex} />
    </svg>
  )
}
