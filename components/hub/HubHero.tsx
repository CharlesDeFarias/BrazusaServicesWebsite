import type { CSSProperties, JSX } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { CheckIcon } from './HubIcons'
import HubMessageLink from './HubMessageLink'

// Where each sheet starts before the pile squares itself up.
const mess = [
  { x: '-26px', y: '30px', r: '-7deg' },
  { x: '34px', y: '-8px', r: '5deg' },
  { x: '-14px', y: '14px', r: '9deg' },
  { x: '22px', y: '-34px', r: '-6deg' },
  { x: '-30px', y: '-22px', r: '4deg' },
]

export default function HubHero({ copy }: { copy: HubCopy }): JSX.Element {
  const { hero, contact, greeting } = copy
  return (
    <section className="bh-hero">
      <div>
        <h1>{hero.headline.map((line) => <span key={line}>{line} </span>)}</h1>
        <p className="bh-hero-intro">{hero.intro}</p>
        <div className="bh-actions">
          <HubMessageLink message={greeting} className="bh-btn bh-btn-solid" emailChildren={contact.email}>
            {hubContact.whatsapp ? contact.whatsapp : contact.text}
          </HubMessageLink>
          <a href="#work" className="bh-btn bh-btn-line">{hero.seeWork}</a>
        </div>
      </div>
      <div className="bh-pile" role="img" aria-label={hero.pileLabel}>
        {hero.pile.map((line, i) => (
          <div key={line} className="bh-sheet" style={{ '--i': i, '--x': mess[i]?.x, '--y': mess[i]?.y, '--r': mess[i]?.r } as CSSProperties}>
            <span className="bh-check"><CheckIcon /></span>
            {line}
          </div>
        ))}
      </div>
    </section>
  )
}
