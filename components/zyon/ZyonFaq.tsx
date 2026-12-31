import type { JSX } from 'react'
import { zyonContact } from '@/lib/copy/zyon-pro/content'
import { zyonFaqs, zyonFaqsCopy } from '@/lib/copy/zyon-pro/faq'

// Native <details> keeps this a server component: keyboard and screen-reader
// support come free, and the answers stay in the HTML for search engines.
export default function ZyonFaq(): JSX.Element {
  return (
    <section id="faq" className="zy-chalk-surface scroll-mt-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-20">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-zy-signal-text font-semibold">{zyonFaqsCopy.eyebrow}</p>
          <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-ink">
            {zyonFaqsCopy.headline}
          </h2>
          <p className="mt-6 text-zy-slate">
            Something else?{' '}
            <a href={zyonContact.phoneHref} className="zy-focus inline-block py-3 -my-3 font-semibold text-zy-ink underline decoration-zy-signal-text decoration-2 underline-offset-4">
              Call {zyonContact.phoneDisplay}
            </a>
          </p>
        </div>

        <div className="border-t-2 border-zy-ink">
          {zyonFaqs.map((faq) => (
            <details key={faq.question} className="group border-b border-zy-ink-10">
              <summary className="zy-focus flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="font-semibold text-lg text-zy-ink">{faq.question}</span>
                <span className="shrink-0 w-8 h-8 flex items-center justify-center bg-zy-ink text-zy-chalk" aria-hidden="true">
                  <span className="font-zy-display font-extrabold text-xl leading-none transition-transform group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="pb-6 pr-14 leading-relaxed text-zy-slate">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
