import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubOffer from './HubOffer'

type Props = { copy: HubCopy; audio?: string }

export function HubJob({ copy: { job, greeting }, audio }: Props): JSX.Element {
  return (
    <HubOffer id="job" offer={job} greeting={greeting} audio={audio} className="bh-quiet">
      <div className="bh-rule"><h3>{job.ruleTitle}</h3><p>{job.rule}</p></div>
      <p className="bh-aside">{job.inside}</p>
    </HubOffer>
  )
}

export function HubSchool({ copy: { school, greeting }, audio }: Props): JSX.Element {
  return (
    <HubOffer id="school" offer={school} greeting={greeting} audio={audio}>
      <figure className="bh-quote"><blockquote>{school.quote}</blockquote><figcaption>{school.quoteBy}</figcaption></figure>
      <p className="bh-aside">{school.rule}</p>
    </HubOffer>
  )
}

export function HubCreative({ copy: { creative, greeting }, audio }: Props): JSX.Element {
  return (
    <HubOffer id="creative" offer={creative} greeting={greeting} audio={audio} className="bh-quiet">
      <p className="bh-turn-line">{creative.fan}</p>
      <p className="bh-aside">{creative.rule}</p>
    </HubOffer>
  )
}
