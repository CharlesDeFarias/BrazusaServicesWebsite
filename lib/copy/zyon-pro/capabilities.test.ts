import { describe, expect, it } from 'vitest'
import { capabilitySheetCopy } from './capabilities'
import { zyonContact } from './content'

// The sheet goes to facility firms and public buyers as a file they keep, so a
// wrong or private detail on it outlives any page edit.
const sheetText = JSON.stringify(capabilitySheetCopy)

describe('capabilitySheetCopy', () => {
  it('has no em dash anywhere', () => {
    expect(sheetText).not.toContain('\u2014')
  })

  it('never shows the registered office, which is the owner\u2019s home', () => {
    expect(sheetText.toLowerCase()).not.toContain('pleasant')
    expect(sheetText.toLowerCase()).not.toContain('north reading, ma 0')
  })

  it('names no client', () => {
    expect(sheetText.toLowerCase()).not.toContain('skating')
    expect(sheetText.toLowerCase()).not.toContain('frog pond')
    expect(sheetText.toLowerCase()).not.toContain('thatch')
  })

  it('claims no registration or certification Zyon does not hold yet', () => {
    for (const unheld of ['UEI', 'CAGE', 'MBE', 'certified', 'SAM.gov']) {
      expect(sheetText).not.toContain(unheld)
    }
  })

  it('carries the janitorial NAICS code and the state ID buyers file under', () => {
    expect(sheetText).toContain('561720')
    expect(sheetText).toContain('001489967')
  })

  it('uses the same phone and email as the landing page', () => {
    expect(capabilitySheetCopy.contact.phone).toBe(zyonContact.phoneDisplay)
    expect(capabilitySheetCopy.contact.email).toBe(zyonContact.email)
  })
})
