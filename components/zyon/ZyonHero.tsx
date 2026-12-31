import type { JSX } from 'react'
import { heroCopy, zyonContact } from '@/lib/copy/zyon-pro/content'

export default function ZyonHero(): JSX.Element {
  return (
    <section id="zyon-hero" className="relative overflow-hidden zy-paper scroll-mt-28">

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24 grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-14 items-center">
        <div>
          <p className="zy-rise flex items-center gap-3 text-xs sm:text-sm uppercase tracking-[0.18em] font-semibold text-zy-signal mb-6">
            <span aria-hidden="true" className="h-0.5 w-8 bg-zy-signal" />
            {heroCopy.eyebrow}
          </p>
          <h1 className="zy-rise-1 font-zy-display text-5xl sm:text-6xl lg:text-7xl text-zy-chalk max-w-3xl">
            {heroCopy.headline}
          </h1>
          <p className="zy-rise-2 mt-7 max-w-xl text-lg sm:text-xl leading-relaxed text-zy-chalk-80">{heroCopy.subline}</p>

          <div className="zy-rise-3 mt-9 flex flex-col sm:flex-row gap-3">
            <a
              href="#get-a-quote"
              className="zy-focus inline-flex items-center justify-center px-7 py-4 min-h-[54px] rounded-md font-semibold bg-zy-signal text-zy-ink hover:bg-zy-signal-deep transition-colors"
            >
              {heroCopy.primaryCta}
            </a>
            <a
              href={zyonContact.phoneHref}
              className="zy-focus inline-flex items-center justify-center px-7 py-4 min-h-[54px] rounded-md font-semibold border-2 border-zy-chalk text-zy-chalk hover:border-zy-signal hover:text-zy-signal transition-colors"
            >
              {heroCopy.callCtaPrefix} {zyonContact.phoneDisplay}
            </a>
          </div>
          <p className="zy-rise-4 mt-5 text-sm text-zy-fog">
            {heroCopy.textPrompt}{' '}
            <a href={zyonContact.smsHref} className="zy-focus inline-block py-3 -my-3 font-semibold text-zy-chalk underline decoration-zy-signal decoration-2 underline-offset-4 hover:text-zy-signal">
              {heroCopy.textCta}
            </a>
          </p>
        </div>

        {/* The spec sheet a facilities manager would otherwise have to call to get,
            set like a business card left on the desk: a slight tilt, a brick top edge */}
        <div className="zy-rise-3 bg-zy-panel border border-zy-steel border-t-4 border-t-zy-signal rounded-md lg:-rotate-1">
          <p className="px-6 sm:px-7 pt-5 pb-3 border-b border-zy-steel font-zy-display font-bold text-2xl text-zy-chalk">
            {heroCopy.glanceTitle}
          </p>
          <dl className="divide-y divide-zy-steel">
            {heroCopy.glance.map((row) => (
              <div key={row.label} className="px-6 sm:px-7 py-3.5 grid grid-cols-[6.5rem_1fr] gap-4 text-sm">
                <dt className="text-zy-fog">{row.label}</dt>
                <dd className="text-zy-chalk font-medium">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="zy-tape" aria-hidden="true" />
    </section>
  )
}
