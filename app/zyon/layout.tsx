import type { Metadata } from 'next'
import type { ReactNode, JSX } from 'react'
import localFont from 'next/font/local'
import './zyon.css'

// Scoped to /zyon only, exposed as CSS variables that app/zyon/zyon.css reads
// into the `zy-` font tokens. v2 (12/28): Zilla Slab is a sturdy slab serif,
// the face of a painted van door or a printed trade notice: old school and
// hands-on, still crisp. Libre Franklin revives Franklin Gothic, the plain
// American workhorse of invoices and newspapers. They replace Big Shoulders and
// Instrument Sans, which read as tech. Files live in app/fonts (no build fetch).
const zillaSlab = localFont({
  src: [
    { path: '../fonts/zilla-slab-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/zilla-slab-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-zilla-slab',
  display: 'swap',
})

// One variable file covers 400 to 700
const libreFranklin = localFont({
  src: [{ path: '../fonts/libre-franklin.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-libre-franklin',
  display: 'swap',
})

const title = 'Zyon Pro Services | Commercial Cleaning in Greater Boston'
const description =
  'Office, facility, event and move-out cleaning across Greater Boston. Daily, weekly or one-time, nights available. Insured, free on-site estimate, crew speaks English, Portuguese and Spanish.'

export const metadata: Metadata = {
  title,
  description,
  // Indexed and in app/sitemap.ts since Charles's go-live yes (12/24). The Zyon
  // domains redirect here (next.config.ts), so this is the one canonical URL.
  alternates: { canonical: 'https://www.brazusa.com/zyon' },
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function ZyonLayout({ children }: { children: ReactNode }): JSX.Element {
  return <div className={`zy-root ${zillaSlab.variable} ${libreFranklin.variable}`}>{children}</div>
}
