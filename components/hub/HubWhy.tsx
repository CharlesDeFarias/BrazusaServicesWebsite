import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

export default function HubWhy({ why }: Pick<HubCopy, 'why'>): JSX.Element {
  return (
    <section className="bh-section" aria-labelledby="why-title">
      <div className="bh-why">
        <div>
          <h2 id="why-title">{why.title}</h2>
          <p className="bh-lead">{why.body}</p>
        </div>
        <ul>
          {why.reasons.map((reason) => <li key={reason.title}><h3>{reason.title}</h3><p>{reason.detail}</p></li>)}
        </ul>
      </div>
      <p className="bh-why-close">{why.close}</p>
    </section>
  )
}
