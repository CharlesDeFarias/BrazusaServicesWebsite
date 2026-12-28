import type { JSX } from 'react'

// Stand-in for the crew photo until Charles sends real ones: a shop-green
// office block by day on a paper ground, a few brick awnings marking the
// floors already cleaned. Which windows are marked is fixed (not random) so the
// server and browser render the same. v1 drew it at night; v2 (12/28) is daytime.
const floorCount = 7
const windowsPerFloor = 5
const markedWindows = new Set(['1-1', '2-3', '3-0', '3-4', '4-2', '5-1', '6-3'])

export default function ZyonBuildingIllustration(): JSX.Element {
  return (
    <svg viewBox="0 0 320 400" className="w-full h-full" role="img" aria-label="Drawing of an office building by day">
      <rect width="320" height="400" className="fill-zy-ink" />
      <rect x="60" y="40" width="200" height="340" className="fill-zy-chalk" />
      <rect x="140" y="20" width="40" height="20" className="fill-zy-chalk" />
      {Array.from({ length: floorCount }, (_, floor) =>
        Array.from({ length: windowsPerFloor }, (_, column) => {
          const isMarked = markedWindows.has(`${floor}-${column}`)
          return (
            <rect
              key={`${floor}-${column}`}
              x={78 + column * 36}
              y={60 + floor * 40}
              width="22"
              height="26"
              className={isMarked ? 'fill-zy-signal' : 'fill-zy-ink'}
            />
          )
        }),
      )}
      <rect x="138" y="340" width="44" height="40" className="fill-zy-signal" />
      <rect x="0" y="378" width="320" height="22" className="fill-zy-fog" />
    </svg>
  )
}
