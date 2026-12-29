import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubContactLink from './HubContactLink'
import { CheckIcon } from './HubIcons'
import { HubListen } from './HubMedia'

/** More than an assistant and more than AI, told once. Its address stays /hub#ai, so links to it keep working. */
export default function HubMore({ copy, audio }: { copy: Pick<HubCopy, 'more' | 'greeting'>; audio?: string }): JSX.Element {
  const { more, greeting } = copy
  return (
    <section id="ai" className="bh-section" aria-labelledby="ai-title">
      <div className="bh-head">
        <div><h2 id="ai-title">{more.title}</h2><HubListen label={audio} /></div>
        <p className="bh-lead">{more.body}</p>
      </div>
      <ul className="bh-cards">
        {more.items.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></li>)}
      </ul>
      <div className="bh-more-foot">
        <div>
          <p className="bh-turn-line">{more.turn}</p>
          <p className="bh-more-close">{more.close}</p>
          <HubContactLink greeting={greeting} button={more.send} topics={['ai']} note={more.ask} className="bh-btn bh-btn-yellow">{more.send}</HubContactLink>
        </div>
        <div>
          <h3>{more.builtTitle}</h3>
          <ul className="bh-built">{more.built.map((line) => <li key={line}><CheckIcon />{line}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
