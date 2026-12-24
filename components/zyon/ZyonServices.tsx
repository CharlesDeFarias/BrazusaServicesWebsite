import type { JSX } from 'react'
import { servicesCopy } from '@/lib/copy/zyon-pro/content'

export default function ZyonServices(): JSX.Element {
  return (
    <section className="bg-zy-ink zy-blueprint">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <p className="text-xs uppercase tracking-[0.22em] text-zy-signal font-semibold">{servicesCopy.eyebrow}</p>
        <h2 className="mt-4 max-w-3xl font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-chalk">
          {servicesCopy.headline}
        </h2>

        <ol className="mt-14 grid sm:grid-cols-2 gap-px bg-zy-steel border border-zy-steel">
          {servicesCopy.main.map((service, index) => (
            <li key={service.name} className="bg-zy-panel p-7 sm:p-9">
              <span className="font-zy-display font-semibold text-sm tracking-[0.2em] text-zy-signal">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 font-zy-display font-extrabold uppercase text-3xl text-zy-chalk">{service.name}</h3>
              <p className="mt-3 leading-relaxed text-zy-fog">{service.description}</p>
            </li>
          ))}
        </ol>

        {/* Turnovers stay on the page but out of the main grid (Charles, 12/23: keep, not the focus) */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 border-l-2 border-zy-signal pl-5">
          <p className="font-semibold text-zy-chalk">{servicesCopy.secondary.name}</p>
          <p className="text-zy-fog">{servicesCopy.secondary.description}</p>
        </div>
      </div>
    </section>
  )
}
