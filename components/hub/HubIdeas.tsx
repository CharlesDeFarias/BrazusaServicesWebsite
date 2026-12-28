'use client'

import { useState, type JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { pickedRequest } from './helpers/picked-ideas'
import HubContactLink from './HubContactLink'

type Props = Pick<HubCopy, 'ideas' | 'greeting'>

/** The long list. Picking something says where we would start, right under it, and the button takes the picks to the drawer. */
export default function HubIdeas({ ideas, greeting }: Props): JSX.Element {
  const [picked, setPicked] = useState<string[]>([])
  const [group, setGroup] = useState(0)
  const toggle = (item: string): void => setPicked((now) => (now.includes(item) ? now.filter((other) => other !== item) : [...now, item]))
  return (
    <section id="ideas" className="bh-section bh-ideas" aria-labelledby="ideas-title">
      <h2 id="ideas-title">{ideas.title}</h2>
      <p className="bh-lead">{ideas.intro}</p>
      {/* Phones show one group at a time, wider screens show them all (hub-sections.css). */}
      <div className="bh-idea-tabs" role="group" aria-label={ideas.title}>
        {ideas.groups.map((item, i) => {
          const count = item.items.filter((idea) => picked.includes(idea)).length
          return <button key={item.name} type="button" aria-pressed={i === group} onClick={() => setGroup(i)}>{item.name}{count > 0 && ` (${count})`}</button>
        })}
      </div>
      <div className="bh-idea-groups">
        {ideas.groups.map((item, i) => (
          <fieldset key={item.name} data-shown={i === group || undefined}>
            <legend>{item.name}</legend>
            <div className="bh-chips">
              {item.items.map((idea) => (
                <label key={idea}>
                  <input type="checkbox" checked={picked.includes(idea)} onChange={() => toggle(idea)} />
                  <span>{idea}</span>
                </label>
              ))}
            </div>
            <div aria-live="polite">
              {item.items.some((idea) => picked.includes(idea)) && <p className="bh-reply"><b>{ideas.replyTitle}</b>{item.reply}</p>}
            </div>
          </fieldset>
        ))}
      </div>
      {picked.length > 0 && (
        <div className="bh-picked">
          <HubContactLink greeting={greeting} {...pickedRequest(ideas, picked)} className="bh-btn bh-btn-yellow">{ideas.send} ({picked.length})</HubContactLink>
          <button type="button" onClick={() => setPicked([])}>{ideas.clear}</button>
        </div>
      )}
    </section>
  )
}
