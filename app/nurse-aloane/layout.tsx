import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { LanguageProvider } from '@/components/nurse-aloane/LanguageProvider'
import './nurse-aloane.css'

// Scoped to the /nurse-aloane route only — exposed as CSS variables that the
// `na-` design tokens (globals.css @theme) reference.
const cormorant = localFont({
  src: [
    { path: '../fonts/cormorant-garamond.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/cormorant-garamond.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/cormorant-garamond.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/cormorant-garamond-italic.woff2', weight: '400', style: 'italic' },
    { path: '../fonts/cormorant-garamond-italic.woff2', weight: '500', style: 'italic' },
    { path: '../fonts/cormorant-garamond-italic.woff2', weight: '600', style: 'italic' },
  ],
  adjustFontFallback: 'Times New Roman',
  variable: '--font-cormorant',
  display: 'swap',
})

const jost = localFont({
  src: [
    { path: '../fonts/jost.woff2', weight: '300', style: 'normal' },
    { path: '../fonts/jost.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/jost.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/jost.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-jost',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Nurse Aloane · Certified Nurse Injector · Greater Boston',
  description:
    'Nurse Aloane — Certified Nurse Injector serving the Greater Boston area. Botox, fillers, PRP, vitamins, peptides and medical weight loss.',
  // A preview with sample reviews and unconfirmed wording: kept out of search until the owner has approved it.
  robots: { index: false, follow: false },
}

export default function NurseAloaneLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`na-root ${cormorant.variable} ${jost.variable}`}>
      <LanguageProvider>{children}</LanguageProvider>
    </div>
  )
}
