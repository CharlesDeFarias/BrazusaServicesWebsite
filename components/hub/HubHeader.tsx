'use client'

import { useEffect, useRef, useState, type JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubContactLink from './HubContactLink'

type Props = { header: HubCopy['header']; lang: HubCopy['lang']; greeting: string; homeHref: string; otherLanguageHref: string }

/** Yellow with the top of the page, white once someone scrolls. */
export default function HubHeader({ header, lang, greeting, homeHref, otherLanguageHref }: Props): JSX.Element {
  const top = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const other = lang === 'en' ? 'pt-BR' : 'en'

  useEffect(() => {
    if (!top.current) return
    const watch = new IntersectionObserver(([entry]) => setScrolled(!entry?.isIntersecting))
    watch.observe(top.current)
    return () => watch.disconnect()
  }, [])

  return (
    <>
      <div ref={top} className="bh-top" />
      <header className="bh-header" data-scrolled={scrolled || undefined}>
        <a href={homeHref} className="bh-mark">Brazusa</a>
        <a href={otherLanguageHref} className="bh-lang" lang={other} hrefLang={other} aria-label={header.otherLanguage}>
          <span className="bh-long">{header.otherLanguage}</span>
          <span className="bh-short">{header.otherLanguageShort}</span>
        </a>
        <HubContactLink greeting={greeting} button={`${header.contact} (top bar)`} className="bh-call">{header.contact}</HubContactLink>
      </header>
    </>
  )
}
