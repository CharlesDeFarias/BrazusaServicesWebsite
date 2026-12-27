'use client'

import { type JSX, useEffect, useState } from 'react'
import { stickyBarCopy, zyonContact } from '@/lib/copy/zyon-pro/content'

// Mobile only. Slides in once the hero (which already has both buttons) scrolls
// away, and hides again over the form so it never covers the submit button.
export default function StickyCallBar(): JSX.Element {
  const [isHeroVisible, setIsHeroVisible] = useState(true)
  const [isFormVisible, setIsFormVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('zyon-hero')
    const form = document.getElementById('get-a-quote')
    if (!hero || !form) return
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === hero) setIsHeroVisible(entry.isIntersecting)
        if (entry.target === form) setIsFormVisible(entry.isIntersecting)
      }
    })
    observer.observe(hero)
    observer.observe(form)
    return () => observer.disconnect()
  }, [])

  const isShown = !isHeroVisible && !isFormVisible

  return (
    <div
      className="sm:hidden fixed left-0 right-0 bottom-0 z-50 grid grid-cols-2 border-t border-zy-steel bg-zy-panel pb-[env(safe-area-inset-bottom)] transition-transform duration-300"
      style={{ transform: isShown ? 'translateY(0)' : 'translateY(110%)' }}
      aria-hidden={!isShown}
    >
      <a
        href={zyonContact.phoneHref}
        tabIndex={isShown ? 0 : -1}
        className="zy-focus flex items-center justify-center py-4 min-h-[56px] text-sm font-semibold bg-zy-signal text-zy-ink"
      >
        {stickyBarCopy.call} {zyonContact.phoneDisplay}
      </a>
      <a
        href="#get-a-quote"
        tabIndex={isShown ? 0 : -1}
        className="zy-focus flex items-center justify-center py-4 min-h-[56px] text-sm font-semibold bg-zy-panel text-zy-chalk"
      >
        {stickyBarCopy.estimate}
      </a>
    </div>
  )
}
