'use client'

import { useState, type CSSProperties, type JSX } from 'react'
import { caseHref, placeHref } from '@/lib/copy/brazusa-hub/helpers/places'
import type { HubCopy, HubScene } from '@/lib/copy/brazusa-hub/types'
import HubRow from './HubRow'

// Where each sheet starts before the pile squares itself up.
const mess = [
  { x: '-26px', y: '30px', r: '-7deg' },
  { x: '34px', y: '-8px', r: '5deg' },
  { x: '-14px', y: '14px', r: '9deg' },
  { x: '22px', y: '-34px', r: '-6deg' },
  { x: '-30px', y: '-22px', r: '4deg' },
]

type Props = { scene: HubScene; copy: Pick<HubCopy, 'picks' | 'places'>; onUse: () => void }

/** The to-dos of one tab: papers that land crooked and square themselves up. How many show depends on the screen (hub.css). */
export default function HubPile({ scene, copy, onUse }: Props): JSX.Element {
  const [open, setOpen] = useState<number | null>(null)
  const [all, setAll] = useState(false)
  return (
    <>
      <ul className="bh-pile" data-all={all || undefined} onChange={onUse}>
        {scene.pile.map((task, i) => (
          <li key={task.text} className="bh-sheet" style={{ '--i': i, '--x': mess[i % 5]?.x, '--y': mess[i % 5]?.y, '--r': mess[i % 5]?.r } as CSSProperties}>
            <HubRow id={`top-${i}`} pick={{ text: task.text, topic: task.topic ?? scene.topic }} add={copy.picks.add} open={open === i} onOpen={() => { onUse(); setOpen(open === i ? null : i) }}>
              <p>{task.detail}</p>
              <div className="bh-row-links">
                {task.to && <a href={caseHref(task.to)}>{copy.picks.case}</a>}
                <a href={placeHref[task.topic ?? scene.topic]}>{copy.places[task.topic ?? scene.topic]}</a>
              </div>
            </HubRow>
          </li>
        ))}
      </ul>
      <div className="bh-pile-foot">
        <a href={placeHref[scene.topic]} className="bh-link">{copy.places[scene.topic]}</a>
        {!all && <button type="button" className="bh-link bh-pile-all" onClick={() => { onUse(); setAll(true) }}>{copy.picks.all} ({scene.pile.length})</button>}
      </div>
    </>
  )
}
