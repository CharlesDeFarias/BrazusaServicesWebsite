export type HubAsk = {
  /** What a person would say out loud. Shown on the page and typed into their message. */
  text: string
  /** False for "something else": the message then opens with the greeting only. */
  inMessage: boolean
  /** What we would do about it. Empty for "something else", which opens the message straight away. */
  steps: string[]
}

/** One turn of the top of the page: three headline lines and the five to-dos that go with them. */
export type HubScene = { tab: string; lines: string[]; pile: string[] }

export type HubItem = { title: string; detail: string }

export type HubCase = { name: string; summary: string; done: string[]; link?: { href: string; label: string } }

export type HubCopy = {
  lang: 'en' | 'pt-BR'
  meta: { title: string; description: string }
  greeting: string
  header: { otherLanguage: string; otherLanguageShort: string; call: string }
  hero: { scenes: HubScene[]; lastLine: string; intro: string; seeWork: string; scenesLabel: string; pileLabel: string }
  asks: { title: string; intro: string; send: string; items: HubAsk[] }
  services: { title: string; business: { title: string; items: HubItem[] }; personal: { title: string; items: HubItem[] } }
  work: { title: string; cases: HubCase[] }
  how: { title: string; steps: HubItem[]; payment: string }
  people: { title: string; body: string[] }
  doors: { title: string; items: { href: string; name: string; detail: string }[]; other: string }
  contact: { title: string; body: string; text: string; whatsapp: string; call: string; email: string }
  footer: string
}
