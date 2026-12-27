import type { ReactNode, JSX } from 'react'
import { Gabarito, Golos_Text } from 'next/font/google'
import './hub.css'

// Gabarito comes from a Brazilian type studio (Naipe Foundry): friendly, heavy,
// and easy to read at a glance. Golos Text is a plain, very legible body face.
const gabarito = Gabarito({ subsets: ['latin'], variable: '--font-gabarito', display: 'swap' })
const golos = Golos_Text({ subsets: ['latin'], variable: '--font-golos', display: 'swap' })

export default function HubLayout({ children }: { children: ReactNode }): JSX.Element {
  return <div className={`bh-root ${gabarito.variable} ${golos.variable}`}>{children}</div>
}
