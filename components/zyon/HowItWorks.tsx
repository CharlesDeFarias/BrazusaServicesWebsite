import type { JSX } from 'react'
import { howItWorksCopy } from '@/lib/copy/zyon-pro/content'

export default function HowItWorks(): JSX.Element {
  return (
    <section id="how-it-works" className="relative overflow-hidden bg-zy-ink scroll-mt-28">
      <div className="zy-lamp" style={{ width: 560, height: 560, top: -280, left: '40%' }} aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <p className="text-xs uppercase tracking-[0.22em] text-zy-signal font-semibold">{howItWorksCopy.eyebrow}</p>
        <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-chalk">
          {howItWorksCopy.headline}
        </h2>

        <ol className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {howItWorksCopy.steps.map((step, index) => (
            <li key={step.title} className="relative pt-10 border-t border-zy-steel">
              <span className="absolute -top-6 left-0 w-12 h-12 flex items-center justify-center bg-zy-signal text-zy-ink font-zy-display font-extrabold text-2xl">
                {index + 1}
              </span>
              <h3 className="font-zy-display font-extrabold uppercase text-2xl leading-none text-zy-chalk">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-zy-fog">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
