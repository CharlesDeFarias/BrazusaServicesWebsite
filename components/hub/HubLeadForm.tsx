'use client'

import { useEffect, useRef, useState, type Dispatch, type FormEvent, type JSX, type SetStateAction } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import { messageLink } from '@/lib/copy/brazusa-hub/helpers/message-link'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { HUB_MAIN_TOPICS, HUB_MORE_TOPICS, NOTE_MAX, type HubChannel, type HubTopic } from '@/lib/validators/hub-lead'
import { contactError, toggleTopic, whatsappMessage, type LeadFields } from './helpers/lead-message'
import { noteWithPicks } from './helpers/picks'
import { sendLead } from './helpers/send-lead'
import { CloseIcon } from './HubIcons'
import { usePicks } from './HubPicks'

type Props = {
  copy: Pick<HubCopy, 'drawer' | 'greeting' | 'lang' | 'picks'>
  fields: LeadFields
  setFields: Dispatch<SetStateAction<LeadFields>>
  button: string
  /** Closes the drawer, for the link back to the long list. */
  onLeave: () => void
}

export default function HubLeadForm({ copy, fields, setFields, button, onLeave }: Props): JSX.Element {
  const { drawer } = copy
  const { picks, toggle, clear } = usePicks()
  const contact = useRef<HTMLInputElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<ReturnType<typeof contactError>>(null)
  const [state, setState] = useState<'typing' | 'sending' | 'sent' | 'failed'>('typing')
  const [channel, setChannel] = useState<HubChannel>('direct')
  const [link, setLink] = useState('')
  const set = (part: Partial<LeadFields>): void => setFields((now) => ({ ...now, ...part }))
  const more = fields.topics.some((topic) => topic === 'other' || (HUB_MORE_TOPICS as readonly HubTopic[]).includes(topic))
  const pills: HubTopic[] = [...HUB_MAIN_TOPICS, 'other', ...(more ? HUB_MORE_TOPICS : [])]

  useEffect(() => { if (state === 'sent' || state === 'failed') result.current?.focus() }, [state])

  async function send(by: HubChannel): Promise<void> {
    if (state === 'sending') return
    const wrong = contactError(fields.contact)
    setError(wrong)
    if (wrong) {
      contact.current?.focus()
      return
    }
    const lead = { ...fields, note: noteWithPicks(copy.picks.note, picks, fields.note) }
    const whatsapp = messageLink(hubContact, whatsappMessage(lead, copy))
    setLink(whatsapp)
    setChannel(by)
    setState('sending')
    const sending = sendLead(lead, by, button, copy.lang)
    // Opened right away, inside the tap: phones block a window that opens after waiting.
    if (by === 'whatsapp' && !window.open(whatsapp, '_blank')) location.assign(whatsapp)
    const sent = await sending
    if (sent) {
      setFields((now) => (now === fields ? { ...now, topics: [], note: '' } : now))
      clear()
    }
    setState(sent ? 'sent' : 'failed')
  }

  if (state === 'sent' || state === 'failed') {
    const words = drawer.after[state][channel]
    return (
      <div ref={result} tabIndex={-1} className="bh-after">
        <h3>{words.title}</h3>
        <p>{words.body}</p>
        {(channel === 'whatsapp' || state === 'failed') && <a href={link} target="_blank" rel="noopener noreferrer" className="bh-btn bh-btn-yellow">{drawer.after.whatsapp}</a>}
        <button type="button" className="bh-btn" onClick={() => setState('typing')}>{state === 'failed' ? drawer.after.retry : drawer.after.another}</button>
      </div>
    )
  }

  return (
    <form onSubmit={(event: FormEvent) => { event.preventDefault(); void send('direct') }} noValidate>
      <label htmlFor="lead-contact">{drawer.contact}</label>
      <input ref={contact} id="lead-contact" name="contact" autoComplete="on" autoCapitalize="none" spellCheck={false} required maxLength={200} value={fields.contact} onChange={(e) => { set({ contact: e.target.value }); setError(null) }} aria-invalid={Boolean(error)} aria-describedby={error ? 'lead-contact-error' : undefined} />
      {error && <p id="lead-contact-error" className="bh-error">{drawer.errors[error]}</p>}
      <div className="bh-list">
        {picks.length > 0 && (
          <>
            <h3>{copy.picks.title}</h3>
            <ul>
              {picks.map((pick) => (
                <li key={pick.text}>
                  {pick.text}
                  <button type="button" aria-label={`${copy.picks.remove}: ${pick.text}`} onClick={() => toggle(pick)}><CloseIcon /></button>
                </li>
              ))}
            </ul>
          </>
        )}
        <a href="#ideas" onClick={onLeave}>{copy.picks.browse}</a>
      </div>
      <fieldset>
        <legend>{drawer.topicLabel} <small>{drawer.optional}</small></legend>
        <div className="bh-chips">
          {pills.map((topic) => (
            <label key={topic}>
              <input type="checkbox" name="topics" value={topic} checked={fields.topics.includes(topic)} onChange={() => set({ topics: toggleTopic(fields.topics, topic) })} />
              <span>{drawer.topics[topic]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="lead-note">{drawer.note} <small>{drawer.optional}</small></label>
      <textarea id="lead-note" name="note" rows={3} maxLength={NOTE_MAX} value={fields.note} onChange={(e) => set({ note: e.target.value })} />
      <label htmlFor="lead-name">{drawer.name} <small>{drawer.optional}</small></label>
      <input id="lead-name" name="name" autoComplete="name" maxLength={120} value={fields.name} onChange={(e) => set({ name: e.target.value })} />
      {/* Bots fill this in. People never see it. */}
      <div className="bh-trap" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={(e) => set({ website: e.target.value })} /></div>
      <div className="bh-sends">
        <button type="submit" className="bh-btn bh-btn-yellow" disabled={state === 'sending'}>{state === 'sending' ? drawer.sending : drawer.send.direct}</button>
        <button type="button" className="bh-btn bh-btn-solid" disabled={state === 'sending'} onClick={() => void send('whatsapp')}>{drawer.send.whatsapp}</button>
      </div>
      <p className="bh-or">{drawer.rather} <a href={`tel:${hubContact.phone}`}>{hubContact.phoneDisplay}</a> <a href={`mailto:${hubContact.email}`}>{hubContact.email}</a></p>
    </form>
  )
}
