import { describe, it, expect } from 'vitest'
import * as content from './content'
import { zyonFaqs } from './faq'

// Every string a visitor can read on /zyon, gathered from the copy modules.
function collectVisibleStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(collectVisibleStrings)
  if (value && typeof value === 'object') return Object.values(value).flatMap(collectVisibleStrings)
  return []
}

const { zyonContact, aboutCopy, ...sectionCopy } = content
const pageStrings = collectVisibleStrings([sectionCopy, aboutCopy, zyonFaqs])

describe('Zyon page copy rules', () => {
  it('uses no em dashes (house voice rule)', () => {
    expect(pageStrings.filter((line) => line.includes('\u2014'))).toEqual([])
  })

  // Charles, 12/27: company first. Jean is named once, as owner, in About.
  it('names Jean only in the About section', () => {
    const outsideAbout = collectVisibleStrings([sectionCopy, zyonFaqs]).filter((line) => /\bJean\b/.test(line))
    expect(outsideAbout).toEqual([])
    expect(collectVisibleStrings(aboutCopy).filter((line) => /\bJean\b/.test(line))).toHaveLength(1)
  })

  it('never names Brazusa Cleaning clients or the Thatch account', () => {
    expect(pageStrings.filter((line) => /thatch/i.test(line))).toEqual([])
  })

  // Charles 12/28 (from the Brazusa comparison): a real person answers, but no
  // reply-time promise until Jean confirms one.
  it('says the owner replies, without promising a reply time', () => {
    expect(content.quoteRequestFormCopy.successBody).toMatch(/\bowner\b/)
    expect(content.quoteRequestFormCopy.successBody).not.toMatch(/same day|within|minutes|hours/i)
  })

  it('explains what sets the price without quoting numbers', () => {
    expect(content.schedulesCopy.priceFactors.length).toBeGreaterThanOrEqual(4)
    expect(collectVisibleStrings(content.schedulesCopy.priceFactors).filter((line) => /\$|\d/.test(line))).toEqual([])
  })

  it('lists the towns Charles approved on 12/28', () => {
    expect(content.serviceAreaCopy.towns).toEqual(
      expect.arrayContaining(['Boston', 'Norwood', 'North Reading', 'Dedham', 'Westwood', 'Canton', 'Walpole', 'Needham', 'Quincy']),
    )
  })

  it('keeps the contact details Jean gave', () => {
    expect(zyonContact.phoneHref).toBe('tel:+16173084448')
    expect(zyonContact.email).toBe('jeanlfarias@hotmail.com')
  })
})
