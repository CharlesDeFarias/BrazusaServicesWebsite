import type { JSX } from 'react'
import { heroCopy, zyonContact } from '@/lib/copy/zyon-pro/content'
import ZyonWordmark from './ZyonWordmark'

export default function ZyonHero(): JSX.Element {
  return (
    <section id="zyon-hero" className="relative overflow-hidden zy-blueprint">
      <div className="zy-lamp" style={{ width: 720, height: 720, top: -260, right: -200 }} aria-hidden="true" />

      <header className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-6 flex items-center justify-between">
        <ZyonWordmark />
        <a
          href={zyonContact.phoneHref}
          className="zy-focus hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-zy-chalk hover:text-zy-signal transition-colors"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-zy-signal" aria-hidden="true" />
          {zyonContact.phoneDisplay}
        </a>
      </header>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-16 sm:pb-20 grid lg:grid-cols-[1.6fr_1fr] gap-12 lg:gap-14 items-end">
        <div>
          <p className="zy-rise text-xs sm:text-sm uppercase tracking-[0.22em] text-zy-fog mb-6">{heroCopy.eyebrow}</p>
          <h1 className="zy-rise-1 font-zy-display font-extrabold uppercase leading-[0.92] text-[3rem] sm:text-7xl lg:text-[4.75rem] text-zy-chalk max-w-4xl">
            {heroCopy.headline}
          </h1>
          <p className="zy-rise-2 mt-7 max-w-xl text-lg sm:text-xl leading-relaxed text-zy-chalk-60">{heroCopy.subline}</p>

          <div className="zy-rise-3 mt-9 flex flex-col sm:flex-row gap-3">
            <a
              href={zyonContact.phoneHref}
              className="zy-focus inline-flex items-center justify-center px-7 py-4 min-h-[54px] font-semibold bg-zy-signal text-zy-ink hover:bg-zy-signal-deep transition-colors"
            >
              {heroCopy.primaryCta}
            </a>
            <a
              href="#get-a-quote"
              className="zy-focus inline-flex items-center justify-center px-7 py-4 min-h-[54px] font-semibold border border-zy-chalk-10 text-zy-chalk hover:border-zy-signal transition-colors"
            >
              {heroCopy.secondaryCta}
            </a>
          </div>

          <ul className="zy-rise-4 mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-zy-fog">
            {heroCopy.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span className="inline-block w-3 h-px bg-zy-signal" aria-hidden="true" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <aside className="zy-rise-3 bg-zy-panel border border-zy-steel p-7 sm:p-8">
          <p className="text-xs uppercase tracking-[0.22em] text-zy-fog">{heroCopy.phoneCardLabel}</p>
          <a
            href={zyonContact.phoneHref}
            className="zy-focus block mt-3 font-zy-display font-extrabold whitespace-nowrap text-[2.6rem] sm:text-5xl tracking-tight text-zy-signal hover:text-zy-chalk transition-colors"
          >
            {zyonContact.phoneDisplay}
          </a>
          <p className="mt-4 text-sm leading-relaxed text-zy-chalk-60">{heroCopy.phoneCardNote}</p>
          <div className="mt-6 pt-6 border-t border-zy-steel grid grid-cols-2 gap-3 text-sm">
            <a href={zyonContact.smsHref} className="zy-focus py-3 text-center border border-zy-steel text-zy-chalk hover:border-zy-signal transition-colors">
              Text
            </a>
            <a href={zyonContact.emailHref} className="zy-focus py-3 text-center border border-zy-steel text-zy-chalk hover:border-zy-signal transition-colors">
              Email
            </a>
          </div>
          <p className="mt-5 text-sm text-zy-fog break-all">{zyonContact.email}</p>
        </aside>
      </div>
      <div className="zy-tape" aria-hidden="true" />
    </section>
  )
}
