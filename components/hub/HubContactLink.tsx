'use client'

import type { JSX, MouseEvent, ReactNode } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import { messageLink } from '@/lib/copy/brazusa-hub/helpers/message-link'
import type { DrawerRequest } from './helpers/lead-message'
import { useOpenDrawer } from './HubDrawer'

type Props = DrawerRequest & { greeting: string; className: string; children: ReactNode }

/** Opens the contact drawer. Before the page's script has loaded it is a plain WhatsApp link, so it always does something. */
export default function HubContactLink({ greeting, className, children, ...request }: Props): JSX.Element {
  const open = useOpenDrawer()
  function onClick(event: MouseEvent<HTMLAnchorElement>): void {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    // Safari does not focus a link that is tapped. Closing the drawer brings people back to whatever had focus.
    event.currentTarget.focus({ preventScroll: true })
    open(request)
  }
  const message = request.note ? `${greeting} ${request.note}` : greeting
  return <a href={messageLink(hubContact, message)} aria-haspopup="dialog" className={className} onClick={onClick}>{children}</a>
}
