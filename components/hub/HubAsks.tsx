'use client'

import type { CSSProperties, JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { useOneOpen } from './helpers/use-one-open'
import { MessageIcon, PlusIcon } from './HubIcons'
import HubMessageLink from './HubMessageLink'

type Props = Pick<HubCopy, 'asks' | 'greeting'>

export default function HubAsks({ asks, greeting }: Props): JSX.Element {
  const { open, toggle } = useOneOpen(0, true)
  return (
    <section className="bh-section bh-asks" aria-labelledby="asks-title">
      <h2 id="asks-title">{asks.title}</h2>
      <p className="bh-asks-intro">{asks.intro}</p>
      <ul>
        {asks.items.map((ask, i) => (
          <li key={ask.text}>
            {ask.steps.length === 0 ? (
              <HubMessageLink message={greeting} className="bh-ask">{ask.text}<MessageIcon /></HubMessageLink>
            ) : (
              <>
                <h3>
                  <button type="button" className="bh-ask" aria-expanded={open === i} aria-controls={`ask-${i}`} onClick={(e) => toggle(i, e.currentTarget)}>
                    {ask.text}<PlusIcon />
                  </button>
                </h3>
                <div id={`ask-${i}`} className="bh-answer" hidden={open !== i}>
                  <ol>
                    {ask.steps.map((step, n) => <li key={step} style={{ '--i': n } as CSSProperties}>{step}</li>)}
                  </ol>
                  <HubMessageLink message={ask.inMessage ? `${greeting} ${ask.text}` : greeting} className="bh-btn bh-btn-yellow">{asks.send}</HubMessageLink>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}
