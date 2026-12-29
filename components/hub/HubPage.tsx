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
import HubMedia from './HubMedia'
import HubMore from './HubMore'
import { HubCreative, HubJob, HubSchool } from './HubOffers'
import HubPickBar from './HubPickBar'
import HubPicks from './HubPicks'
import HubUs from './HubUs'
import HubWork from './HubWork'

type Props = { copy: HubCopy; base: string; draft?: boolean }

// `base` is where the page lives: '/hub', or '' as the home page.
// `draft` shows marked blanks for what is still to come (logo, video, audio, photo, details) and the planned work.
// The root layout says lang="en" for every page, so the page's own language is set here.
export default function HubPage({ copy, base, draft = false }: Props): JSX.Element {
  const audio = draft ? copy.media.part : undefined
  // Only what the browser parts need, so the whole page's words are not sent to each of them.
  const { greeting, picks, places, hero, asks, ideas, header, nav, lang, drawer } = copy
  return (
    <div lang={lang}>
      <HubPicks>
        <HubDrawer copy={{ drawer, greeting, lang, picks }}>
          <HubHeader copy={{ header, nav, lang, greeting }} base={base} draft={draft} />
          <main>
            <HubHero copy={{ hero, greeting, picks, places }} />
            {draft && <HubMedia media={copy.media} />}
            <HubAsks copy={{ asks, greeting, picks, places }} />
            <HubMore copy={copy} audio={audio} />
            <HubUs us={copy.us} draft={draft} audio={audio} />
            <HubWork work={copy.work} draft={draft} audio={audio} />
            <HubIdeas copy={{ ideas, greeting, picks, places }} audio={audio} />
            <HubJob copy={copy} audio={audio} />
            <HubSchool copy={copy} audio={audio} />
            <HubCreative copy={copy} audio={audio} />
            <HubHow copy={copy} />
            <HubFaq faq={copy.faq} greeting={greeting} />
            <HubDoors doors={copy.doors} />
            <HubContact copy={copy} />
          </main>
          <HubFooter copy={copy} />
          <HubPickBar copy={picks} greeting={greeting} />
        </HubDrawer>
      </HubPicks>
    </div>
  )
}
