import { describe, it, expect } from 'vitest'
import { findMissingQuoteDrawerField } from './quoteDrawerRequiredFields'

// /api/quote rejects a request with no space type (lib/validators/quote.ts), so
// the drawer must catch it first: otherwise the visitor sees a generic error and
// the lead is lost (found 12/28/2026 by the integration-safety review).
describe('findMissingQuoteDrawerField', () => {
  const complete = { name: 'Ana', contact: '617-555-0100', spaceType: 'office' }

  it('passes a complete request', () => {
    expect(findMissingQuoteDrawerField(complete)).toBeNull()
  })

  it('asks for name and contact first, as before', () => {
    expect(findMissingQuoteDrawerField({ ...complete, name: '  ' })).toBe('Please add your name and a way to reach you.')
    expect(findMissingQuoteDrawerField({ ...complete, contact: '' })).toBe('Please add your name and a way to reach you.')
  })

  it('asks for a type of space when none is picked', () => {
    expect(findMissingQuoteDrawerField({ ...complete, spaceType: '' })).toMatch(/type of space/i)
  })
})
