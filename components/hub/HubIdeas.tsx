import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubIdeaGroup from './HubIdeaGroup'
import { HubListen } from './HubMedia'

/** The long list, one row per part of life. Each row shows a few and opens to the rest. */
export default function HubIdeas({ copy, audio }: { copy: Pick<HubCopy, 'ideas' | 'greeting' | 'picks' | 'places'>; audio?: string }): JSX.Element {
  return (
    <section id="ideas" className="bh-section" aria-labelledby="ideas-title">
      <h2 id="ideas-title">{copy.ideas.title}</h2>
      <HubListen label={audio} />
      <p className="bh-lead">{copy.ideas.intro}</p>
      <div className="bh-idea-groups">
        {copy.ideas.groups.map((group) => <HubIdeaGroup key={group.topic} group={group} copy={copy} />)}
      </div>
    </section>
  )
}
