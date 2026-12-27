import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { CheckIcon } from './HubIcons'

export default function HubWork({ copy }: { copy: HubCopy }): JSX.Element {
  const { title, cases } = copy.work
  return (
    <section id="work" className="bh-section bh-work" aria-labelledby="work-title">
      <h2 id="work-title">{title}</h2>
      <div className="bh-cases">
        {cases.map((item) => (
          <article key={item.name} className="bh-case">
            <h3>{item.name}</h3>
            <div className="bh-case-text">
              <p>{item.summary}</p>
              <ul className="bh-tags">
                {item.tags.map((tag) => <li key={tag}><CheckIcon />{tag}</li>)}
              </ul>
              {item.link && <a href={item.link.href} className="bh-link">{item.link.label}</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
