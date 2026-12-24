import type { Metadata } from 'next'
import type { ReactNode, JSX } from 'react'
import { Big_Shoulders_Display, Instrument_Sans } from 'next/font/google'
import './zyon.css'

// Scoped to /zyon only, exposed as CSS variables that the `zy-` font tokens
// in globals.css read. Big Shoulders is a condensed signage face: it reads as
// working-building, not boutique, which fits a night-shift commercial crew.
const bigShoulders = Big_Shoulders_Display({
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

const title = 'Zyon Pro Services | Commercial Cleaning, Greater Boston | Jean Farias'
const description =
  'Commercial, facility and event cleaning across Greater Boston. Owner Jean Farias answers the phone, quotes the job and supervises the work. Insured, night shifts available.'

export const metadata: Metadata = {
  title,
  description,
  // Hidden from search until Charles calls the page production-ready; it is
  // also left out of app/sitemap.ts for the same reason.
  robots: { index: false, follow: false },
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
}

export default function ZyonLayout({ children }: { children: ReactNode }): JSX.Element {
  return <div className={`zy-root ${bigShoulders.variable} ${instrumentSans.variable}`}>{children}</div>
}
