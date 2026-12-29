import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { cleaningPageMetadata } from '@/lib/copy/brazusa-cleaning/page-seo'

// The cleaning page is a client component, so its metadata lives here (and in
// app/page.tsx, which serves the same page at /).
export const metadata: Metadata = cleaningPageMetadata

export default function CleanLayout({ children }: { children: ReactNode }): ReactNode {
  return children
}
