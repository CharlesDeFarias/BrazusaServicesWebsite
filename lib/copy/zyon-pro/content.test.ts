import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it, expect } from 'vitest'
import * as content from './content'
import { buildZyonFaqs, zyonFaqs } from './faq'
import { capabilitySheetCopy } from './capabilities'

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
  it('answers "Where do you work?" with every approved town', () => {
    const whereAnswer = zyonFaqs.find((faq) => faq.question === 'Where do you work?')?.answer ?? ''
    for (const town of content.serviceAreaCopy.towns) expect(whereAnswer).toContain(town)
  })

  // One switch must take every such claim off the page, the FAQ and the sheet.
  it('drops every Brazusa capacity claim when the switch is off', () => {
    const capacityClaim = /Brazusa|more hands|add crews/i
    expect(collectVisibleStrings(buildZyonFaqs(false)).filter((line) => capacityClaim.test(line))).toEqual([])
    expect(collectVisibleStrings(buildZyonFaqs(true)).filter((line) => capacityClaim.test(line))).toHaveLength(1)
    expect(capabilitySheetCopy.capacity).toMatch(capacityClaim)
  })
  // One value feeds the page and the sheet.
  it('states the crew size from one value, never as a range', () => {
    const allStrings = [...pageStrings, ...collectVisibleStrings(capabilitySheetCopy)]
    expect(allStrings.filter((line) => /6 to 9|6\u20139|6-9/.test(line))).toEqual([])
    expect(content.aboutCopy.stats[0].figure).toBe(content.zyonCrewSize)
    expect(content.aboutCopy.body).toContain(`crew of ${content.zyonCrewSize} `)
    expect(capabilitySheetCopy.overview).toContain(`crew of ${content.zyonCrewSize} `)
  })

  it('offers nights and after hours, never daytime shifts', () => {
    const allStrings = [...pageStrings, ...collectVisibleStrings(capabilitySheetCopy)]
    expect(allStrings.filter((line) => /\bdays\b/i.test(line) && !/\d+ days|\bdays a week\b/i.test(line))).toEqual([])
  })

  it('does not promise a big contract on the crew alone', () => {
    const bigContract = buildZyonFaqs(false).find((faq) => faq.question === 'Can you take on a big contract?')?.answer ?? ''
    expect(bigContract).not.toMatch(/^Yes\b/)
    expect(bigContract).toContain(`crew of ${content.zyonCrewSize}`)
  })

  // Insurance is not described on the page or the sheet for now (12/31/2026).
  // To bring the lines back, revert the commit that added this test.
  it('says nothing about insurance', () => {
    const allStrings = [...pageStrings, ...collectVisibleStrings(capabilitySheetCopy), readFileSync(join(process.cwd(), 'app/zyon/layout.tsx'), 'utf8')]
    expect(allStrings.filter((line) => /insur|liability|workers\u2019 comp/i.test(line))).toEqual([])
  })
})
