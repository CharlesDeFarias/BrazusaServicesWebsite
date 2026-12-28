import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

export default function HubDoors({ doors }: Pick<HubCopy, 'doors'>): JSX.Element {
  return (
    <section className="bh-section bh-mist" aria-labelledby="doors-title">
      <div className="bh-split">
        <div>
          <h2 id="doors-title">{doors.title}</h2>
          <p>{doors.other}</p>
        </div>
        <div>
          {doors.items.map((door) => (
            <a key={door.href} href={door.href} className="bh-door"><b>{door.name}</b>{door.detail}</a>
          ))}
        </div>
      </div>
    </section>
  )
}
