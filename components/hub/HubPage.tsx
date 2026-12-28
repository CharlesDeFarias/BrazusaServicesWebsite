import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubAsks from './HubAsks'
import HubContact from './HubContact'
import HubDoors from './HubDoors'
import HubDrawer from './HubDrawer'
import HubFooter from './HubFooter'
import HubHeader from './HubHeader'
import HubHero from './HubHero'
import HubHow from './HubHow'
import HubPerson from './HubPerson'
import HubServices from './HubServices'
import HubWork from './HubWork'

type Props = { copy: HubCopy; homeHref: string; otherLanguageHref: string; draft?: boolean }

// `draft` shows marked blanks for what Charles still has to give (HubPerson).
// The root layout says lang="en" for every page, so the page's own language is set here.
export default function HubPage({ copy, homeHref, otherLanguageHref, draft = false }: Props): JSX.Element {
  return (
    <div lang={copy.lang}>
      <HubDrawer copy={{ drawer: copy.drawer, greeting: copy.greeting, lang: copy.lang }}>
        <HubHeader header={copy.header} lang={copy.lang} greeting={copy.greeting} homeHref={homeHref} otherLanguageHref={otherLanguageHref} />
        <main>
          <HubHero hero={copy.hero} greeting={copy.greeting} />
          <HubAsks asks={copy.asks} greeting={copy.greeting} />
          <HubServices copy={copy} />
          <HubWork work={copy.work} />
          <HubPerson person={copy.person} draft={draft} />
          <HubHow copy={copy} />
          <HubDoors doors={copy.doors} />
          <HubContact copy={copy} />
        </main>
        <HubFooter copy={copy} />
      </HubDrawer>
    </div>
  )
}
