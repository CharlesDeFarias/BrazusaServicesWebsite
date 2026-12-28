import type { HubChannel, HubTopic } from '@/lib/validators/hub-lead'

export type HubAsk = {
  /** What a person would say out loud. Shown on the page and typed into their message. */
  text: string
  /** The topic already picked when this line opens the contact drawer. */
  topic: HubTopic
  /** False for "something else": the message then opens with the greeting only. */
  inMessage: boolean
  /** What we would do about it. Empty for "something else", which opens the message straight away. */
  steps: string[]
}

/** One turn of the top of the page: three headline lines and the five to-dos that go with them. */
export type HubScene = { tab: string; lines: string[]; pile: string[] }

export type HubItem = { title: string; detail: string }

/** `planned` is work that has not happened yet, worded as if it had. Only the draft page shows it (shownCases). */
export type HubCase = { name: string; summary: string; done: string[]; planned?: string[]; link?: { href: string; label: string }; picture?: { src: string; alt: string } }

/** `reply` is what we would do first, shown once someone picks anything in the group. */
export type HubIdeaGroup = { name: string; topic: HubTopic; items: string[]; reply: string }

/** A section with its own offer. `ask` is typed into the message when someone uses its button. */
export type HubPitch = { title: string; body: string; items: HubItem[]; send: string; ask: string }

export type HubCopy = {
  lang: 'en' | 'pt-BR' | 'es'
  meta: { title: string; description: string }
  greeting: string
  header: { language: string; contact: string }
  hero: { scenes: HubScene[]; intro: string; languages: string; tellUs: string; seeWork: string; scenesLabel: string; pileLabel: string }
  asks: { title: string; intro: string; send: string; items: HubAsk[] }
  why: { title: string; body: string; reasons: HubItem[]; close: string }
  /** One section about both. `photo` names the blank, which shows only while the page is a draft. */
  us: { title: string; body: string[]; languages: string; hours: string; privacy: string; team: string; photo: string }
  work: { title: string; cases: HubCase[]; draftNote: string }
  ideas: { title: string; intro: string; groups: HubIdeaGroup[]; replyTitle: string; send: string; clear: string; note: string }
  ai: HubPitch & { turn: string; before: string; builtTitle: string; built: string[] }
  job: HubPitch & { ruleTitle: string; rule: string; inside: string }
  school: HubPitch & { quote: string; quoteBy: string; rule: string }
  creative: HubPitch & { fan: string; rule: string }
  how: { title: string; steps: HubItem[]; ways: HubItem[]; payment: string }
  faq: { title: string; items: HubItem[]; other: string }
  doors: { title: string; items: { href: string; name: string; detail: string }[]; other: string }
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
