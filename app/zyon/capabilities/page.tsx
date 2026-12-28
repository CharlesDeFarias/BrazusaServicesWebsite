import type { Metadata } from 'next'
import type { JSX } from 'react'
import ZyonCapabilitySheet from '@/components/zyon/ZyonCapabilitySheet'

// A document Charles attaches to vendor letters and bids, not a page to rank:
// kept out of search and out of app/sitemap.ts, and not linked from /zyon.
export const metadata: Metadata = {
  title: 'Zyon Pro Services | Capability statement',
  description: 'Capability statement for Zyon Pro Services, Inc., commercial janitorial and event cleaning in Greater Boston.',
  robots: { index: false, follow: false },
  alternates: { canonical: 'https://www.brazusa.com/zyon/capabilities' },
}

export default function ZyonCapabilitiesPage(): JSX.Element {
  return <ZyonCapabilitySheet />
}
