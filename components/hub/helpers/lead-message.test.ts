import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { emptyLead, fieldErrors, whatsappMessage, withRequest } from './lead-message'

const typed = { ...emptyLead, name: 'Dana', contact: '617-555-0142', topic: 'job' as const, note: 'Sundays' }

describe('whatsappMessage', () => {
  it('carries everything they typed, so nothing has to be typed twice', () => {
    expect(whatsappMessage(typed, en)).toBe('Hi! I saw your website.\nName: Dana\nAbout: My job\nReach me at: 617-555-0142\n\nSundays')
  })
  it('leaves out what they left empty', () => {
    expect(whatsappMessage({ ...typed, topic: '', note: ' ' }, en)).toBe('Hi! I saw your website.\nName: Dana\nReach me at: 617-555-0142')
  })
})

describe('fieldErrors', () => {
  it('asks only for a name and a way to answer', () => {
    expect(fieldErrors({ ...typed, topic: '', note: '' })).toEqual({})
    expect(fieldErrors(emptyLead)).toEqual({ name: 'name', contact: 'contact' })
  })
  it('needs an email address when they want to talk by email', () => {
    expect(fieldErrors({ ...typed, channel: 'email' })).toEqual({ contact: 'email' })
    expect(fieldErrors({ ...typed, channel: 'email', contact: 'dana@example.com' })).toEqual({})
  })
  it('catches a phone number that is too short to call', () => {
    expect(fieldErrors({ ...typed, contact: '555' })).toEqual({ contact: 'contact' })
    expect(fieldErrors({ ...typed, contact: '+55 33 99999-0000' })).toEqual({})
  })
})

describe('withRequest', () => {
  it('fills in what the button was about', () => {
    expect(withRequest(emptyLead, { button: 'x', topic: 'home', note: 'The Wi-Fi' }, '')).toMatchObject({ topic: 'home', note: 'The Wi-Fi' })
  })
  it('never overwrites a note they wrote themselves, but replaces one a button filled in', () => {
    expect(withRequest(typed, { button: 'x', note: 'The Wi-Fi' }, '').note).toBe('Sundays')
    expect(withRequest({ ...typed, note: 'The Wi-Fi' }, { button: 'y', note: 'A letter' }, 'The Wi-Fi').note).toBe('A letter')
  })
})
