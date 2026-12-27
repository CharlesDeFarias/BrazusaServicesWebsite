import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

export default function HubPeopleAndDoors({ copy }: { copy: HubCopy }): JSX.Element {
  const { people, doors } = copy
  return (
    <div className="bh-section bh-people">
      <div className="bh-split">
        <section aria-labelledby="people-title">
          <h2 id="people-title">{people.title}</h2>
          {people.body.map((line) => <p key={line}>{line}</p>)}
        </section>
        <section aria-labelledby="doors-title">
          <h2 id="doors-title">{doors.title}</h2>
          <div className="bh-doors">
            {doors.items.map((door) => (
              <a key={door.href} href={door.href} className="bh-door"><b>{door.name}</b>{door.detail}</a>
            ))}
          </div>
          <p>{doors.other}</p>
        </section>
      </div>
    </div>
  )
}
