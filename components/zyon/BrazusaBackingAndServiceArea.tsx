import type { JSX } from 'react'
import { brazusaBackingCopy, serviceAreaCopy } from '@/lib/copy/zyon-pro/content'

// Brazusa stays behind Jean, not beside him: one section, no Brazusa logo,
// and no Brazusa Cleaning clients or addresses named anywhere on this page.
export default function BrazusaBackingAndServiceArea(): JSX.Element {
  return (
    <section className="relative overflow-hidden bg-zy-panel zy-blueprint">
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-2 gap-16">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-zy-signal font-semibold">{brazusaBackingCopy.eyebrow}</p>
          <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-5xl text-zy-chalk">
            {brazusaBackingCopy.headline}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-zy-chalk-60 max-w-xl">{brazusaBackingCopy.body}</p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {brazusaBackingCopy.trades.map((trade) => (
              <li key={trade} className="px-3 py-1.5 text-sm border border-zy-steel text-zy-chalk">
                {trade}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:border-l lg:border-zy-steel lg:pl-16">
          <p className="text-xs uppercase tracking-[0.22em] text-zy-signal font-semibold">{serviceAreaCopy.eyebrow}</p>
          <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-5xl text-zy-chalk">
            {serviceAreaCopy.headline}
          </h2>
          <ul className="mt-8 space-y-3">
            {serviceAreaCopy.towns.map((town) => (
              <li key={town} className="flex items-center gap-3 font-zy-display font-semibold uppercase text-2xl text-zy-chalk">
                <span className="inline-block w-6 h-px bg-zy-signal" aria-hidden="true" />
                {town}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-zy-fog">{serviceAreaCopy.note}</p>
        </div>
      </div>
    </section>
  )
}
