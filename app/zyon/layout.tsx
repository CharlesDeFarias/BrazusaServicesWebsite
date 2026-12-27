import type { Metadata } from 'next'
import type { ReactNode, JSX } from 'react'
import { Big_Shoulders, Instrument_Sans } from 'next/font/google'
import './zyon.css'

// Scoped to /zyon only, exposed as CSS variables that app/zyon/zyon.css reads
// into the `zy-` font tokens. Big Shoulders (Google merged its Display cut into
// it) is a condensed signage face: working-building, not boutique, which fits a
// night-shift commercial crew.
const bigShoulders = Big_Shoulders({
  subsets: ['latin'],
  weight: ['600', '800'],
  variable: '--font-big-shoulders',
  display: 'swap',
})

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-instrument-sans',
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
  return <div className={`zy-root ${bigShoulders.variable} ${instrumentSans.variable}`}>{children}</div>
}
