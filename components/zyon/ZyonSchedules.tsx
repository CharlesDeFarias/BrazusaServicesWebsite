import type { JSX } from 'react'
import { schedulesCopy } from '@/lib/copy/zyon-pro/content'
import ZyonWeekStrip from './ZyonWeekStrip'

export default function ZyonSchedules(): JSX.Element {
  return (
    <section id="schedules" className="zy-chalk-surface scroll-mt-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <p className="text-xs uppercase tracking-[0.22em] text-zy-signal-text font-semibold">{schedulesCopy.eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-ink">
          {schedulesCopy.headline}
        </h2>

        <ul className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {schedulesCopy.options.map((option) => (
            <li key={option.name} className="bg-zy-chalk border border-zy-ink-10 p-6">
              <ZyonWeekStrip week={option.week} oneTimeMark={schedulesCopy.oneTimeMark} />
              <h3 className="mt-6 font-zy-display font-extrabold uppercase text-2xl leading-none text-zy-ink">{option.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zy-slate">{option.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid lg:grid-cols-[14rem_1fr] gap-6 lg:gap-16">
          <h3 className="font-zy-display font-extrabold uppercase text-3xl text-zy-ink">{schedulesCopy.detailsTitle}</h3>
          <dl className="border-t-2 border-zy-ink">
            {schedulesCopy.details.map((detail) => (
              <div key={detail.label} className="grid sm:grid-cols-[9rem_1fr] gap-1 sm:gap-6 py-4 border-b border-zy-ink-10">
                <dt className="text-xs uppercase tracking-[0.18em] font-semibold text-zy-signal-text pt-1">{detail.label}</dt>
                <dd className="leading-relaxed text-zy-ink">{detail.body}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 grid lg:grid-cols-[14rem_1fr] gap-4 lg:gap-16">
          <h3 className="font-zy-display font-extrabold uppercase text-2xl text-zy-ink">{schedulesCopy.priceFactorsTitle}</h3>
          <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {schedulesCopy.priceFactors.map((factor) => (
              <li key={factor} className="flex gap-3 leading-relaxed text-zy-ink">
                <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 bg-zy-signal-text" />
                {factor}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
