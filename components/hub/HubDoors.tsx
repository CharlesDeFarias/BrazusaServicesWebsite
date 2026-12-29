import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

/** The companies we work with. The dashed ones are kinds of work still to come. */
export default function HubDoors({ doors }: Pick<HubCopy, 'doors'>): JSX.Element {
  return (
    <section id="services" className="bh-section" aria-labelledby="doors-title">
      <div className="bh-head">
        <h2 id="doors-title">{doors.title}</h2>
        <p className="bh-lead">{doors.intro}</p>
      </div>
      <div className="bh-doors">
        {doors.items.map((door) => (
          <a key={door.href} href={door.href} className="bh-door"><b>{door.name}</b>{door.detail}</a>
        ))}
      </div>
      <h3 className="bh-soon-title">{doors.soonTitle}</h3>
      <ul className="bh-soon">{doors.soon.map((name) => <li key={name}>{name}</li>)}</ul>
      <p className="bh-doors-other">{doors.other}</p>
    </section>
  )
}
