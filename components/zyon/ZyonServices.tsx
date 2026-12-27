import type { JSX } from 'react'
import Image from 'next/image'
import { servicesCopy } from '@/lib/copy/zyon-pro/content'
import { zyonPhotos } from '@/lib/copy/zyon-pro/photos'
import ZyonServiceIcon from './ZyonServiceIcon'

export default function ZyonServices(): JSX.Element {
  return (
    <section id="services" className="bg-zy-ink zy-blueprint scroll-mt-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-6 lg:gap-16 items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-zy-signal font-semibold">{servicesCopy.eyebrow}</p>
            <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-chalk">
              {servicesCopy.headline}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-zy-chalk-60 max-w-md">{servicesCopy.intro}</p>
        </div>

        <ul className="mt-14 grid md:grid-cols-2 gap-5">
          {servicesCopy.main.map((service) => (
            <li key={service.name} className="bg-zy-panel border border-zy-steel p-7 sm:p-9 flex flex-col">
              <div className="flex items-start gap-5">
                <span className="shrink-0 w-14 h-14 flex items-center justify-center bg-zy-signal-15 text-zy-signal">
                  <ZyonServiceIcon name={service.icon} />
                </span>
                <div>
                  <h3 className="font-zy-display font-extrabold uppercase text-3xl leading-none text-zy-chalk">{service.name}</h3>
                  <p className="mt-3 leading-relaxed text-zy-fog">{service.description}</p>
                </div>
              </div>

              <p className="mt-7 pt-6 border-t border-zy-steel text-xs uppercase tracking-[0.18em] font-semibold text-zy-fog">
                {servicesCopy.coversLabel}
              </p>
              <ul className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-zy-chalk">
                {service.covers.map((task) => (
                  <li key={task} className="flex items-start gap-2.5">
                    <svg viewBox="0 0 16 16" width="16" height="16" className="mt-0.5 shrink-0 text-zy-signal" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M3 8.5l3 3 7-7" />
                    </svg>
                    {task}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {/* Turnovers stay on the page but out of the main grid (Charles, 12/23: keep, not the focus) */}
        <p className="mt-6 border-l-2 border-zy-signal pl-5 text-zy-fog">
          <span className="font-semibold text-zy-chalk">{servicesCopy.secondary.name}</span> {servicesCopy.secondary.description}
        </p>

        {zyonPhotos.jobs.length > 0 && (
          <ul className="mt-14 grid sm:grid-cols-3 gap-5">
            {zyonPhotos.jobs.slice(0, 3).map((photo) => (
              <li key={photo.src} className="relative aspect-[4/3] border border-zy-steel overflow-hidden">
                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
