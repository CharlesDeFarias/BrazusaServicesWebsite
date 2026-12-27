import type { JSX } from 'react'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'

export default function HubFooter({ copy }: { copy: HubCopy }): JSX.Element {
  return (
    <footer className="bh-footer">
      <span>{copy.footer}</span>
      <a href={`mailto:${hubContact.email}`}>{hubContact.email}</a>
    </footer>
  )
}
