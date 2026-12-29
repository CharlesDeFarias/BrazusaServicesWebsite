'use client'

import type { JSX } from 'react'
import type { HubCopy } from '@/lib/copy/brazusa-hub/types'
import HubContactLink from './HubContactLink'
import { usePicks } from './HubPicks'

/** Follows people down the page once something is on their list. */
export default function HubPickBar({ copy, greeting }: { copy: HubCopy['picks']; greeting: string }): JSX.Element {
  const { picks, clear } = usePicks()
  return (
    <div className="bh-picked" role="status" data-on={picks.length > 0 || undefined}>
      {picks.length > 0 && (
        <>
          <HubContactLink greeting={greeting} button={copy.send} className="bh-btn bh-btn-yellow">{copy.send} ({picks.length})</HubContactLink>
          <button type="button" onClick={clear}>{copy.clear}</button>
        </>
      )}
    </div>
  )
}
