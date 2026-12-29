import { describe, it, expect } from 'vitest'
import { cleaningPageMetadata, buildCleaningStructuredData } from './page-seo'
import { baseCopy } from './base'

// 12/28/2026: / and /clean serve the same page; both point search engines at
// /clean, the page's lasting address (/ becomes the hub on Charles's yes).
describe('Brazusa Cleaning page metadata', () => {
  it('names the page for what it cleans, not just the brand', () => {
    expect(cleaningPageMetadata.title).toMatch(/^Brazusa Cleaning \| .*Greater Boston/)
  })

  it('declares /clean on www as the one canonical address', () => {
    expect(cleaningPageMetadata.alternates?.canonical).toBe('https://www.brazusa.com/clean')
  })
})

describe('Brazusa Cleaning structured data', () => {
  const structuredData = buildCleaningStructuredData()
  const serialized = JSON.stringify(structuredData)

  it('is a schema.org LocalBusiness at the canonical address', () => {
    expect(structuredData['@type']).toBe('LocalBusiness')
    expect(structuredData.url).toBe('https://www.brazusa.com/clean')
  })

  it('uses the phone and email the page shows', () => {
    expect(structuredData.telephone).toBe('+1-781-686-7189')
    expect(structuredData.email).toBe('info@brazusa.com')
  })

  it('lists the services the page lists', () => {
    const offered = structuredData.hasOfferCatalog.itemListElement.map((offer) => offer.itemOffered.name)
    expect(offered).toEqual(baseCopy.services.serviceDefinitions.map((service) => service.name))
  })

  // Google ignores review stars a business publishes about itself, and no
  // client or street address belongs here.
  it('carries no ratings, reviews, prices, address or client names', () => {
    expect(serialized).not.toMatch(/aggregateRating|review|priceRange|PostalAddress|"address"/i)
    expect(serialized).not.toMatch(/thatch|michelle|capital one|five guys/i)
  })
})
