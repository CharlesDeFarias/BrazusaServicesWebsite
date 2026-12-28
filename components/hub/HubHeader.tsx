'use client'

import { useEffect, useRef, useState, type JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { hubLanguages, languageHref } from '@/lib/copy/brazusa-hub/helpers/languages'
import HubContactLink from './HubContactLink'
import HubLanguages from './HubLanguages'

type Props = { header: HubCopy['header']; lang: HubCopy['lang']; greeting: string; base: string }

/** Yellow with the top of the page, white once someone scrolls. */
export default function HubHeader({ header, lang, greeting, base }: Props): JSX.Element {
  const top = useRef<HTMLDivElement>(null)
  const [scrolled, setScrolled] = useState(false)
  const home = languageHref(base, hubLanguages.find((item) => item.lang === lang)?.path ?? '')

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
        <a href={home} className="bh-mark">Brazusa <span>Services</span></a>
        <HubLanguages label={header.language} lang={lang} base={base} />
        <HubContactLink greeting={greeting} button={`${header.contact} (top bar)`} className="bh-call">{header.contact}</HubContactLink>
      </header>
    </>
  )
}
