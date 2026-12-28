'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { useOneOpen } from './helpers/use-one-open'
import { CheckIcon, PlusIcon } from './HubIcons'

// One set of markup, two layouts (hub.css): on a phone each case opens under its
// name; on a wide screen the names stay on the left, joined to the open case like a folder and its tab.
export default function HubWork({ work }: Pick<HubCopy, 'work'>): JSX.Element {
  const { open, toggle } = useOneOpen(0, false)
  const list = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)

  // The first list should get checked off when someone gets here, not while they are still at the top.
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
              <button type="button" aria-expanded={open === i} aria-controls={`case-${i}`} onClick={(e) => toggle(i, e.currentTarget)}>{item.name}<PlusIcon /></button>
            </h3>
            <div id={`case-${i}`} className="bh-case-open" data-open={open === i || undefined}>
              <p>{item.summary}</p>
              <ul className="bh-done">
                {item.done.map((line, n) => <li key={line} style={{ '--i': n } as CSSProperties}><CheckIcon />{line}</li>)}
              </ul>
              {item.picture && <Image src={item.picture.src} alt={item.picture.alt} width={1264} height={640} sizes="(max-width: 760px) 90vw, 620px" className="bh-picture" />}
              {item.link && <a href={item.link.href} className="bh-link">{item.link.label}</a>}
            </div>
          </div>
        ))}
      </div>
      <div className="bh-now">
        <h3>{work.now.title}</h3>
        <ul>{work.now.items.map((line) => <li key={line}>{line}</li>)}</ul>
      </div>
    </section>
  )
}
