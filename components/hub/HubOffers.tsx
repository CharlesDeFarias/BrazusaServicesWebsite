import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { CheckIcon } from './HubIcons'
import HubOffer from './HubOffer'

/** AI, help with a job, and school. */
export default function HubOffers({ copy }: { copy: HubCopy }): JSX.Element {
  const { ai, job, school, greeting } = copy
  return (
    <>
      <HubOffer id="ai" offer={ai} greeting={greeting} className="bh-dark">
        <h3 className="bh-built-title">{ai.builtTitle}</h3>
        <ul className="bh-built">{ai.built.map((line) => <li key={line}><CheckIcon />{line}</li>)}</ul>
      </HubOffer>
      <HubOffer id="job" offer={job} greeting={greeting}>
        <div className="bh-rule"><h3>{job.ruleTitle}</h3><p>{job.rule}</p></div>
        <p className="bh-aside">{job.inside}</p>
      </HubOffer>
      <HubOffer id="school" offer={school} greeting={greeting} className="bh-mist">
        <figure className="bh-quote"><blockquote>{school.quote}</blockquote><figcaption>{school.quoteBy}</figcaption></figure>
        <p className="bh-aside">{school.rule}</p>
      </HubOffer>
    </>
  )
}
