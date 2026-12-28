import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

type Props = Pick<HubCopy, 'person'> & { draft: boolean }

/** Who does the work. While `draft`, dashed boxes mark the photo and the hours Charles still has to give; without it they are not on the page at all. */
export default function HubPerson({ person, draft }: Props): JSX.Element {
  return (
    <section className="bh-section" aria-labelledby="person-title">
      <div className={draft ? 'bh-person' : undefined}>
        {draft && <div className="bh-blank bh-photo">{person.blanks.photo}</div>}
        <div>
          <h2 id="person-title">{person.title}</h2>
          {person.body.map((line) => <p key={line} className="bh-person-says">{line}</p>)}
          {draft && <p className="bh-blank bh-hours">{person.blanks.hours}</p>}
          <ul className="bh-ways">
            {person.ways.map((way) => <li key={way.title}><h3>{way.title}</h3>{way.detail}</li>)}
          </ul>
          <p className="bh-privacy">{person.privacy}</p>
        </div>
      </div>
    </section>
  )
}
