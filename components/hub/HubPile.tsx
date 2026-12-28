import type { CSSProperties, JSX } from 'react'
import { CheckIcon } from './HubIcons'

// Where each sheet starts before the pile squares itself up.
const mess = [
  { x: '-26px', y: '30px', r: '-7deg' },
  { x: '34px', y: '-8px', r: '5deg' },
  { x: '-14px', y: '14px', r: '9deg' },
  { x: '22px', y: '-34px', r: '-6deg' },
  { x: '-30px', y: '-22px', r: '4deg' },
  { x: '18px', y: '-40px', r: '-9deg' },
]

type Props = { lines: string[]; className?: string; label?: string }

/** Sheets of paper that land crooked, square themselves up and get checked off. With `label` it is a picture; without, a list. */
export default function HubPile({ lines, className = '', label }: Props): JSX.Element {
  const sheets = lines.map((line, i) => ({ line, style: { '--i': i, '--x': mess[i]?.x, '--y': mess[i]?.y, '--r': mess[i]?.r } as CSSProperties }))
  const inside = (line: string): JSX.Element => <><span className="bh-check"><CheckIcon /></span>{line}</>
  if (label) {
    return (
      <div className={`bh-pile ${className}`} role="img" aria-label={`${label}: ${lines.join(', ')}`}>
        {sheets.map(({ line, style }) => <div key={line} className="bh-sheet" style={style}>{inside(line)}</div>)}
      </div>
    )
  }
  return (
    <ul className={`bh-pile ${className}`}>
      {sheets.map(({ line, style }) => <li key={line} className="bh-sheet" style={style}>{inside(line)}</li>)}
    </ul>
  )
}
