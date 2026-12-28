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

export type HubCase = { name: string; summary: string; done: string[]; link?: { href: string; label: string }; picture?: { src: string; alt: string } }

export type HubCopy = {
  lang: 'en' | 'pt-BR'
  meta: { title: string; description: string }
  greeting: string
  header: { otherLanguage: string; otherLanguageShort: string; contact: string }
  hero: { scenes: HubScene[]; lastLine: string; intro: string; tellUs: string; seeWork: string; scenesLabel: string; pileLabel: string }
  asks: { title: string; intro: string; send: string; items: HubAsk[] }
  services: { title: string; groups: { title: string; items: HubItem[] }[] }
  work: { title: string; cases: HubCase[] }
  how: { title: string; steps: HubItem[]; payment: string }
  person: {
    title: string
    body: string[]
    ways: HubItem[]
    privacy: string
    /** Shown only while the page is a draft, in place of what Charles still has to give. */
    blanks: { photo: string; hours: string }
  }
  doors: { title: string; items: { href: string; name: string; detail: string }[]; other: string }
  contact: { title: string; body: string; whatsapp: string; call: string; email: string }
  drawer: {
    title: string
    close: string
    topicLabel: string
    topics: { key: HubTopic; label: string }[]
    name: string
    contact: string
    note: string
    channelLabel: string
    channels: Record<HubChannel, string>
    send: Record<HubChannel, string>
    sending: string
    /** Tells people, before they press, that we get the note at once and what comes with it. */
    fine: Record<HubChannel, string>
    rather: string
    call: string
    errors: { name: string; contact: string; email: string }
    inMessage: { name: string; topic: string; contact: string }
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
