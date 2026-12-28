'use client'

import { useEffect, useRef, useState, type Dispatch, type FormEvent, type JSX, type SetStateAction } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import { messageLink } from '@/lib/copy/brazusa-hub/helpers/message-link'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { NOTE_MAX, type HubChannel } from '@/lib/validators/hub-lead'
import { fieldErrors, whatsappMessage, type FieldErrors, type LeadFields } from './helpers/lead-message'
import { sendLead } from './helpers/send-lead'

type Props = {
  copy: Pick<HubCopy, 'drawer' | 'greeting' | 'lang'>
  fields: LeadFields
  setFields: Dispatch<SetStateAction<LeadFields>>
  button: string
}

const channels: HubChannel[] = ['whatsapp', 'email']

export default function HubLeadForm({ copy, fields, setFields, button }: Props): JSX.Element {
  const { drawer } = copy
  const form = useRef<HTMLFormElement>(null)
  const result = useRef<HTMLDivElement>(null)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [state, setState] = useState<'typing' | 'sending' | 'sent' | 'failed'>('typing')
  const [link, setLink] = useState('')
  const set = (part: Partial<LeadFields>): void => setFields((now) => ({ ...now, ...part }))

  useEffect(() => { if (state === 'sent' || state === 'failed') result.current?.focus() }, [state])

  async function submit(event: FormEvent): Promise<void> {
    event.preventDefault()
    if (state === 'sending') return
    const found = fieldErrors(fields)
    setErrors(found)
    if (found.name || found.contact) {
      form.current?.querySelector<HTMLInputElement>(found.name ? '#lead-name' : '#lead-contact')?.focus()
      return
    }
    const whatsapp = messageLink(hubContact, whatsappMessage(fields, copy))
    setLink(whatsapp)
    setState('sending')
    const sent = sendLead(fields, button, copy.lang)
    // Opened right away, inside the tap: phones block a window that opens after waiting.
    if (fields.channel === 'whatsapp' && !window.open(whatsapp, '_blank')) location.assign(whatsapp)
    const arrived = await sent
    if (arrived) set({ topic: '', note: '' })
    setState(arrived ? 'sent' : 'failed')
  }

  if (state === 'sent' || state === 'failed') {
    const words = drawer.after[state][fields.channel]
    return (
      <div ref={result} tabIndex={-1} className="bh-after">
        <h3>{words.title}</h3>
        <p>{words.body}</p>
        {(fields.channel === 'whatsapp' || state === 'failed') && <a href={link} target="_blank" rel="noopener noreferrer" className="bh-btn bh-btn-yellow">{drawer.after.whatsapp}</a>}
        {state === 'failed' && <button type="button" className="bh-btn" onClick={() => setState('typing')}>{drawer.after.retry}</button>}
        {state === 'sent' && <button type="button" className="bh-btn" onClick={() => setState('typing')}>{drawer.after.another}</button>}
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={submit} noValidate>
      <fieldset>
        <legend>{drawer.topicLabel}</legend>
        <div className="bh-chips">
          {drawer.topics.map((topic) => (
            <label key={topic.key}>
              <input type="radio" name="topic" value={topic.key} checked={fields.topic === topic.key} onChange={() => set({ topic: topic.key })} />
              <span>{topic.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="bh-pair">
        <div>
          <label htmlFor="lead-name">{drawer.name}</label>
          <input id="lead-name" name="name" autoComplete="name" required maxLength={120} value={fields.name} onChange={(e) => set({ name: e.target.value })} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name && 'lead-name-error'} />
          {errors.name && <p id="lead-name-error" className="bh-error">{drawer.errors.name}</p>}
        </div>
        <div>
          <label htmlFor="lead-contact">{drawer.contact}</label>
          <input id="lead-contact" name="contact" autoComplete={fields.channel === 'email' ? 'email' : 'tel'} required maxLength={200} value={fields.contact} onChange={(e) => set({ contact: e.target.value })} aria-invalid={Boolean(errors.contact)} aria-describedby={errors.contact && 'lead-contact-error'} />
          {errors.contact && <p id="lead-contact-error" className="bh-error">{drawer.errors[errors.contact]}</p>}
        </div>
      </div>
      <label htmlFor="lead-note">{drawer.note}</label>
      <textarea id="lead-note" name="note" rows={3} maxLength={NOTE_MAX} value={fields.note} onChange={(e) => set({ note: e.target.value })} />
      {/* Bots fill this in. People never see it. */}
      <div className="bh-trap" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={(e) => set({ website: e.target.value })} /></div>
      <fieldset>
        <legend>{drawer.channelLabel}</legend>
        <div className="bh-either">
          {channels.map((channel) => (
            <label key={channel}>
              <input type="radio" name="channel" value={channel} checked={fields.channel === channel} onChange={() => { set({ channel }); setErrors({}) }} />
              <span>{drawer.channels[channel]}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="bh-btn bh-btn-yellow bh-send" disabled={state === 'sending'}>{state === 'sending' ? drawer.sending : drawer.send[fields.channel]}</button>
      <p className="bh-fine">{drawer.fine[fields.channel]}</p>
      <p className="bh-fine bh-or-call">{drawer.rather} <a href={`tel:${hubContact.phone}`}>{drawer.call} {hubContact.phoneDisplay}</a></p>
    </form>
  )
}
