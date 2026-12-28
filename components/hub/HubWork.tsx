'use client'

import { useEffect, useRef, useState, type CSSProperties, type JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { useOneOpen } from './helpers/use-one-open'
import HubPile from './HubPile'

// One set of markup, two layouts (hub.css): on a phone each case opens under its
// name; on a wide screen the names stay on the left and the open case on the right.
export default function HubWork({ work }: Pick<HubCopy, 'work'>): JSX.Element {
  const { open, toggle } = useOneOpen(0, false)
  const list = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  // The first pile should fall when someone gets here, not while they are still at the top.
  useEffect(() => {
    if (!list.current) return
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      setSeen(true)
      watch.disconnect()
    })
    watch.observe(list.current)
    return () => watch.disconnect()
  }, [])

  return (
    <section id="work" className="bh-section bh-work" aria-labelledby="work-title">
      <h2 id="work-title">{work.title}</h2>
      <div ref={list} className="bh-cases" data-seen={seen || undefined} style={{ '--cases': work.cases.length } as CSSProperties}>
        {work.cases.map((item, i) => (
          <div key={item.name} className="bh-case" style={{ '--row': i + 1 } as CSSProperties}>
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`case-${i}`} onClick={(e) => toggle(i, e.currentTarget)}>{item.name}</button>
            </h3>
            <div id={`case-${i}`} className="bh-case-open" data-open={open === i || undefined}>
              <p>{item.summary}</p>
              <HubPile lines={item.done} className="bh-pile-done" />
              {item.link && <a href={item.link.href} className="bh-link">{item.link.label}</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
