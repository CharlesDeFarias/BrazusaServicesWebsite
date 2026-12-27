import type { Metadata } from 'next'
import type { HubCopy } from '../types'

// Unlisted while Charles reviews it. When this becomes the home page: drop
// `robots`, add canonical and language alternates, and add it to app/sitemap.ts.
export function hubMetadata(copy: HubCopy): Metadata {
  const { title, description } = copy.meta
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}
