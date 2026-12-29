'use client'

import { Fragment, useState, type JSX } from 'react'
import { placeHref } from '@/lib/copy/brazusa-hub/helpers/places'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { useOneOpen } from './helpers/use-one-open'
import HubContactLink from './HubContactLink'
import { MessageIcon, PlusIcon } from './HubIcons'
import HubRow from './HubRow'

type Group = HubCopy['asks']['groups'][number]

/** What people say about one kind of thing. Each line opens to the steps we'd take. */
function Plate({ group, index, copy }: { group: Group; index: number; copy: Pick<HubCopy, 'picks' | 'places'> }): JSX.Element {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <ul>
        {group.items.map((ask, i) => (
          <li key={ask.text}>
            <HubRow id={`plate-${index}-${i}`} pick={{ text: ask.text, topic: group.topic }} add={copy.picks.add} open={open === i} onOpen={() => setOpen(open === i ? null : i)}>
              <ol>{ask.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </HubRow>
          </li>
        ))}
      </ul>
      <a href={placeHref[group.topic]} className="bh-link">{copy.places[group.topic]}</a>
    </>
  )
}

/** A short way into the page: pick what sounds like you, see what we'd do, jump to the part about it. Nothing is open until someone taps. */
export default function HubAsks({ copy }: { copy: Pick<HubCopy, 'asks' | 'greeting' | 'picks' | 'places'> }): JSX.Element {
  const { asks, greeting } = copy
  const { open, toggle } = useOneOpen(null, true)
  return (
    <section id="plate" className="bh-section bh-dark" aria-labelledby="asks-title">
      <h2 id="asks-title">{asks.title}</h2>
      <p className="bh-lead">{asks.intro}</p>
      <div className="bh-plates">
        {asks.groups.map((group, i) => (
          <Fragment key={group.title}>
            <h3 className="bh-plate">
              <button type="button" aria-expanded={open === i} aria-controls={`plate-${i}`} onClick={(event) => toggle(i, event.currentTarget)}>{group.title}<PlusIcon /></button>
            </h3>
            <div id={`plate-${i}`} className="bh-plate-open" hidden={open !== i}><Plate group={group} index={i} copy={copy} /></div>
          </Fragment>
        ))}
        <div className="bh-plate">
          <HubContactLink greeting={greeting} button={asks.other} topics={['other']} className="bh-plate-other">{asks.other}<MessageIcon /></HubContactLink>
        </div>
      </div>
    </section>
  )
}
