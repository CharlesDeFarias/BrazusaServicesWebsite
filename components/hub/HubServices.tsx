import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

export default function HubServices({ copy }: { copy: HubCopy }): JSX.Element {
  const { title, business, personal } = copy.services
  return (
    <section className="bh-section" aria-labelledby="services-title">
      <h2 id="services-title">{title}</h2>
      <div className="bh-two">
        {[business, personal].map((side) => (
          <div key={side.title}>
            <h3>{side.title}</h3>
            <dl>
              {side.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </section>
  )
}
