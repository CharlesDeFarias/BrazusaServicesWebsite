import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubContactLink from './HubContactLink'
import { PlusIcon } from './HubIcons'

export default function HubFaq({ faq, greeting }: Pick<HubCopy, 'faq' | 'greeting'>): JSX.Element {
  return (
    <section id="faq" className="bh-section bh-quiet" aria-labelledby="faq-title">
      <div className="bh-faq">
        <div>
          <h2 id="faq-title">{faq.title}</h2>
          <HubContactLink greeting={greeting} button={faq.other} className="bh-btn">{faq.other}</HubContactLink>
        </div>
        <div>
          {faq.items.map((item) => (
            <details key={item.title}>
              <summary>{item.title}<PlusIcon /></summary>
              <p>{item.detail}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
