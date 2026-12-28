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
import { HubAi, HubCreative, HubJob, HubSchool } from './HubOffers'
import HubUs from './HubUs'
import HubWhy from './HubWhy'
import HubWork from './HubWork'

type Props = { copy: HubCopy; base: string; draft?: boolean }

// `base` is where the page lives: '/hub', or '' as the home page.
// `draft` shows a marked blank for the photo still to come (HubUs) and planned work with a note above it (HubWork).
// The root layout says lang="en" for every page, so the page's own language is set here.
export default function HubPage({ copy, base, draft = false }: Props): JSX.Element {
  return (
    <div lang={copy.lang}>
      <HubDrawer copy={{ drawer: copy.drawer, greeting: copy.greeting, lang: copy.lang }}>
        <HubHeader header={copy.header} lang={copy.lang} greeting={copy.greeting} base={base} />
        <main>
          <HubHero hero={copy.hero} greeting={copy.greeting} />
          <HubAsks asks={copy.asks} greeting={copy.greeting} />
          <HubWhy why={copy.why} />
          <HubUs us={copy.us} draft={draft} />
          <HubAi copy={copy} />
          <HubWork work={copy.work} draft={draft} />
          <HubIdeas ideas={copy.ideas} greeting={copy.greeting} />
          <HubJob copy={copy} />
          <HubSchool copy={copy} />
          <HubCreative copy={copy} />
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
