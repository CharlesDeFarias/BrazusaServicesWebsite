import type { HubChannel, HubTopic } from '@/lib/validators/hub-lead'

/** The eight kinds of help. Each has its own place on the page (helpers/places.ts); 'other' is the whole list. */
export type HubPlace = 'life' | 'school' | 'family' | 'home' | 'business' | 'job' | 'creative' | 'ai' | 'other'

/** The sections in the menu bar, in page order. The keys are also their addresses (/hub#work). */
export type HubSection = 'plate' | 'ai' | 'us' | 'work' | 'ideas' | 'job' | 'school' | 'creative' | 'how' | 'faq' | 'services'

/** A line someone can add to their list, and open to see what we'd do. `to` is the id of a finished case. */
export type HubTask = { text: string; detail: string; to?: string; topic?: HubPlace }

/** One turn of the top of the page: three headline lines and the to-dos that go with them. */
export type HubScene = { tab: string; topic: HubPlace; lines: string[]; pile: HubTask[] }

/** What a person would say out loud, and the steps we'd take. */
export type HubAsk = { text: string; steps: string[] }

export type HubItem = { title: string; detail: string }

/** One thing we did. Without a `detail` the draft shows a marked blank, and the finished page shows a plain line. */
export type HubLine = { text: string; detail?: string }

/** `planned` is work that has not happened yet, worded as if it had. Only the draft page shows it (shownCases). */
export type HubCase = { id: string; name: string; summary: string; done: HubLine[]; planned?: HubLine[]; link?: { href: string; label: string }; picture?: { src: string; alt: string } }

/** `reply` is what we would do first, shown when someone asks an item for more. */
export type HubIdeaGroup = { name: string; topic: HubPlace; items: { text: string; detail: string }[]; reply: string }

/** A section with its own offer. `ask` is typed into the message when someone uses its button. */
export type HubPitch = { title: string; body: string; items: HubItem[]; send: string; ask: string }

export type HubCopy = {
  lang: 'en' | 'pt-BR' | 'es'
  meta: { title: string; description: string }
  greeting: string
  header: { language: string; contact: string; theme: string }
  nav: { label: string; items: Record<HubSection, string> }
  /** What the link to each kind of help says. */
  places: Record<HubPlace, string>
  /** The list people build by ticking lines anywhere on the page. */
  picks: { title: string; add: string; send: string; sendOne: string; clear: string; note: string; case: string; all: string; less: string; more: string; remove: string; browse: string }
  /** Marked blanks for the video and the audio. They show only while the page is a draft. */
  media: { video: string; videoNote: string; title: string; audio: string; part: string }
  hero: { scenes: HubScene[]; intro: string; languages: string; tellUs: string; seeWork: string; scenesLabel: string; hint: string }
  asks: { title: string; intro: string; groups: { title: string; topic: HubPlace; items: HubAsk[] }[]; other: string }
  /** Why this is more than an assistant and more than AI. */
  more: HubPitch & { turn: string; builtTitle: string; built: string[]; close: string }
  /** One section about both. `photo` names the blank, which shows only while the page is a draft. */
  us: { title: string; body: string; people: HubItem[]; before: string; languages: string; hours: string; privacy: string; photo: string }
  /** `blank` marks a line whose detail is not written yet. */
  work: { title: string; blank: string; cases: HubCase[] }
  ideas: { title: string; intro: string; groups: HubIdeaGroup[]; replyTitle: string }
  job: HubPitch & { ruleTitle: string; rule: string; inside: string }
  school: HubPitch & { quote: string; quoteBy: string; rule: string }
  creative: HubPitch & { fan: string; rule: string }
  how: { title: string; steps: HubItem[]; ways: HubItem[]; payment: string }
  faq: { title: string; items: HubItem[]; other: string }
  doors: { title: string; intro: string; items: { href: string; name: string; detail: string }[]; soonTitle: string; soon: string[]; other: string }
  contact: { title: string; body: string; whatsapp: string; call: string }
  drawer: {
    title: string
    close: string
    contact: string
    topicLabel: string
    optional: string
    topics: Record<HubTopic, string>
    note: string
    name: string
    send: Record<HubChannel, string>
    sending: string
    rather: string
    errors: { missing: string; email: string; phone: string }
    inMessage: { name: string; topics: string; contact: string }
    after: {
      sent: Record<HubChannel, { title: string; body: string }>
      failed: Record<HubChannel, { title: string; body: string }>
      whatsapp: string
      retry: string
      another: string
    }
  }
  footer: string
}
