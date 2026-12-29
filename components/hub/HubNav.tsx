'use client'

import { useEffect, useRef, useState, type JSX } from 'react'
import type { HubCopy, HubSection } from '@/lib/copy/brazusa-hub/types'

/** The menu of sections under the top bar. It marks where people are, and on a phone it steps aside while they scroll down. */
export default function HubNav({ nav }: Pick<HubCopy, 'nav'>): JSX.Element {
  const bar = useRef<HTMLElement>(null)
  const [now, setNow] = useState<HubSection | null>(null)
  const [away, setAway] = useState(false)
  const sections = Object.entries(nav.items) as [HubSection, string][]

  useEffect(() => {
    const watch = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const id = entry.target.id as HubSection
        setNow((was) => (entry.isIntersecting ? id : was === id ? null : was))
      }
    }, { rootMargin: '-40% 0px -59% 0px' })
    for (const id of Object.keys(nav.items)) {
      const section = document.getElementById(id)
      if (section) watch.observe(section)
    }
    return () => watch.disconnect()
  }, [nav.items])

  useEffect(() => {
    let last = scrollY
    const onScroll = (): void => {
      if (Math.abs(scrollY - last) < 8) return
      setAway(scrollY > last && scrollY > 200)
      last = scrollY
    }
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // Keeps the marked one in view when the menu is wider than the screen.
  useEffect(() => {
    const link = bar.current?.querySelector<HTMLElement>('[aria-current]')
    if (bar.current && link) bar.current.scrollTo({ left: link.offsetLeft - (bar.current.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' })
  }, [now])

  return (
    <nav ref={bar} className="bh-nav" aria-label={nav.label} data-away={away || undefined} onFocus={() => setAway(false)}>
      {sections.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={now === id ? 'location' : undefined}>{name}</a>)}
    </nav>
  )
}
