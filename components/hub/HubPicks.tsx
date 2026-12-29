'use client'

import { createContext, useCallback, useContext, useMemo, useState, type JSX, type ReactNode } from 'react'
import { togglePick, type Pick } from './helpers/picks'

type Picks = { picks: Pick[]; has: (text: string) => boolean; toggle: (pick: Pick) => void; clear: () => void }

const PicksContext = createContext<Picks>({ picks: [], has: () => false, toggle: () => {}, clear: () => {} })

/** The one list people build by ticking lines anywhere on the page. */
export const usePicks = (): Picks => useContext(PicksContext)

export default function HubPicks({ children }: { children: ReactNode }): JSX.Element {
  const [picks, setPicks] = useState<Pick[]>([])
  const toggle = useCallback((pick: Pick) => setPicks((now) => togglePick(now, pick)), [])
  const clear = useCallback(() => setPicks([]), [])
  const value = useMemo(() => ({ picks, toggle, clear, has: (text: string) => picks.some((pick) => pick.text === text) }), [picks, toggle, clear])
  return <PicksContext.Provider value={value}>{children}</PicksContext.Provider>
}
