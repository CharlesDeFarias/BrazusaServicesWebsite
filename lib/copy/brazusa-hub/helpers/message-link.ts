import type { HubContact } from '../contact'

/** A link that opens WhatsApp, or a text message when there is no WhatsApp number, with `message` already typed. */
export function messageLink(contact: HubContact, message: string): string {
  const body = encodeURIComponent(message)
  // `?&body=` is the one form both iPhone and Android accept.
  return contact.whatsapp ? `https://wa.me/${contact.whatsapp}?text=${body}` : `sms:${contact.phone}?&body=${body}`
}

/** An email with `message` already typed, for computers, where text-message links do nothing. */
export function emailLink(contact: HubContact, message: string): string {
  return `mailto:${contact.email}?subject=Brazusa&body=${encodeURIComponent(message)}`
}
