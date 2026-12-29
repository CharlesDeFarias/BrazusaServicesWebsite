import type { Metadata } from 'next'
import { cleaningPageMetadata } from '@/lib/copy/brazusa-cleaning/page-seo'

// / serves the cleaning page until the hub takes over (Charles's separate yes).
// Same metadata as /clean, canonical included, so the two addresses don't compete.
export const metadata: Metadata = cleaningPageMetadata

export { default } from './clean/page'
