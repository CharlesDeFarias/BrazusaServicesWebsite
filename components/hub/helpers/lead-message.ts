import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import type { HubChannel, HubTopic } from '@/lib/validators/hub-lead'

/** What the person fills in. */
export type LeadFields = { topic: HubTopic | ''; name: string; contact: string; note: string; channel: HubChannel; website: string }

/** What a button asks the drawer to start with. `button` names it in the email. */
export type DrawerRequest = { button: string; topic?: HubTopic; note?: string; channel?: HubChannel }

export type FieldErrors = { name?: 'name'; contact?: 'contact' | 'email' }

export const emptyLead: LeadFields = { topic: '', name: '', contact: '', note: '', channel: 'whatsapp', website: '' }

/** The first WhatsApp message, with everything they typed in it. */
export function whatsappMessage(fields: LeadFields, copy: Pick<HubCopy, 'greeting' | 'drawer'>): string {
  const { drawer, greeting } = copy
  const topic = drawer.topics.find((item) => item.key === fields.topic)
  const lines = [
    greeting,
    `${drawer.inMessage.name}: ${fields.name.trim()}`,
    topic && `${drawer.inMessage.topic}: ${topic.label}`,
    `${drawer.inMessage.contact}: ${fields.contact.trim()}`,
  ]
  const note = fields.note.trim()
  return lines.filter(Boolean).join('\n') + (note && `\n\n${note}`)
}

export function fieldErrors({ name, contact, channel }: LeadFields): FieldErrors {
  const isEmail = /^\S+@\S+\.\S+$/.test(contact.trim())
  const isPhone = contact.replace(/\D/g, '').length >= 7
  const errors: FieldErrors = {}
  if (!name.trim()) errors.name = 'name'
  if (!isEmail && !isPhone) errors.contact = 'contact'
  else if (channel === 'email' && !isEmail) errors.contact = 'email'
  return errors
}

/** `filled` is the note the last button typed in, which the next button may replace. */
export function withRequest(fields: LeadFields, request: DrawerRequest, filled: string): LeadFields {
  const ownNote = fields.note.trim() && fields.note !== filled
  return {
    ...fields,
    topic: request.topic ?? fields.topic,
    channel: request.channel ?? fields.channel,
    note: ownNote ? fields.note : (request.note ?? ''),
  }
}
