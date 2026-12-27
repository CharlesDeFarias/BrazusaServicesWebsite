import { describe, it, expect } from 'vitest'
import { emailLink, messageLink } from './message-link'

const contact = { phone: '+16175550100', phoneDisplay: '617-555-0100', whatsapp: null, email: 'a@example.com' }

describe('messageLink', () => {
  it('opens a text message with the words typed in when there is no WhatsApp number', () => {
    expect(messageLink(contact, 'Hi! I’m & you?')).toBe('sms:+16175550100?&body=Hi!%20I%E2%80%99m%20%26%20you%3F')
  })
  it('opens WhatsApp once a number is set', () => {
    expect(messageLink({ ...contact, whatsapp: '16175550100' }, 'Oi')).toBe('https://wa.me/16175550100?text=Oi')
  })
  it('opens an email with the same words on a computer', () => {
    expect(emailLink(contact, 'Oi! Tudo bem?')).toBe('mailto:a@example.com?subject=Brazusa&body=Oi!%20Tudo%20bem%3F')
  })
})
