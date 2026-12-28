import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { isReachable, type HubTopic } from '@/lib/validators/hub-lead'

/** What the person fills in. Only `contact` is needed. */
export type LeadFields = { topics: HubTopic[]; name: string; contact: string; note: string; website: string }

/** What a button asks the drawer to start with. `button` names it in the email. */
export type DrawerRequest = { button: string; topics?: HubTopic[]; note?: string }

export const emptyLead: LeadFields = { topics: [], name: '', contact: '', note: '', website: '' }

/** The first WhatsApp message, with everything they typed in it. */
export function whatsappMessage(fields: LeadFields, copy: Pick<HubCopy, 'greeting' | 'drawer'>): string {
  const { drawer, greeting } = copy
  const topics = fields.topics.filter((topic) => topic !== 'other').map((topic) => drawer.topics[topic]).join(', ')
  const name = fields.name.trim()
  const note = fields.note.trim()
  const lines = [
    greeting,
    name && `${drawer.inMessage.name}: ${name}`,
    topics && `${drawer.inMessage.topics}: ${topics}`,
    `${drawer.inMessage.contact}: ${fields.contact.trim()}`,
  ]
  return lines.filter(Boolean).join('\n') + (note && `\n\n${note}`)
}

/** Which message to show under the contact field, or null when it is fine. */
export function contactError(contact: string): 'missing' | 'email' | 'phone' | null {
  const value = contact.trim()
  if (!value) return 'missing'
  if (isReachable(value)) return null
  return value.includes('@') ? 'email' : 'phone'
}

export function toggleTopic(topics: HubTopic[], topic: HubTopic): HubTopic[] {
  return topics.includes(topic) ? topics.filter((item) => item !== topic) : [...topics, topic]
}

/** `filled` is the note the last button typed in, which the next button may replace. Topics add up. */
export function withRequest(fields: LeadFields, request: DrawerRequest, filled: string): LeadFields {
  const ownNote = fields.note.trim() && fields.note !== filled
  return {
    ...fields,
    topics: [...new Set([...fields.topics, ...(request.topics ?? [])])],
    note: ownNote ? fields.note : (request.note ?? ''),
  }
}
