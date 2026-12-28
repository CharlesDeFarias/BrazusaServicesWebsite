import type { HubLead, HubTopic } from '@/lib/validators/hub-lead'

export type HubVisit = { place: string; device: string; receivedAt: Date }

const topicNames: Record<HubTopic, string> = {
  business: 'my business',
  job: 'my job',
  home: 'home',
  family: 'family',
  school: 'school',
  ai: 'using AI',
  life: 'my life',
  creative: 'something creative',
  website: 'a website',
  office: 'invoices and books',
  hiring: 'hiring and payroll',
  letters: 'letters and forms',
  bills: 'bills and money',
  doctors: 'doctors and appointments',
  tech: 'phones, TV and Wi-Fi',
  move: 'a move',
  trip: 'a trip',
  photos: 'photos',
  research: 'research and big decisions',
  goals: 'goals and getting organized',
  language: 'another language',
  other: 'something else',
}

function decode(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

/** The rough place comes from headers Vercel adds. The IP address itself is not kept. */
export function visitFromHeaders(headers: Headers): HubVisit {
  const place = ['x-vercel-ip-city', 'x-vercel-ip-country-region', 'x-vercel-ip-country']
    .map((name) => decode(headers.get(name) ?? ''))
    .filter(Boolean)
    .join(', ')
  return { place, device: (headers.get('user-agent') ?? '').slice(0, 300), receivedAt: new Date() }
}

/** Their email address, so Reply goes to them. Undefined when they left a phone number. */
export function replyAddress(contact: string): string | undefined {
  return /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(contact) ? contact : undefined
}

export function formatHubLead(lead: HubLead, visit: HubVisit): { subject: string; text: string } {
  const topics = lead.topics.map((topic) => topicNames[topic]).join(', ')
  const channel = lead.channel === 'whatsapp' ? 'WhatsApp' : 'the site'
  const received = visit.receivedAt.toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' })
  const about: [string, string][] = [
    ['Received', `${received} (Boston time)`],
    ['Pitch link', lead.ref],
    ['Button they pressed', lead.button],
    ['Page', [lead.page, lead.lang].filter(Boolean).join(', ')],
    ['Came from', lead.referrer],
    ['Rough place', visit.place],
    ['Their time', [lead.localTime, lead.timeZone].filter(Boolean).join(', ')],
    ['Time on the page', lead.timeOnPage],
    ['Screen', lead.screen],
    ['Device', visit.device],
  ]
  const text = [
    lead.name ? `Name: ${lead.name}` : null,
    `Reach them at: ${lead.contact}`,
    topics ? `About: ${topics}` : null,
    `Sent through: ${channel}`,
    lead.channel === 'whatsapp' ? 'WhatsApp opened for them with this note typed in. They may not have pressed send, so if nothing arrived there, write first.' : null,
    '',
    'Their note:',
    lead.note || '(they left it empty)',
    '',
    'About the visit:',
    ...about.filter(([, value]) => value).map(([label, value]) => `  ${label}: ${value}`),
  ]
  return {
    subject: `Brazusa lead: ${[lead.name || lead.contact, topics].filter(Boolean).join(', ').slice(0, 120)} (${channel})`,
    text: text.filter((part) => part !== null).join('\n'),
  }
}
