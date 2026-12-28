import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Geist loaded under --font-ibm-plex-sans alias — variable name kept for backwards compat across all components
const ibmPlexSans = localFont({
  src: './fonts/geist.woff2',
  weight: '100 900',
  variable: '--font-ibm-plex-sans',
  display: 'swap',
})

const syne = localFont({
  src: './fonts/syne.woff2',
  weight: '400 800',
  variable: '--font-syne',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://brazusa.com'),
  title: 'Brazusa Cleaning',
  description: 'Reliable, high-detail cleaning for apartments, short-term rentals, and managed properties across Greater Boston.',
  openGraph: {
    title: 'Brazusa Cleaning',
    description: 'Reliable, high-detail cleaning for apartments, short-term rentals, and managed properties across Greater Boston.',
    type: 'website',
    images: [{ url: '/images/hero.webp' }],
  },
  icons: {
    icon: [
      { url: '/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${syne.variable}`}>
      <body className="overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
