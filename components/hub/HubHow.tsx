import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

export default function HubHow({ copy }: { copy: HubCopy }): JSX.Element {
  const { title, steps, ways, payment } = copy.how
  return (
    <section id="how" className="bh-section" aria-labelledby="how-title">
      <h2 id="how-title">{title}</h2>
      <ol className="bh-steps">
        {steps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
          </li>
        ))}
      </ol>
      <ul className="bh-ways">
        {ways.map((way) => <li key={way.title}><h3>{way.title}</h3>{way.detail}</li>)}
      </ul>
      <p className="bh-payment">{payment}</p>
    </section>
  )
}
