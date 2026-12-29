'use client'

import { useRef, type CSSProperties, type JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { SCENE_MS, useScenes } from './helpers/use-scenes'
import HubContactLink from './HubContactLink'
import HubPile from './HubPile'

export default function HubHero({ copy }: { copy: Pick<HubCopy, 'hero' | 'greeting' | 'picks' | 'places'> }): JSX.Element {
  const { hero, greeting } = copy
  const section = useRef<HTMLElement>(null)
  const { scene, moved, running, pick, stop } = useScenes(hero.scenes.length, section)
  const now = hero.scenes[scene] ?? hero.scenes[0]
  return (
    <section ref={section} className="bh-hero" data-moved={moved || undefined}>
      <div>
        <h1>
          {now?.lines.map((line, i) => <span key={line} className="bh-turn" style={{ '--i': i } as CSSProperties}>{line} </span>)}
        </h1>
        <p className="bh-hero-intro">{hero.intro}</p>
        <p className="bh-hero-languages">{hero.languages}</p>
        <div className="bh-actions">
          <HubContactLink greeting={greeting} button={`${hero.tellUs} (top of the page)`} className="bh-btn bh-btn-solid">{hero.tellUs}</HubContactLink>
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
        {now && <HubPile key={scene} scene={now} copy={copy} onUse={stop} />}
        <p className="bh-hint">{hero.hint}</p>
      </div>
    </section>
  )
}
