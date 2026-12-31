import type { JSX } from 'react'
import Image from 'next/image'
import { aboutCopy, zyonPageSwitches } from '@/lib/copy/zyon-pro/content'
import { zyonPhotos } from '@/lib/copy/zyon-pro/photos'
import ZyonBuildingIllustration from './ZyonBuildingIllustration'

// Company first (Charles, 12/27): the owner is named once, in the body, as the
// person who quotes and stays in touch. While zyonPageSwitches allows it, Brazusa
// sits here as extra capacity, with no Brazusa Cleaning clients or addresses named.
export default function ZyonAbout(): JSX.Element {
  const crewPhoto = zyonPhotos.crew

  return (
    <section id="about" className="relative bg-zy-panel zy-paper scroll-mt-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20 items-center">
        <div className="relative aspect-[4/3] lg:aspect-[4/5] border border-zy-steel overflow-hidden">
          {crewPhoto ? (
            <Image src={crewPhoto.src} alt={crewPhoto.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          ) : (
            <ZyonBuildingIllustration />
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-zy-signal font-semibold">{aboutCopy.eyebrow}</p>
          <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-chalk">
            {aboutCopy.headline}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-zy-chalk-80 max-w-xl">{aboutCopy.body}</p>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-zy-steel pt-8">
            {aboutCopy.stats.map((stat) => (
              <div key={stat.figure} className="flex flex-col">
                <dt className="order-2 mt-2 text-sm leading-snug text-zy-fog">{stat.label}</dt>
                <dd className="order-1 font-zy-display font-extrabold text-4xl sm:text-5xl leading-none text-zy-chalk">{stat.figure}</dd>
              </div>
            ))}
          </dl>

          {zyonPageSwitches.showBrazusaCapacityOffer && (
            <div className="mt-10 bg-zy-ink border border-zy-steel p-6 sm:p-7">
              <h3 className="font-zy-display font-extrabold uppercase text-2xl text-zy-chalk">{aboutCopy.backingTitle}</h3>
              <p className="mt-3 leading-relaxed text-zy-fog">{aboutCopy.backingBody}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {aboutCopy.trades.map((trade) => (
                  <li key={trade} className="px-3 py-1.5 text-sm border border-zy-steel text-zy-chalk">
                    {trade}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
