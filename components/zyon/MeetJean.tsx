import type { JSX } from 'react'
import { meetJeanCopy, zyonContact } from '@/lib/copy/zyon-pro/content'

// No photo of Jean yet (Charles, 12/23). The monogram block holds the spot a
// portrait would take, so a photo can drop in later without a layout change.
export default function MeetJean(): JSX.Element {
  return (
    <section className="zy-chalk-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
        <div>
          <div className="relative aspect-[16/10] lg:aspect-[4/5] max-w-sm bg-zy-ink overflow-hidden zy-blueprint">
            <span
              className="absolute inset-0 flex items-center justify-center font-zy-display font-extrabold text-[5.5rem] lg:text-[9rem] leading-none text-zy-chalk pb-16 lg:pb-0"
              aria-hidden="true"
            >
              JF
            </span>
            <div className="absolute left-0 right-0 bottom-0 p-5 bg-zy-panel border-t border-zy-steel">
              <p className="font-zy-display font-extrabold uppercase text-2xl text-zy-chalk">{zyonContact.ownerName}</p>
              <p className="text-sm text-zy-fog">Owner, {zyonContact.legalName}</p>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-zy-signal-text font-semibold">{meetJeanCopy.eyebrow}</p>
          <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-ink">
            {meetJeanCopy.headline}
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-zy-slate max-w-2xl">
            {meetJeanCopy.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-12 grid grid-cols-3 border-t border-zy-ink-10">
            {meetJeanCopy.stats.map((stat) => (
              <div key={stat.label} className="pt-6 pr-4 flex flex-col">
                {/* dt must come first in the markup; order-* puts the figure on top visually */}
                <dt className="order-2 mt-2 text-sm leading-snug text-zy-slate">{stat.label}</dt>
                <dd className="order-1 font-zy-display font-extrabold text-4xl sm:text-5xl text-zy-ink">{stat.figure}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
