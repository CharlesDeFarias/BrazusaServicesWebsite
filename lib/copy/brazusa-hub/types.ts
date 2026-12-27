export type HubAsk = {
  /** What a person would say out loud. Shown on the page and typed into their message. */
  text: string
  /** False for "something else": the message then opens with the greeting only. */
  inMessage: boolean
}

export type HubItem = { title: string; detail: string }

export type HubCase = { name: string; summary: string; tags: string[]; link?: { href: string; label: string } }

export type HubCopy = {
  lang: 'en' | 'pt-BR'
  meta: { title: string; description: string }
  greeting: string
  header: { otherLanguage: string; otherLanguageShort: string; call: string }
  hero: { headline: string[]; intro: string; seeWork: string; pile: string[]; pileLabel: string }
  asks: { title: string; intro: string; items: HubAsk[] }
  services: { title: string; business: { title: string; items: HubItem[] }; personal: { title: string; items: HubItem[] } }
  work: { title: string; cases: HubCase[] }
  how: { title: string; steps: HubItem[]; payment: string }
  people: { title: string; body: string[] }
  doors: { title: string; items: { href: string; name: string; detail: string }[]; other: string }
  contact: { title: string; body: string; text: string; whatsapp: string; call: string; email: string }
  footer: string
}
