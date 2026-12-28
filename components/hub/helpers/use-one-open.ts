import { useLayoutEffect, useRef, useState } from 'react'

/**
 * One item open at a time. When the open one above closes, the page would jump,
 * so the button that was tapped is put back where it was on the screen.
 */
export function useOneOpen(initial: number, canCloseAll: boolean): { open: number | null; toggle: (index: number, button: HTMLElement) => void } {
  const [open, setOpen] = useState<number | null>(initial)
  const tapped = useRef<{ button: HTMLElement; top: number } | null>(null)

  useLayoutEffect(() => {
    if (!tapped.current) return
    const { button, top } = tapped.current
    tapped.current = null
    const settle = (): void => {
      const moved = button.getBoundingClientRect().top - top
      if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' })
    }
    settle()
    // hub-motion.css ties the section's position to the scroll, so it shifts once
    // more after each correction, by less every time. Four frames is enough.
    let frames = 4
    let frame = requestAnimationFrame(function again() {
      settle()
      if (--frames > 0) frame = requestAnimationFrame(again)
    })
    return () => cancelAnimationFrame(frame)
  }, [open])

  function toggle(index: number, button: HTMLElement): void {
    tapped.current = { button, top: button.getBoundingClientRect().top }
    setOpen((now) => (now === index && canCloseAll ? null : index))
  }

  return { open, toggle }
}
