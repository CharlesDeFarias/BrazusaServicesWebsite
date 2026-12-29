import { describe, it, expect } from 'vitest'
import { buildZyonStructuredData } from './structured-data'
import { zyonContact, serviceAreaCopy, servicesCopy } from './content'

const structuredData = buildZyonStructuredData()
const serialized = JSON.stringify(structuredData)

describe('Zyon structured data (schema.org LocalBusiness)', () => {
  it('describes Zyon as a local business at the canonical URL', () => {
    expect(structuredData['@context']).toBe('https://schema.org')
    expect(structuredData['@type']).toBe('LocalBusiness')
    expect(structuredData.name).toBe(zyonContact.businessName)
    expect(structuredData.legalName).toBe(zyonContact.legalName)
    expect(structuredData.url).toBe('https://www.brazusa.com/zyon')
  })

  it('uses the same phone and email the page shows', () => {
    expect(structuredData.telephone).toBe('+1-617-308-4448')
    expect(structuredData.email).toBe(zyonContact.email)
  })

  // Jean's street address is his home and the registered office: service area only.
  it('never carries a street address', () => {
    expect(structuredData).not.toHaveProperty('address')
    expect(serialized).not.toMatch(/pleasant/i)
    expect(serialized).not.toMatch(/PostalAddress/)
  })

  it('lists every town on the page as an area served', () => {
    const areaNames = structuredData.areaServed.map((area) => area.name)
    for (const town of serviceAreaCopy.towns) expect(areaNames).toContain(`${town}, MA`)
  })

  it('lists every main service by name', () => {
    const offered = structuredData.hasOfferCatalog.itemListElement.map((offer) => offer.itemOffered.name)
    expect(offered).toEqual(servicesCopy.main.map((service) => service.name))
  })

  it('claims nothing beyond the record (no ratings, reviews or prices)', () => {
    expect(serialized).not.toMatch(/aggregateRating|review|priceRange/i)
  })
})
