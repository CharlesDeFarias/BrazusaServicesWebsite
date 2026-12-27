import type { JSX } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

type Props = { copy: HubCopy; homeHref: string; otherLanguageHref: string }

export default function HubHeader({ copy, homeHref, otherLanguageHref }: Props): JSX.Element {
  const { header, lang } = copy
  return (
    <header className="bh-header">
      <a href={homeHref} className="bh-mark">Brazusa</a>
      <a href={otherLanguageHref} className="bh-lang" lang={lang === 'en' ? 'pt-BR' : 'en'} hrefLang={lang === 'en' ? 'pt-BR' : 'en'} aria-label={header.otherLanguage}>
        <span className="bh-long">{header.otherLanguage}</span>
        <span className="bh-short">{header.otherLanguageShort}</span>
      </a>
      <a href={`tel:${hubContact.phone}`} className="bh-call" aria-label={`${header.call} ${hubContact.phoneDisplay}`}>
        <span className="bh-long">{hubContact.phoneDisplay}</span>
        <span className="bh-short">{header.call}</span>
      </a>
    </header>
  )
}
