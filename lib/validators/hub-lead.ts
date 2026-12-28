/** The pills in the contact drawer. The first group is always on show; the rest appear after "something else". */
export const HUB_MAIN_TOPICS = ['life', 'school', 'family', 'home', 'business', 'job', 'creative', 'ai'] as const
export const HUB_MORE_TOPICS = ['website', 'office', 'hiring', 'letters', 'bills', 'doctors', 'tech', 'move', 'trip', 'photos', 'research', 'goals', 'language'] as const
export type HubTopic = (typeof HUB_MAIN_TOPICS)[number] | (typeof HUB_MORE_TOPICS)[number] | 'other'
/** `direct` is the plain send button. Both ways email us. */
export type HubChannel = 'whatsapp' | 'direct'

const ALL_TOPICS: HubTopic[] = [...HUB_MAIN_TOPICS, ...HUB_MORE_TOPICS, 'other']

/** What the contact drawer sends: what the person typed, plus what the browser knows about the visit. */
export type HubLead = {
  name: string
  contact: string
  topics: HubTopic[]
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

/** An email address, or a phone number long enough to call. The one thing every lead needs. */
export function isReachable(contact: string): boolean {
  if (contact.includes('@')) return /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>.]{2,}$/.test(contact)
  return contact.replace(/\D/g, '').length >= 7
}

/** The lead with every field cleaned, or null when there is no way to answer it. */
export function readHubLead(body: unknown): HubLead | null {
  if (!body || typeof body !== 'object') return null
  const raw = body as Record<string, unknown>
  const contact = line(raw.contact)
  if (!isReachable(contact)) return null
  if (raw.channel !== 'whatsapp' && raw.channel !== 'direct') return null
  const picked: unknown[] = Array.isArray(raw.topics) ? raw.topics : []
  return {
    name: line(raw.name, 120),
    contact,
    topics: ALL_TOPICS.filter((topic) => picked.includes(topic)),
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
