import type { JSX } from 'react'
import { howItWorksCopy } from '@/lib/copy/zyon-pro/content'

export default function HowItWorks(): JSX.Element {
  return (
    <section className="zy-chalk-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <p className="text-xs uppercase tracking-[0.22em] text-zy-signal-text font-semibold">{howItWorksCopy.eyebrow}</p>
        <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-ink">
          {howItWorksCopy.headline}
        </h2>

        <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {howItWorksCopy.steps.map((step, index) => (
            <li key={step.title} className="relative pt-8 border-t-2 border-zy-ink">
              <span className="absolute -top-5 left-0 w-10 h-10 flex items-center justify-center bg-zy-signal text-zy-ink font-zy-display font-extrabold text-xl">
                {index + 1}
              </span>
              <h3 className="font-zy-display font-extrabold uppercase text-2xl text-zy-ink">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-zy-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
