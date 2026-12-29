'use client'

import type { JSX } from 'react'
import { THEME_KEY } from './helpers/theme'

/** Switches between the dark look and the yellow one. The page starts dark; the choice stays in the browser (helpers/theme.ts). */
export default function HubTheme({ label }: { label: string }): JSX.Element {
  function change(button: HTMLElement): void {
    const root = button.closest<HTMLElement>('.bh-root')
    if (!root) return
    const gold = root.dataset.theme !== 'gold'
    if (gold) root.dataset.theme = 'gold'
    else delete root.dataset.theme
    try {
      localStorage.setItem(THEME_KEY, gold ? 'gold' : 'dark')
    } catch {
      // Private windows can refuse storage. The switch still works on this page.
    }
  }
  return (
    <button type="button" className="bh-theme" aria-label={label} title={label} onClick={(event) => change(event.currentTarget)}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></svg>
    </button>
  )
}
