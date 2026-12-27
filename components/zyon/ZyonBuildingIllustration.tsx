import type { JSX } from 'react'

// Stand-in for the crew photo until Charles sends real ones: an office block
// at night with a few windows lit, the page's "lamp left on" idea. Which
// windows glow is fixed (not random) so the server and browser render the same.
const floorCount = 7
const windowsPerFloor = 5
const litWindows = new Set(['1-1', '2-3', '3-0', '3-4', '4-2', '5-1', '6-3'])

export default function ZyonBuildingIllustration(): JSX.Element {
  return (
    <svg viewBox="0 0 320 400" className="w-full h-full" role="img" aria-label="Drawing of an office building at night with a few windows lit">
      <rect width="320" height="400" className="fill-zy-ink" />
      <rect x="60" y="40" width="200" height="340" className="fill-zy-panel stroke-zy-steel" strokeWidth="2" />
      <rect x="140" y="20" width="40" height="20" className="fill-zy-panel stroke-zy-steel" strokeWidth="2" />
      {Array.from({ length: floorCount }, (_, floor) =>
        Array.from({ length: windowsPerFloor }, (_, column) => {
          const isLit = litWindows.has(`${floor}-${column}`)
          return (
            <rect
              key={`${floor}-${column}`}
              x={78 + column * 36}
              y={60 + floor * 40}
              width="22"
              height="26"
              className={isLit ? 'fill-zy-signal' : 'fill-zy-ink'}
            />
          )
        }),
      )}
      <rect x="138" y="340" width="44" height="40" className="fill-zy-signal" />
      <rect x="0" y="378" width="320" height="22" className="fill-zy-steel" />
    </svg>
  )
}
