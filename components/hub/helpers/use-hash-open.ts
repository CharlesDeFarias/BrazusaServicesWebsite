import { useEffect, useRef } from 'react'

/** Runs `open` when a link on the page, or the address itself, points at `#id`. Works again when the same link is tapped twice. */
export function useHashOpen(id: string, open: () => void): void {
  const run = useRef(open)
  useEffect(() => { run.current = open })
  useEffect(() => {
    const check = (): void => { if (location.hash === `#${id}`) run.current() }
    const onClick = (event: MouseEvent): void => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      if (link?.getAttribute('href') === `#${id}`) run.current()
    }
    check()
    addEventListener('hashchange', check)
    document.addEventListener('click', onClick)
    return () => {
      removeEventListener('hashchange', check)
      document.removeEventListener('click', onClick)
    }
  }, [id])
}
