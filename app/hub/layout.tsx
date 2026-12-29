import type { ReactNode, JSX } from 'react'
import localFont from 'next/font/local'
import { themeScript } from '@/components/hub/helpers/theme'
import './hub-theme.css'
import './hub.css'
import './hub-rows.css'
import './hub-sections.css'
import './hub-drawer.css'
import './hub-motion.css'

// Gabarito comes from a Brazilian type studio (Naipe Foundry): friendly, heavy,
// and easy to read at a glance. Golos Text is a plain, very legible body face.
const gabarito = localFont({ src: '../fonts/gabarito.woff2', weight: '400 900', variable: '--font-gabarito', display: 'swap' })
const golos = localFont({ src: '../fonts/golos-text.woff2', weight: '400 900', variable: '--font-golos', display: 'swap' })

export default function HubLayout({ children }: { children: ReactNode }): JSX.Element {
  return (
    // The script below may set data-theme before React arrives, so React is told not to mind.
    <div className={`bh-root ${gabarito.variable} ${golos.variable}`} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      {children}
    </div>
  )
}
