import type { JSX } from 'react'

// Text-only wordmark: Zyon has no logo yet (none on record; Charles, 12/23:
// no photos or logo for now). Always "Zyon Pro Services" in full, never
// "Zyon Pro" alone, to stay clear of ZPRO Cleaning in Stoughton in search.
export default function ZyonWordmark({ onChalk = false }: { onChalk?: boolean }): JSX.Element {
  return (
    <span className="inline-flex items-baseline gap-2 font-zy-display uppercase leading-none">
      <span className={`font-extrabold text-xl sm:text-2xl tracking-tight ${onChalk ? 'text-zy-ink' : 'text-zy-chalk'}`}>Zyon Pro</span>
      <span className={`font-semibold text-xs sm:text-sm tracking-[0.14em] sm:tracking-[0.2em] ${onChalk ? 'text-zy-signal-text' : 'text-zy-signal'}`}>Services</span>
    </span>
  )
}
