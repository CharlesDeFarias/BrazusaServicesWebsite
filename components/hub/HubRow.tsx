'use client'

import type { JSX, ReactNode } from 'react'
import type { Pick } from './helpers/picks'
import { CheckIcon, PlusIcon } from './HubIcons'
import { usePicks } from './HubPicks'

type Props = { id: string; pick: Pick; add: string; open: boolean; onOpen: (button: HTMLElement) => void; children: ReactNode }

/** A line with two parts: the box adds it to the list, the words open what is under it. Used at the top, on the plate and in the long list. */
export default function HubRow({ id, pick, add, open, onOpen, children }: Props): JSX.Element {
  const { has, toggle } = usePicks()
  return (
    <>
      <div className="bh-row" data-picked={has(pick.text) || undefined}>
        <label className="bh-tick">
          <input type="checkbox" checked={has(pick.text)} aria-label={`${add}: ${pick.text}`} onChange={() => toggle(pick)} />
          <span><CheckIcon /></span>
        </label>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={(event) => onOpen(event.currentTarget)}>{pick.text}<PlusIcon /></button>
      </div>
      <div id={id} className="bh-row-open" hidden={!open}>{children}</div>
    </>
  )
}
