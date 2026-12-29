import type { JSX, ReactNode } from 'react'
import type { HubPitch } from '@/lib/copy/brazusa-hub/types'
import type { HubTopic } from '@/lib/validators/hub-lead'
import HubContactLink from './HubContactLink'
import { HubListen } from './HubMedia'

type Props = { id: HubTopic; offer: HubPitch; greeting: string; audio?: string; className?: string; children: ReactNode }

/** One kind of help that needs explaining. `id` is also its address, so a pitch can link straight to it (/hub#job). */
export default function HubOffer({ id, offer, greeting, audio, className = '', children }: Props): JSX.Element {
  return (
    <section id={id} className={`bh-section bh-offer ${className}`} aria-labelledby={`${id}-title`}>
      <div className="bh-offer-in">
        <div className="bh-offer-side">
          <h2 id={`${id}-title`}>{offer.title}</h2>
          <HubListen label={audio} />
          <p className="bh-lead">{offer.body}</p>
          {children}
        </div>
        <div>
          <ul className="bh-offer-list">
            {offer.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></li>)}
          </ul>
          <HubContactLink greeting={greeting} button={offer.send} topics={[id]} note={offer.ask} className="bh-btn bh-btn-yellow">{offer.send}</HubContactLink>
        </div>
      </div>
    </section>
  )
}
