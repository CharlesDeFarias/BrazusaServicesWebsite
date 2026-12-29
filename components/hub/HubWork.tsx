'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type CSSProperties, type JSX } from 'react'
import { shownCases } from '@/lib/copy/brazusa-hub/helpers/shown-cases'
import type { HubCase, HubCopy, HubLine } from '@/lib/copy/brazusa-hub/types'
import { useHashOpen } from './helpers/use-hash-open'
import { useNarrow } from './helpers/use-narrow'
import { useOneOpen } from './helpers/use-one-open'
import { CheckIcon, PlusIcon } from './HubIcons'
import { HubListen } from './HubMedia'

type Props = Pick<HubCopy, 'work'> & { draft: boolean; audio?: string }

/** One thing we did. It opens to its detail. On the draft a missing detail is a marked blank; a finished page shows a plain line. */
function Line({ line, index, blank }: { line: HubLine; index: number; blank?: string }): JSX.Element {
  const style = { '--i': index } as CSSProperties
  if (!line.detail && !blank) return <li style={style} className="bh-done-plain"><CheckIcon />{line.text}</li>
  return (
    <li style={style}>
      <details>
        <summary><CheckIcon /><span>{line.text}</span><PlusIcon /></summary>
        <p className={line.detail ? undefined : 'bh-blank'}>{line.detail ?? blank}</p>
      </details>
    </li>
  )
}

type CaseProps = { item: Omit<HubCase, 'planned'>; row: number; open: boolean; onToggle: (button: HTMLElement) => void; onLink: () => void; blank?: string }

function Case({ item, row, open, onToggle, onLink, blank }: CaseProps): JSX.Element {
  useHashOpen(`case-${item.id}`, onLink)
  return (
    <div className="bh-case" style={{ '--row': row } as CSSProperties}>
      <h3 id={`case-${item.id}`}>
        <button type="button" aria-expanded={open} aria-controls={`${item.id}-open`} onClick={(event) => onToggle(event.currentTarget)}>{item.name}<PlusIcon /></button>
      </h3>
      <div id={`${item.id}-open`} className="bh-case-open" data-open={open || undefined}>
        <p>{item.summary}</p>
        <ul className="bh-done">{item.done.map((line, i) => <Line key={line.text} line={line} index={i} blank={blank} />)}</ul>
        {item.picture && <Image src={item.picture.src} alt={item.picture.alt} width={1264} height={640} sizes="(max-width: 760px) 90vw, 620px" className="bh-picture" />}
        {item.link && <a href={item.link.href} className="bh-link">{item.link.label}</a>}
      </div>
    </div>
  )
}

// One set of markup, two layouts (hub.css): on a phone each case opens under its
// name; on a wide screen the names stay on the left, joined to the open case like a folder and its tab.
// A wide screen always has one open. A phone starts with all of them closed, and any of them can be closed again.
export default function HubWork({ work, draft, audio }: Props): JSX.Element {
  const cases = shownCases(work.cases, draft)
  const narrow = useNarrow()
  const { open, toggle, show } = useOneOpen(0, narrow)
  const [touched, setTouched] = useState(false)
  const resting = narrow && !touched
  const shown = resting ? null : open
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

  function tap(index: number, button: HTMLElement): void {
    setTouched(true)
    if (resting) show(index)
    else toggle(index, button)
  }

  return (
    <section id="work" className="bh-section bh-quiet" aria-labelledby="work-title">
      <h2 id="work-title">{work.title}</h2>
      <HubListen label={audio} />
      <div ref={list} className="bh-cases" data-rest={!touched || undefined} data-seen={seen || undefined} style={{ '--cases': cases.length } as CSSProperties}>
        {cases.map((item, i) => (
          <Case key={item.id} item={item} row={i + 1} open={shown === i} onToggle={(button) => tap(i, button)} onLink={() => { setTouched(true); show(i) }} blank={draft ? work.blank : undefined} />
        ))}
      </div>
    </section>
  )
}
