import type { JSX } from 'react'
import { cleaningFaqCopy } from '@/lib/copy/brazusa-cleaning/faq'

// Common questions, just before the final call to action (added 12/29/2026).
// Native <details> so each answer opens without JavaScript and works with a
// keyboard and screen reader out of the box. Linen band to follow ServiceArea's
// gradient into FinalCTA's off-white.
export default function CleaningFaq(): JSX.Element {
  return (
    <section
      id="faq"
      aria-labelledby="cleaning-faq-title"
      className="grain pt-10 pb-12 px-6"
      style={{ background: 'var(--color-linen)', borderTop: '1px solid var(--color-light-gray)', scrollMarginTop: '56px' }}
    >
      <div className="max-w-5xl mx-auto grid md:grid-cols-[1fr_2fr] gap-6 md:gap-12">
        <div>
          <p
            className="text-xs uppercase mb-3 text-warm-gray"
            style={{ letterSpacing: '0.12em', fontFamily: 'var(--font-syne)' }}
          >
            {cleaningFaqCopy.eyebrow}
          </p>
          <h2 id="cleaning-faq-title" className="text-3xl md:text-4xl text-navy leading-snug">
            {cleaningFaqCopy.headline}
          </h2>
        </div>

        <div style={{ borderTop: '1px solid var(--color-navy-20)' }}>
          {cleaningFaqCopy.items.map((item) => (
            <details key={item.question} className="group" style={{ borderBottom: '1px solid var(--color-light-gray)' }}>
              <summary className="flex items-center justify-between gap-4 py-4 min-h-[44px] cursor-pointer list-none text-navy font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <span aria-hidden="true" className="shrink-0 text-brand-gold text-xl leading-none transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 pr-8 text-sm leading-relaxed text-warm-gray-darker">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
