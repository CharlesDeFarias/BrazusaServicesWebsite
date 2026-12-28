import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { CheckIcon } from './HubIcons'
import HubOffer from './HubOffer'

type Props = { copy: HubCopy }

export function HubAi({ copy: { ai, greeting } }: Props): JSX.Element {
  return (
    <HubOffer id="ai" offer={ai} greeting={greeting} className="bh-dark">
      <p className="bh-turn-line">{ai.turn}</p>
      <p className="bh-before">{ai.before}</p>
      <h3 className="bh-built-title">{ai.builtTitle}</h3>
      <ul className="bh-built">{ai.built.map((line) => <li key={line}><CheckIcon />{line}</li>)}</ul>
    </HubOffer>
  )
}

export function HubJob({ copy: { job, greeting } }: Props): JSX.Element {
  return (
    <HubOffer id="job" offer={job} greeting={greeting} className="bh-mist">
      <div className="bh-rule"><h3>{job.ruleTitle}</h3><p>{job.rule}</p></div>
      <p className="bh-aside">{job.inside}</p>
    </HubOffer>
  )
}

export function HubSchool({ copy: { school, greeting } }: Props): JSX.Element {
  return (
    <HubOffer id="school" offer={school} greeting={greeting}>
      <figure className="bh-quote"><blockquote>{school.quote}</blockquote><figcaption>{school.quoteBy}</figcaption></figure>
      <p className="bh-aside">{school.rule}</p>
    </HubOffer>
  )
}

export function HubCreative({ copy: { creative, greeting } }: Props): JSX.Element {
  return (
    <HubOffer id="creative" offer={creative} greeting={greeting} className="bh-mist">
      <p className="bh-turn-line">{creative.fan}</p>
      <p className="bh-aside">{creative.rule}</p>
    </HubOffer>
  )
}
