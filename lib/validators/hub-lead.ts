export const HUB_TOPICS = ['business', 'job', 'home', 'family', 'college', 'other'] as const
export type HubTopic = (typeof HUB_TOPICS)[number]
export type HubChannel = 'whatsapp' | 'email'

/** What the contact drawer sends: what the person typed, plus what the browser knows about the visit. */
export type HubLead = {
  name: string
  contact: string
  topic: HubTopic | ''
  note: string
  channel: HubChannel
  lang: string
  page: string
  /** Which button opened the drawer. */
  button: string
  /** The `?ref=` tag on the link they were sent, so one pitch can be told from another. */
  ref: string
  /** The site they came from. */
  referrer: string
  timeZone: string
  localTime: string
  screen: string
  timeOnPage: string
}

/** Longest note the drawer accepts. It also has to fit in a WhatsApp link. */
export const NOTE_MAX = 2000

function line(value: unknown, max = 200): string {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : ''
}

/** The lead with every field cleaned, or null when there is no way to answer it. */
export function readHubLead(body: unknown): HubLead | null {
  if (!body || typeof body !== 'object') return null
  const raw = body as Record<string, unknown>
  const name = line(raw.name, 120)
  const contact = line(raw.contact)
  if (!name || !contact) return null
  if (raw.channel !== 'whatsapp' && raw.channel !== 'email') return null
  return {
    name,
    contact,
    topic: HUB_TOPICS.find((topic) => topic === raw.topic) ?? '',
    note: typeof raw.note === 'string' ? raw.note.trim().slice(0, NOTE_MAX) : '',
    channel: raw.channel,
    lang: line(raw.lang, 10),
    page: line(raw.page),
    button: line(raw.button),
    ref: line(raw.ref, 80),
    referrer: line(raw.referrer, 300),
    timeZone: line(raw.timeZone, 60),
    localTime: line(raw.localTime, 60),
    screen: line(raw.screen, 30),
    timeOnPage: line(raw.timeOnPage, 30),
  }
}
