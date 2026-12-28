import type { JSX, ReactNode } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import { emailLink, messageLink } from '@/lib/copy/brazusa-hub/helpers/message-link'

type Props = {
  message: string
  className: string
  children: ReactNode
  /** Label for the email version, when it should differ. */
  emailChildren?: ReactNode
}

// With a WhatsApp number every device gets the same link. Without one, a
// text-message link does nothing on most computers, so phones get the text link
// and computers get an email with the same words. hub.css shows one of the two; the hidden one is out of the tab order.
export default function HubMessageLink({ message, className, children, emailChildren }: Props): JSX.Element {
  const primary = messageLink(hubContact, message)
  if (hubContact.whatsapp) return <a href={primary} className={className}>{children}</a>
  return (
    <>
      <a href={primary} className={`${className} bh-on-phone`}>{children}</a>
      <a href={emailLink(hubContact, message)} className={`${className} bh-on-computer`}>{emailChildren ?? children}</a>
    </>
  )
}
