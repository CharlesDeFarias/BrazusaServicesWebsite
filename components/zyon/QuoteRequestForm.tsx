'use client'

import { type FormEvent, type JSX, useState } from 'react'
import type { ContactMethod } from '@/lib/validators/quote'
import { quoteRequestFormCopy, zyonContact } from '@/lib/copy/zyon-pro/content'
import { buildZyonLeadPayload, labelZyonPlaceType, type ZyonPlaceType } from './helpers/build-zyon-lead-payload'

const placeTypeOptions: ZyonPlaceType[] = ['office', 'facility', 'event', 'moveout', 'str', 'other']
const contactMethodOptions: { value: ContactMethod; label: string }[] = [
  { value: 'phone', label: 'Call' },
  { value: 'sms', label: 'Text' },
  { value: 'email', label: 'Email' },
]

const labelClass = 'block text-xs font-semibold uppercase tracking-[0.18em] text-zy-fog mb-2'
const fieldClass =
  'zy-focus w-full bg-zy-ink border border-zy-steel px-4 py-3 text-zy-chalk placeholder:text-zy-fog focus:border-zy-signal outline-none transition-colors'

export default function QuoteRequestForm(): JSX.Element {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [contactMethod, setContactMethod] = useState<ContactMethod>('phone')
  const [placeType, setPlaceType] = useState<ZyonPlaceType>('office')
  const [town, setTown] = useState('')
  const [schedule, setSchedule] = useState('')
  const [notes, setNotes] = useState('')
  const [website, setWebsite] = useState('') // honeypot: humans never see or fill this
  const [isSending, setIsSending] = useState(false)
  const [wasSent, setWasSent] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  async function submitQuoteRequest(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault()
    if (!name.trim() || !contact.trim()) {
      setErrorMessage('Please add your name and a phone number or email.')
      return
    }
    setErrorMessage('')
    setIsSending(true)
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          buildZyonLeadPayload({ name, contact, contactMethod, placeType, town, schedule, notes, website }),
        ),
      })
      if (!response.ok) throw new Error(`Quote route answered ${response.status}`)
      setWasSent(true)
    } catch {
      setErrorMessage(quoteRequestFormCopy.errorMessage)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="get-a-quote" className="relative overflow-hidden bg-zy-ink scroll-mt-28">
      <div className="zy-lamp" style={{ width: 640, height: 640, bottom: -320, left: -240 }} aria-hidden="true" />
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-20">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-zy-signal font-semibold">{quoteRequestFormCopy.eyebrow}</p>
          <h2 className="mt-4 font-zy-display font-extrabold uppercase leading-[0.95] text-4xl sm:text-6xl text-zy-chalk">
            {quoteRequestFormCopy.headline}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-zy-chalk-60">{quoteRequestFormCopy.intro}</p>
          <div className="mt-10 pt-8 border-t border-zy-steel">
            <p className="text-sm text-zy-fog">{quoteRequestFormCopy.prefer}</p>
            <a
              href={zyonContact.phoneHref}
              className="zy-focus mt-2 inline-block font-zy-display font-extrabold text-4xl text-zy-signal hover:text-zy-chalk transition-colors"
            >
              {zyonContact.phoneDisplay}
            </a>
          </div>
        </div>

        {wasSent ? (
          <div className="bg-zy-panel border border-zy-signal p-8 sm:p-10 self-start" role="status">
            <p className="font-zy-display font-extrabold uppercase text-3xl text-zy-chalk">{quoteRequestFormCopy.successTitle}</p>
            <p className="mt-4 leading-relaxed text-zy-chalk-60">{quoteRequestFormCopy.successBody}</p>
          </div>
        ) : (
          <form onSubmit={submitQuoteRequest} noValidate className="bg-zy-panel border border-zy-steel p-6 sm:p-9 space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="zy-name" className={labelClass}>Your name</label>
                <input id="zy-name" className={fieldClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="zy-contact" className={labelClass}>Phone or email</label>
                <input id="zy-contact" className={fieldClass} value={contact} onChange={(e) => setContact(e.target.value)} autoComplete="tel" required />
              </div>
            </div>

            <fieldset>
              <legend className={labelClass}>Best way to reach you</legend>
              <div className="grid grid-cols-3 gap-2">
                {contactMethodOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setContactMethod(option.value)}
                    aria-pressed={contactMethod === option.value}
                    className={`zy-focus py-3 text-sm font-semibold border transition-colors ${
                      contactMethod === option.value
                        ? 'bg-zy-signal border-zy-signal text-zy-ink'
                        : 'border-zy-steel text-zy-chalk hover:border-zy-signal'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="zy-place" className={labelClass}>What needs cleaning</label>
                <select id="zy-place" className={fieldClass} value={placeType} onChange={(e) => setPlaceType(e.target.value as ZyonPlaceType)}>
                  {placeTypeOptions.map((option) => (
                    <option key={option} value={option}>{labelZyonPlaceType(option)}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="zy-town" className={labelClass}>Town</label>
                <input id="zy-town" className={fieldClass} value={town} onChange={(e) => setTown(e.target.value)} placeholder="e.g. Norwood" />
              </div>
            </div>

            <div>
              <label htmlFor="zy-schedule" className={labelClass}>When do you need it</label>
              <input id="zy-schedule" className={fieldClass} value={schedule} onChange={(e) => setSchedule(e.target.value)} placeholder="e.g. nights, 3 times a week" />
            </div>

            <div>
              <label htmlFor="zy-notes" className={labelClass}>Anything else</label>
              <textarea id="zy-notes" rows={3} className={fieldClass} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Size of the space, floors, current vendor..." />
            </div>

            {/* Honeypot, hidden from people and screen readers */}
            <div className="absolute -left-[9999px]" aria-hidden="true">
              <label htmlFor="zy-website">Website</label>
              <input id="zy-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </div>

            {errorMessage && (
              <p className="text-sm px-4 py-3 border border-error-border bg-error-bg text-error" role="alert">{errorMessage}</p>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="zy-focus w-full py-4 min-h-[54px] font-semibold bg-zy-signal text-zy-ink hover:bg-zy-signal-deep disabled:opacity-60 transition-colors cursor-pointer"
            >
              {isSending ? 'Sending...' : quoteRequestFormCopy.submitLabel}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
