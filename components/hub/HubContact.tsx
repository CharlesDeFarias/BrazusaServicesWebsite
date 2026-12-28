import type { JSX } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubContactLink from './HubContactLink'

export default function HubContact({ copy }: { copy: HubCopy }): JSX.Element {
  const { contact, greeting } = copy
  return (
    <section className="bh-section bh-contact" aria-labelledby="contact-title">
      <h2 id="contact-title">{contact.title}</h2>
      <p>{contact.body}</p>
      <div className="bh-actions">
        <HubContactLink greeting={greeting} button={`${contact.whatsapp} (bottom of the page)`} channel="whatsapp" className="bh-btn bh-btn-solid">{contact.whatsapp}</HubContactLink>
        <HubContactLink greeting={greeting} button={`${contact.email} (bottom of the page)`} channel="email" className="bh-btn bh-btn-line">{contact.email}</HubContactLink>
        <a href={`tel:${hubContact.phone}`} className="bh-btn bh-btn-line">{contact.call} {hubContact.phoneDisplay}</a>
      </div>
    </section>
  )
}
