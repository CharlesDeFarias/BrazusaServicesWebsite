import { useSyncExternalStore } from 'react'

// The width where hub.css stacks the cases under their names.
const QUERY = '(max-width: 760px)'

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

/** True on a phone-width screen. False on the server and until the page's script has loaded. */
export function useNarrow(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false)
}
