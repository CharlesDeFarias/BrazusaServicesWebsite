import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubAsks from './HubAsks'
import HubContact from './HubContact'
import HubDoors from './HubDoors'
import HubDrawer from './HubDrawer'
import HubFaq from './HubFaq'
import HubFooter from './HubFooter'
import HubHeader from './HubHeader'
import HubHero from './HubHero'
import HubHow from './HubHow'
import HubIdeas from './HubIdeas'
import HubOffers from './HubOffers'
import HubUs from './HubUs'
import HubWhy from './HubWhy'
import HubWork from './HubWork'

type Props = { copy: HubCopy; homeHref: string; otherLanguageHref: string; draft?: boolean }

// `draft` shows marked blanks for what Charles still has to give (HubUs).
// The root layout says lang="en" for every page, so the page's own language is set here.
export default function HubPage({ copy, homeHref, otherLanguageHref, draft = false }: Props): JSX.Element {
  return (
    <div lang={copy.lang}>
      <HubDrawer copy={{ drawer: copy.drawer, greeting: copy.greeting, lang: copy.lang }}>
        <HubHeader header={copy.header} lang={copy.lang} greeting={copy.greeting} homeHref={homeHref} otherLanguageHref={otherLanguageHref} />
        <main>
          <HubHero hero={copy.hero} greeting={copy.greeting} />
          <HubAsks asks={copy.asks} greeting={copy.greeting} />
          <HubWhy why={copy.why} />
          <HubUs us={copy.us} draft={draft} />
          <HubWork work={copy.work} />
          <HubIdeas ideas={copy.ideas} greeting={copy.greeting} />
          <HubOffers copy={copy} />
          <HubHow copy={copy} />
          <HubFaq faq={copy.faq} greeting={copy.greeting} />
          <HubDoors doors={copy.doors} />
          <HubContact copy={copy} />
        </main>
        <HubFooter copy={copy} />
      </HubDrawer>
    </div>
  )
}
