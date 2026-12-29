'use client'

import { useEffect, useRef, useState, type JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { hubLanguages, languageHref } from '@/lib/copy/brazusa-hub/helpers/languages'
import HubContactLink from './HubContactLink'
import HubLanguages from './HubLanguages'
import HubNav from './HubNav'
import HubTheme from './HubTheme'

type Props = { copy: Pick<HubCopy, 'header' | 'nav' | 'lang' | 'greeting'>; base: string; draft: boolean }

/** Part of the top of the page at first, set apart by a line once someone scrolls. `draft` marks where the logo will go. */
export default function HubHeader({ copy, base, draft }: Props): JSX.Element {
  const { header, nav, lang, greeting } = copy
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
        <a href={home} className="bh-mark">{draft && <i className="bh-logo" aria-hidden="true" />}<span>Brazusa <span>Services</span></span></a>
        <HubLanguages label={header.language} lang={lang} base={base} />
        <HubContactLink greeting={greeting} button={`${header.contact} (top bar)`} className="bh-call">{header.contact}</HubContactLink>
        <HubTheme label={header.theme} />
      </header>
      <HubNav nav={nav} />
    </>
  )
}
