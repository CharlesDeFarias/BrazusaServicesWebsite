'use client'

import { useRef, type CSSProperties, type JSX } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { SCENE_MS, useScenes } from './helpers/use-scenes'
import HubMessageLink from './HubMessageLink'
import HubPile from './HubPile'

type Props = Pick<HubCopy, 'hero' | 'contact' | 'greeting'>

export default function HubHero({ hero, contact, greeting }: Props): JSX.Element {
  const section = useRef<HTMLElement>(null)
  const { scene, moved, running, pick } = useScenes(hero.scenes.length, section)
  const now = hero.scenes[scene] ?? hero.scenes[0]
  return (
    <section ref={section} className="bh-hero" data-moved={moved || undefined}>
      <div>
        <h1>
          {now?.lines.map((line, i) => <span key={line} className="bh-turn" style={{ '--i': i } as CSSProperties}>{line} </span>)}
          <span>{hero.lastLine}</span>
        </h1>
        <p className="bh-hero-intro">{hero.intro}</p>
        <div className="bh-actions">
          <HubMessageLink message={greeting} className="bh-btn bh-btn-solid" emailChildren={contact.email}>
            {hubContact.whatsapp ? contact.whatsapp : contact.text}
          </HubMessageLink>
          <a href="#work" className="bh-btn bh-btn-line">{hero.seeWork}</a>
        </div>
      </div>
      <div className="bh-scenes" style={{ '--scene': `${SCENE_MS}ms` } as CSSProperties}>
        <div className="bh-tabs" role="group" aria-label={hero.scenesLabel}>
          {hero.scenes.map((item, i) => (
            <button key={item.tab} type="button" aria-pressed={i === scene} data-running={(running && i === scene) || undefined} onClick={() => pick(i)}>
              {item.tab}
            </button>
          ))}
        </div>
        <HubPile key={scene} lines={now?.pile ?? []} label={hero.pileLabel} />
      </div>
    </section>
  )
}
