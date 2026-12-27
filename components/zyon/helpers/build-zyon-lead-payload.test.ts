import { describe, it, expect } from 'vitest'
import { validateQuote } from '@/lib/validators/quote'
import { buildZyonLeadPayload, type ZyonLeadInput } from './build-zyon-lead-payload'

const completeLead: ZyonLeadInput = {
  name: '  Dana Office Manager ',
  contact: ' 617-555-0100 ',
  contactMethod: 'phone',
  placeType: 'office',
  town: 'Norwood',
  schedule: 'Nights, 3x a week',
  notes: 'Two floors, about 8,000 sq ft',
  website: '',
}

describe('buildZyonLeadPayload', () => {
  it('produces a payload the live /api/quote validator accepts', () => {
    expect(validateQuote(buildZyonLeadPayload(completeLead))).toEqual({ valid: true })
  })

  it('routes through the existing brazusa-cleaning destinations so no API change is needed', () => {
    expect(buildZyonLeadPayload(completeLead).clientId).toBe('brazusa-cleaning')
  })

  it('tags the notes so Zyon leads are obvious in the Brazusa inbox, Airtable and Sheet', () => {
    const payload = buildZyonLeadPayload(completeLead)
    expect(payload.notes?.startsWith('ZYON PAGE LEAD')).toBe(true)
    expect(payload.notes).toContain('Place: Office')
    expect(payload.notes).toContain('Town: Norwood')
    expect(payload.notes).toContain('When: Nights, 3x a week')
    expect(payload.notes).toContain('Notes: Two floors, about 8,000 sq ft')
  })

  it('trims what the visitor typed', () => {
    const payload = buildZyonLeadPayload(completeLead)
    expect(payload.name).toBe('Dana Office Manager')
    expect(payload.contact).toBe('617-555-0100')
  })

  it('leaves blank optional fields out of the notes and the address', () => {
    const payload = buildZyonLeadPayload({ ...completeLead, town: ' ', schedule: '', notes: '' })
    expect(payload.notes).toBe('ZYON PAGE LEAD | Place: Office')
    expect(payload.address).toBeUndefined()
  })

  it.each([
    ['office', 'office'],
    ['facility', 'property'],
    ['event', 'other'],
    ['moveout', 'other'],
    ['str', 'str'],
    ['other', 'other'],
  ] as const)('maps place type %s to spaceType %s', (placeType, spaceType) => {
    const payload = buildZyonLeadPayload({ ...completeLead, placeType })
    expect(payload.spaceType).toBe(spaceType)
    expect(validateQuote(payload).valid).toBe(true)
  })

  it('passes the honeypot through untouched so the route can drop bot submissions', () => {
    expect(buildZyonLeadPayload({ ...completeLead, website: 'spam.example' }).website).toBe('spam.example')
  })
})
