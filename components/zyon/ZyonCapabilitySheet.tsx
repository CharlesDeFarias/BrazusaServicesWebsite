import type { JSX } from 'react'
import { capabilitySheetCopy as sheet } from '@/lib/copy/zyon-pro/capabilities'
import { zyonPageSwitches } from '@/lib/copy/zyon-pro/content'

// A Letter-size sheet: on screen it sits on the paper texture like a page on a desk,
// in print it is the whole page (zyon.css .zy-sheet print rules). Two columns
// because vendor managers scan for the data block, not read top to bottom.
export default function ZyonCapabilitySheet(): JSX.Element {
  return (
    <main className="zy-paper min-h-screen py-10 sm:py-16 px-4 print:p-0 print:min-h-0">
      <p className="zy-screen-only max-w-[8.5in] mx-auto mb-4 text-sm text-zy-chalk-80">{sheet.printHint}</p>

      <article className="zy-sheet max-w-[8.5in] mx-auto bg-zy-panel text-zy-chalk border border-zy-steel">
        <header className="bg-zy-chalk text-zy-ink px-8 pt-6 pb-5">
          <p className="text-xs uppercase tracking-[0.24em] font-semibold text-zy-signal-text">{sheet.documentTitle}</p>
          <h1 className="mt-2 font-zy-display font-extrabold uppercase leading-none text-4xl sm:text-5xl">{sheet.legalName}</h1>
          <p className="mt-2 text-sm text-zy-slate">{sheet.tagline}</p>
        </header>
        <div className="zy-tape" aria-hidden="true" />

        <div className="grid sm:grid-cols-[1fr_15rem] print:grid-cols-[1fr_15rem] gap-8 px-8 py-7">
          <div>
            <h2 className="font-zy-display font-extrabold uppercase text-xl">{sheet.overviewTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed">{sheet.overview}</p>

            <h2 className="mt-6 font-zy-display font-extrabold uppercase text-xl">{sheet.servicesTitle}</h2>
            <ul className="mt-2 border-t-2 border-zy-chalk">
              {sheet.services.map((service) => (
                <li key={service.name} className="py-2 border-b border-zy-steel text-sm">
                  <span className="font-semibold">{service.name}.</span>{' '}
                  <span className="text-zy-fog">{service.detail}</span>
                </li>
              ))}
            </ul>

            <h2 className="mt-6 font-zy-display font-extrabold uppercase text-xl">{sheet.complianceTitle}</h2>
            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {sheet.compliance.map((line) => (
                <li key={line} className="flex gap-2">
                  <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-zy-signal" />
                  {line}
                </li>
              ))}
            </ul>

            <h2 className="mt-6 font-zy-display font-extrabold uppercase text-xl">{sheet.termsTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed">{sheet.terms}</p>

            {zyonPageSwitches.showBrazusaCapacityOffer && (
              <>
                <h2 className="mt-6 font-zy-display font-extrabold uppercase text-xl">{sheet.capacityTitle}</h2>
                <p className="mt-2 text-sm leading-relaxed">{sheet.capacity}</p>
              </>
            )}
          </div>

          <aside className="sm:border-l print:border-l border-zy-steel sm:pl-6 print:pl-6">
            <h2 className="font-zy-display font-extrabold uppercase text-xl">{sheet.companyTitle}</h2>
            <dl className="mt-2 border-t-2 border-zy-chalk text-sm">
              {sheet.company.map((row) => (
                <div key={row.label} className="py-2 border-b border-zy-steel">
                  <dt className="text-[0.72rem] uppercase tracking-[0.18em] font-semibold text-zy-signal">{row.label}</dt>
                  <dd className="mt-0.5">{row.value}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-6 font-zy-display font-extrabold uppercase text-xl">{sheet.contactTitle}</h2>
            <address className="not-italic mt-2 border-t-2 border-zy-chalk pt-2 text-sm leading-relaxed">
              <p className="font-semibold">
                {sheet.contact.name}, {sheet.contact.role}
              </p>
              <p>
                <a className="zy-focus underline decoration-zy-signal underline-offset-4" href={sheet.contact.phoneHref}>
                  {sheet.contact.phone}
                </a>
              </p>
              <p>
                <a className="zy-focus underline decoration-zy-signal underline-offset-4 break-words" href={sheet.contact.emailHref}>
                  {sheet.contact.email}
                </a>
              </p>
              <p>
                <a className="zy-focus underline decoration-zy-signal underline-offset-4" href={sheet.contact.webHref}>
                  {sheet.contact.web}
                </a>
              </p>
            </address>
          </aside>
        </div>
      </article>
    </main>
  )
}
