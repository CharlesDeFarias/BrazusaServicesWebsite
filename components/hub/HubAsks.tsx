import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { MessageIcon } from './HubIcons'
import HubMessageLink from './HubMessageLink'

export default function HubAsks({ copy }: { copy: HubCopy }): JSX.Element {
  const { asks, greeting } = copy
  return (
    <section className="bh-section bh-asks" aria-labelledby="asks-title">
      <h2 id="asks-title">{asks.title}</h2>
      <p className="bh-asks-intro">{asks.intro}</p>
      <ul>
        {asks.items.map((ask) => (
          <li key={ask.text}>
            <HubMessageLink message={ask.inMessage ? `${greeting} ${ask.text}` : greeting} className="bh-ask">
              {ask.text}
              <MessageIcon />
            </HubMessageLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
