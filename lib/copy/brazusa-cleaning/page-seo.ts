// Search metadata and schema.org data for the Brazusa Cleaning page, which is
// served at both / and /clean (app/page.tsx re-exports app/clean/page.tsx).
// Added 12/28/2026 after the /zyon comparison: the page had the bare title
// "Brazusa Cleaning", no canonical (so two addresses competed) and no
// structured data. Canonical is /clean, the page's lasting address: / becomes
// the Brazusa hub on Charles's separate yes (docs/decisions.md).
// Claims are only what the page already states: phone, email, Greater Boston,
// since 1994, the service list. No languages: this page never states them.
import type { Metadata } from 'next'
import { baseCopy } from './base'

const cleaningCanonicalUrl = 'https://www.brazusa.com/clean'
const cleaningPageTitle = 'Brazusa Cleaning | Rentals, Offices and Buildings in Greater Boston'
const cleaningPageDescription =
  'Reliable, high-detail cleaning for apartments, short-term rentals, and managed properties across Greater Boston.'

export const cleaningPageMetadata: Metadata = {
  title: cleaningPageTitle,
  description: cleaningPageDescription,
  alternates: { canonical: cleaningCanonicalUrl },
  openGraph: {
    title: cleaningPageTitle,
    description: cleaningPageDescription,
    url: cleaningCanonicalUrl,
    type: 'website',
    images: [{ url: '/images/hero.webp' }],
  },
}

type CleaningServiceOffer = { '@type': 'Offer'; itemOffered: { '@type': 'Service'; name: string } }

export type CleaningStructuredData = {
  '@context': 'https://schema.org'
  '@type': 'LocalBusiness'
  name: string
  url: string
  description: string
  telephone: string
  email: string
  foundingDate: string
  areaServed: { '@type': 'AdministrativeArea'; name: string }
  hasOfferCatalog: { '@type': 'OfferCatalog'; name: string; itemListElement: CleaningServiceOffer[] }
}

export function buildCleaningStructuredData(): CleaningStructuredData {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Brazusa Cleaning',
    url: cleaningCanonicalUrl,
    description: cleaningPageDescription,
    telephone: '+1-781-686-7189',
    email: 'info@brazusa.com',
    foundingDate: '1994',
    areaServed: { '@type': 'AdministrativeArea', name: 'Greater Boston, MA' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Cleaning services',
      itemListElement: baseCopy.services.serviceDefinitions.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.name },
      })),
    },
  }
}

// For a <script type="application/ld+json">: escape "<" so no copy string can close the tag early.
export function serializeCleaningStructuredData(): string {
  return JSON.stringify(buildCleaningStructuredData()).replace(/</g, '\\u003c')
}
