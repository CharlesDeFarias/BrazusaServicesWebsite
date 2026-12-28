import type { CSSProperties, JSX } from 'react'
import { CheckIcon } from './HubIcons'

// Where each sheet starts before the pile squares itself up.
const mess = [
  { x: '-26px', y: '30px', r: '-7deg' },
  { x: '34px', y: '-8px', r: '5deg' },
  { x: '-14px', y: '14px', r: '9deg' },
  { x: '22px', y: '-34px', r: '-6deg' },
  { x: '-30px', y: '-22px', r: '4deg' },
]

type Props = { lines: string[]; label: string }

/** A picture of papers that land crooked, square themselves up and get checked off. */
export default function HubPile({ lines, label }: Props): JSX.Element {
  return (
    <div className="bh-pile" role="img" aria-label={`${label}: ${lines.join(', ')}`}>
      {lines.map((line, i) => (
        <div key={line} className="bh-sheet" style={{ '--i': i, '--x': mess[i]?.x, '--y': mess[i]?.y, '--r': mess[i]?.r } as CSSProperties}>
          <span className="bh-check"><CheckIcon /></span>{line}
        </div>
      ))}
    </div>
  )
}
