import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

type Props = Pick<HubCopy, 'us'> & { draft: boolean }

/** Charles and Vitor together. While `draft`, a dashed box marks the photo still to come; without it there is no box on the page at all. */
export default function HubUs({ us, draft }: Props): JSX.Element {
  return (
    <section id="us" className="bh-section bh-us" aria-labelledby="us-title">
      <div className={`bh-us-in ${draft ? 'bh-us-photo' : ''}`}>
        {draft && <div className="bh-blank">{us.photo}</div>}
        <div>
          <h2 id="us-title">{us.title}</h2>
          {us.body.map((line) => <p key={line}>{line}</p>)}
          <p>{us.languages}</p>
          <p className="bh-hours">{us.hours}</p>
          <p className="bh-privacy">{us.privacy}</p>
          <p className="bh-team">{us.team}</p>
        </div>
      </div>
    </section>
  )
}
