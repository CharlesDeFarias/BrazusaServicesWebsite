'use client'

import { useEffect, useRef, type JSX } from 'react'
import { hubLanguages, languageHref } from '@/lib/copy/brazusa-hub/helpers/languages'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

type Props = { label: string; lang: HubCopy['lang']; base: string }

/** The language menu. A native <details>, so it opens without the page's script; the script only closes it when someone moves on. */
export default function HubLanguages({ label, lang, base }: Props): JSX.Element {
  const now = hubLanguages.find((item) => item.lang === lang) ?? hubLanguages[0]
  const menu = useRef<HTMLDetailsElement>(null)
  // Not on blur: Safari does not focus a tapped link, so the menu would close before the tap lands.
  useEffect(() => {
    const close = (event: Event): void => {
      const el = menu.current
      if (!el?.open) return
      if (event instanceof KeyboardEvent ? event.key === 'Escape' : !el.contains(event.target as Node)) el.open = false
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [])
  return (
    <details ref={menu} className="bh-lang">
      <summary aria-label={`${label}: ${now?.name}`}>
        <span className="bh-long">{now?.name}</span>
        <span className="bh-short">{now?.short}</span>
        <svg viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M1 1.5l5 5 5-5" /></svg>
      </summary>
      <ul>
        {hubLanguages.map((item) => (
          <li key={item.lang}>
            <a href={languageHref(base, item.path)} lang={item.lang} hrefLang={item.lang} aria-current={item.lang === lang ? 'page' : undefined}>{item.name}</a>
          </li>
        ))}
      </ul>
    </details>
  )
}
