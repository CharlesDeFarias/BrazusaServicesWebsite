'use client'

import { createContext, useCallback, useContext, useEffect, useRef, useState, type JSX, type ReactNode } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import { emptyLead, withRequest, type DrawerRequest, type LeadFields } from './helpers/lead-message'
import { rememberArrival } from './helpers/send-lead'
import { CloseIcon } from './HubIcons'
import HubLeadForm from './HubLeadForm'
import { usePicks } from './HubPicks'

const OpenDrawer = createContext<(request: DrawerRequest) => void>(() => {})

/** Opens the contact drawer from anywhere inside HubDrawer. */
export const useOpenDrawer = (): ((request: DrawerRequest) => void) => useContext(OpenDrawer)

type Props = { copy: Pick<HubCopy, 'drawer' | 'greeting' | 'lang' | 'picks'>; children: ReactNode }

/** Wraps the page and holds the one contact drawer. Every button brings along what is on their list. What people type stays there if they close it. */
export default function HubDrawer({ copy, children }: Props): JSX.Element {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const filled = useRef('')
  const [fields, setFields] = useState<LeadFields>(emptyLead)
  const [button, setButton] = useState('')
  const [visit, setVisit] = useState(0)
  const { picks } = usePicks()

  useEffect(() => { rememberArrival() }, [])

  const open = useCallback((request: DrawerRequest) => {
    const before = filled.current
    const topics = [...(request.topics ?? []), ...picks.map((pick) => pick.topic).filter((topic) => topic !== 'other')]
    setFields((now) => withRequest(now, { ...request, topics }, before))
    filled.current = request.note ?? ''
    setButton(request.button)
    setVisit((n) => n + 1)
    if (!dialog.current?.open) dialog.current?.showModal()
    // The title, not the first field: a phone keyboard would cover half the drawer.
    title.current?.focus()
  }, [picks])

  return (
    <OpenDrawer.Provider value={open}>
      {children}
      <dialog ref={dialog} className="bh-drawer" aria-labelledby="drawer-title" onClick={(e) => { if (e.target === dialog.current) dialog.current.close() }}>
        <div className="bh-drawer-in">
          <div className="bh-drawer-top">
            <h2 id="drawer-title" ref={title} tabIndex={-1}>{copy.drawer.title}</h2>
            <button type="button" className="bh-close" aria-label={copy.drawer.close} onClick={() => dialog.current?.close()}><CloseIcon /></button>
          </div>
          {/* A new key each time it opens: a "sent" screen from last time does not come back. */}
          <HubLeadForm key={visit} copy={copy} fields={fields} setFields={setFields} button={button} onLeave={() => dialog.current?.close()} />
        </div>
      </dialog>
    </OpenDrawer.Provider>
  )
}
