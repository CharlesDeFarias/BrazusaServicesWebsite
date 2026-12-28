import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

type Props = Pick<HubCopy, 'us'> & { draft: boolean }

/** Charles and Vitor, same space each. While `draft`, dashed boxes mark the photos and hours still to come; without it they are not on the page at all. */
export default function HubUs({ us, draft }: Props): JSX.Element {
  return (
    <section id="us" className="bh-section bh-us" aria-labelledby="us-title">
      <h2 id="us-title">{us.title}</h2>
      <div className="bh-people">
        {us.people.map((person) => (
          <div key={person.name} className="bh-one">
            {draft && <div className="bh-blank bh-photo">{person.photo}</div>}
            <h3>{person.name}</h3>
            <p className="bh-role">{person.role}</p>
            {person.body.map((line) => <p key={line}>{line}</p>)}
            <p className="bh-speaks">{person.languages}</p>
          </div>
        ))}
      </div>
      <div className="bh-us-more">
        <p>{us.more} {us.language}</p>
        <div>
          <p className="bh-privacy">{us.privacy}</p>
          {draft && <p className="bh-blank bh-hours">{us.hours}</p>}
        </div>
      </div>
    </section>
  )
}
