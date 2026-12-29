// schema.org data for /zyon, so search engines read Zyon as a local cleaning
// business: name, phone, email, towns served and services. Neither Brazusa
// page had any (12/28 comparison). Built from the page copy so the two can't
// drift. Service-area business: no address, ever (Jean's street address is his
// home and the registered office). No ratings, reviews or prices: none exist
// on the record.
import { zyonContact, heroCopy, serviceAreaCopy, servicesCopy } from './content'

const zyonCanonicalUrl = 'https://www.brazusa.com/zyon'

type ZyonAreaServed = { '@type': 'City'; name: string }
type ZyonServiceOffer = { '@type': 'Offer'; itemOffered: { '@type': 'Service'; name: string } }

export type ZyonStructuredData = {
  '@context': 'https://schema.org'
  '@type': 'LocalBusiness'
  name: string
  legalName: string
  url: string
  description: string
  telephone: string
  email: string
  foundingDate: string
  knowsLanguage: string[]
  areaServed: ZyonAreaServed[]
  hasOfferCatalog: { '@type': 'OfferCatalog'; name: string; itemListElement: ZyonServiceOffer[] }
}

// "tel:+16173084448" -> "+1-617-308-4448", the format schema.org examples use
function formatTelephoneForSchema(phoneHref: string): string {
  const digits = phoneHref.replace(/\D/g, '')
  return `+${digits.slice(0, 1)}-${digits.slice(1, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`
}

export function buildZyonStructuredData(): ZyonStructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: zyonContact.businessName,
    legalName: zyonContact.legalName,
    url: zyonCanonicalUrl,
    description: heroCopy.subline,
    telephone: formatTelephoneForSchema(zyonContact.phoneHref),
    email: zyonContact.email,
    // Massachusetts corporation filing, organized 2021-02-24
    foundingDate: '2021-02-24',
    knowsLanguage: ['en', 'pt', 'es'],
    areaServed: serviceAreaCopy.towns.map((town) => ({ '@type': 'City', name: `${town}, MA` })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cleaning services',
      itemListElement: servicesCopy.main.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.name },
      })),
    },
  }
}

// For a <script type="application/ld+json">: escape "<" so no copy string can close the tag early.
export function serializeZyonStructuredData(): string {
  return JSON.stringify(buildZyonStructuredData()).replace(/</g, '\\u003c')
}
