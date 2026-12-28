import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { contactError, emptyLead, toggleTopic, whatsappMessage, withRequest, type LeadFields } from './lead-message'

const typed: LeadFields = { ...emptyLead, name: 'Dana', contact: '617-555-0142', topics: ['job', 'ai'], note: 'Sundays' }

describe('whatsappMessage', () => {
  it('carries everything they typed, so nothing has to be typed twice', () => {
    expect(whatsappMessage(typed, en)).toBe('Hi! I saw your website.\nName: Dana\nAbout: My job, Using AI\nReach me at: 617-555-0142\n\nSundays')
  })
  it('leaves out what they left empty', () => {
    expect(whatsappMessage({ ...emptyLead, contact: '617-555-0142', topics: ['other'] }, en)).toBe('Hi! I saw your website.\nReach me at: 617-555-0142')
  })
})

describe('contactError', () => {
  it('tells a half-typed email from a short phone number', () => {
    expect(contactError(' ')).toBe('missing')
    expect(contactError('dana@example')).toBe('email')
    expect(contactError('555')).toBe('phone')
    expect(contactError('dana@example.com')).toBeNull()
  })
})

describe('toggleTopic', () => {
  it('adds and takes away, one at a time', () => {
    expect(toggleTopic(['job'], 'ai')).toEqual(['job', 'ai'])
    expect(toggleTopic(['job', 'ai'], 'job')).toEqual(['ai'])
  })
})

describe('withRequest', () => {
  it('adds what the button was about to what they already picked', () => {
    expect(withRequest(typed, { button: 'x', topics: ['home', 'ai'] }, '').topics).toEqual(['job', 'ai', 'home'])
  })
  it('never overwrites a note they wrote themselves, but replaces one a button filled in', () => {
    expect(withRequest(typed, { button: 'x', note: 'The Wi-Fi' }, '').note).toBe('Sundays')
    expect(withRequest({ ...typed, note: 'The Wi-Fi' }, { button: 'y', note: 'A letter' }, 'The Wi-Fi').note).toBe('A letter')
  })
})
