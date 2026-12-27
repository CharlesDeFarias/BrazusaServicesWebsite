import type { JSX } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubMessageLink from './HubMessageLink'

export default function HubContact({ copy }: { copy: HubCopy }): JSX.Element {
  const { contact, greeting } = copy
  return (
    <section className="bh-section bh-contact" aria-labelledby="contact-title">
      <h2 id="contact-title">{contact.title}</h2>
      <p>{contact.body}</p>
      <div className="bh-actions">
        <HubMessageLink message={greeting} className="bh-btn bh-btn-solid" emailChildren={contact.email}>
          {hubContact.whatsapp ? contact.whatsapp : contact.text}
        </HubMessageLink>
        <a href={`tel:${hubContact.phone}`} className="bh-btn bh-btn-line">{contact.call} {hubContact.phoneDisplay}</a>
        <a href={`mailto:${hubContact.email}`} className={`bh-btn bh-btn-line ${hubContact.whatsapp ? '' : 'bh-on-phone'}`}>{contact.email}</a>
      </div>
    </section>
  )
}
