import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { HubListen } from './HubMedia'

type Props = Pick<HubCopy, 'us'> & { draft: boolean; audio?: string }

/** The people behind the section before it. While `draft`, a dashed box marks the photo still to come; without it there is no box at all. */
export default function HubUs({ us, draft, audio }: Props): JSX.Element {
  return (
    <section id="us" className="bh-section bh-dark" aria-labelledby="us-title">
      <div className={`bh-us-in ${draft ? 'bh-us-photo' : ''}`}>
        {draft && <div className="bh-blank">{us.photo}</div>}
        <div>
          <h2 id="us-title">{us.title}</h2>
          <HubListen label={audio} />
          <p className="bh-lead">{us.body}</p>
          <p className="bh-hours">{us.hours}</p>
          <p className="bh-privacy">{us.privacy}</p>
        </div>
      </div>
      <ul className="bh-cards bh-people">
        {us.people.map((person) => <li key={person.title}><h3>{person.title}</h3><p>{person.detail}</p></li>)}
      </ul>
      <div className="bh-us-foot"><p>{us.before}</p><p>{us.languages}</p></div>
    </section>
  )
}
