import type { JSX } from 'react'
import { serviceAreaCopy } from '@/lib/copy/zyon-pro/content'

// One loud band in the page's single accent color, to break the run of dark
// sections. Towns only: never a street address (Jean's home is the registered office).
export default function ZyonServiceArea(): JSX.Element {
  return (
    <section aria-labelledby="zy-area-title" className="bg-zy-signal text-zy-ink">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-14 grid lg:grid-cols-[auto_1fr_auto] gap-6 lg:gap-12 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] font-semibold">{serviceAreaCopy.eyebrow}</p>
          <h2 id="zy-area-title" className="mt-2 font-zy-display font-extrabold uppercase leading-none text-4xl sm:text-5xl">
            {serviceAreaCopy.headline}
          </h2>
        </div>
        <p className="font-zy-display font-semibold uppercase text-xl sm:text-2xl leading-snug">
          {/* Each town stays on one line ("North Reading" must not split); lines break only between towns */}
          {serviceAreaCopy.towns.map((town, index) => (
            <span key={town}>
              {index > 0 && <span aria-hidden="true">{'\u00A0\u00B7 '}</span>}
              <span className="whitespace-nowrap">{town}</span>
            </span>
          ))}
          <span className="block mt-1 normal-case font-zy-body font-medium text-lg">{serviceAreaCopy.rest}</span>
        </p>
        <p className="font-medium lg:max-w-[14rem]">{serviceAreaCopy.note}</p>
      </div>
    </section>
  )
}
