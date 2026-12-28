import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubAsks from './HubAsks'
import HubContact from './HubContact'
import HubFooter from './HubFooter'
import HubHeader from './HubHeader'
import HubHero from './HubHero'
import HubHow from './HubHow'
import HubPeopleAndDoors from './HubPeopleAndDoors'
import HubServices from './HubServices'
import HubWork from './HubWork'

type Props = { copy: HubCopy; homeHref: string; otherLanguageHref: string }

// The root layout says lang="en" for every page, so the page's own language is set here.
export default function HubPage({ copy, homeHref, otherLanguageHref }: Props): JSX.Element {
  return (
    <div lang={copy.lang}>
      <HubHeader copy={copy} homeHref={homeHref} otherLanguageHref={otherLanguageHref} />
      <main>
        <HubHero hero={copy.hero} contact={copy.contact} greeting={copy.greeting} />
        <HubAsks asks={copy.asks} greeting={copy.greeting} />
        <HubServices copy={copy} />
        <HubWork work={copy.work} />
        <HubHow copy={copy} />
        <HubPeopleAndDoors copy={copy} />
        <HubContact copy={copy} />
      </main>
      <HubFooter copy={copy} />
    </div>
  )
}
