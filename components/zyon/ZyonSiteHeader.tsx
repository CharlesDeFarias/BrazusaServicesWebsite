import type { JSX } from 'react'
import { headerCopy, navLinks, zyonContact } from '@/lib/copy/zyon-pro/content'
import ZyonWordmark from './ZyonWordmark'

// One <nav> for every screen size: on wide screens it sits inline between the
// wordmark and the buttons; below lg it wraps to its own row that scrolls
// sideways, so every section is one tap away on a phone without a menu button.
export default function ZyonSiteHeader(): JSX.Element {
  return (
    <header className="sticky top-0 z-40 bg-zy-ink-90 backdrop-blur border-b border-zy-steel">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-x-8">
        <a href="#zyon-hero" className="zy-focus py-4" aria-label="Zyon Pro Services, back to top">
          <ZyonWordmark />
        </a>

        <nav
          aria-label="Page sections"
          className="order-last lg:order-none w-[calc(100%+2.5rem)] sm:w-full lg:w-auto -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto [mask-image:linear-gradient(to_right,black_80%,transparent)] lg:[mask-image:none]"
        >
          <ul className="flex gap-6 lg:gap-7 text-sm font-medium whitespace-nowrap">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="zy-focus inline-block py-3 lg:py-1 text-zy-fog hover:text-zy-chalk transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={zyonContact.phoneHref}
            className="zy-focus hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-zy-chalk hover:text-zy-signal transition-colors"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-zy-signal" aria-hidden="true" />
            {zyonContact.phoneDisplay}
          </a>
          <a
            href="#get-a-quote"
            className="zy-focus inline-flex items-center min-h-11 px-4 py-2.5 text-sm font-semibold bg-zy-signal text-zy-ink hover:bg-zy-signal-deep transition-colors"
          >
            {headerCopy.estimateCta}
          </a>
        </div>
      </div>
    </header>
  )
}
