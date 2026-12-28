import type { ReactNode, JSX } from 'react'
import localFont from 'next/font/local'
import './hub.css'
import './hub-sections.css'
import './hub-drawer.css'
import './hub-motion.css'

// Gabarito comes from a Brazilian type studio (Naipe Foundry): friendly, heavy,
// and easy to read at a glance. Golos Text is a plain, very legible body face.
const gabarito = localFont({ src: '../fonts/gabarito.woff2', weight: '400 900', variable: '--font-gabarito', display: 'swap' })
const golos = localFont({ src: '../fonts/golos-text.woff2', weight: '400 900', variable: '--font-golos', display: 'swap' })

export default function HubLayout({ children }: { children: ReactNode }): JSX.Element {
  return <div className={`bh-root ${gabarito.variable} ${golos.variable}`}>{children}</div>
}
