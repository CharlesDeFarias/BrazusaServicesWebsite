'use client'

import { useState, type JSX } from 'react'
import { placeHref } from '@/lib/copy/brazusa-hub/helpers/places'
import type { HubCopy, HubIdeaGroup as Group } from '@/lib/copy/brazusa-hub/types'
import { useHashOpen } from './helpers/use-hash-open'
import HubContactLink from './HubContactLink'
import HubRow from './HubRow'

type Props = { group: Group; copy: Pick<HubCopy, 'ideas' | 'greeting' | 'picks' | 'places'> }

// Shown while a group is closed: one row on a wide screen. A phone shows two (hub-sections.css).
const PREVIEW = 3

/** One part of life. Opens in steps: a few pills, all of them, what is in one, and then where we'd start. */
export default function HubIdeaGroup({ group, copy }: Props): JSX.Element {
  const { ideas, greeting, picks, places } = copy
  const [all, setAll] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  const [more, setMore] = useState(false)
  const id = `ideas-${group.topic}`
  const href = placeHref[group.topic]
  useHashOpen(id, () => setAll(true))

  function pick(index: number): void {
    setMore(false)
    setOpen(open === index ? null : index)
  }

  return (
    <div id={id} className="bh-idea-group" data-all={all || undefined}>
      <div>
        <h3>{group.name}</h3>
        <button type="button" className="bh-link" aria-expanded={all} aria-controls={`${id}-list`} onClick={() => { setAll(!all); setOpen(null) }}>
          {all ? picks.less : `${picks.all} (${group.items.length})`}
        </button>
      </div>
      <ul id={`${id}-list`} className="bh-pills">
        {group.items.map((item, i) => (
          <li key={item.text} hidden={!all && i >= PREVIEW}>
            <HubRow id={`${id}-${i}`} pick={{ text: item.text, topic: group.topic }} add={picks.add} open={open === i} onOpen={() => pick(i)}>
              <p>{item.detail}</p>
              {more ? (
                <>
                  <p className="bh-reply"><b>{ideas.replyTitle}</b>{group.reply}</p>
                  <div className="bh-row-links">
                    <HubContactLink greeting={greeting} button={`${group.name}: ${item.text}`} topics={[group.topic]} note={item.text} className="bh-btn bh-btn-yellow">{copy.picks.sendOne}</HubContactLink>
                    {!href.startsWith('#ideas') && <a href={href}>{places[group.topic]}</a>}
                  </div>
                </>
              ) : (
                <button type="button" className="bh-link" onClick={() => setMore(true)}>{picks.more}</button>
              )}
            </HubRow>
          </li>
        ))}
      </ul>
    </div>
  )
}
