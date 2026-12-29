import { useEffect, useState, type RefObject } from 'react'

export const SCENE_MS = 6500

type Scenes = { scene: number; moved: boolean; running: boolean; pick: (index: number) => void; stop: () => void }

/**
 * Turns the scenes at the top of the page once around, then rests on the first.
 * It waits while the section is off screen or the pointer or focus is inside it,
 * and stops for good when someone picks a scene or uses a line in it. It never starts for people who
 * ask their device for less motion.
 */
export function useScenes(count: number, section: RefObject<HTMLElement | null>): Scenes {
  const [scene, setScene] = useState(0)
  const [moved, setMoved] = useState(false)
  const [done, setDone] = useState(false)
  const [waiting, setWaiting] = useState(true)

  useEffect(() => {
    const el = section.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let onScreen = false
    const check = (): void => setWaiting(!onScreen || document.hidden || el.matches(':hover') || el.contains(document.activeElement))
    const later = (): void => { setTimeout(check) }
    const seen = new IntersectionObserver(([entry]) => { onScreen = entry?.isIntersecting ?? false; check() }, { threshold: 0.4 })
    seen.observe(el)
    document.addEventListener('visibilitychange', check)
    const events = ['pointerenter', 'pointerleave', 'focusin', 'focusout'] as const
    events.forEach((name) => el.addEventListener(name, later))
    return () => {
      seen.disconnect()
      document.removeEventListener('visibilitychange', check)
      events.forEach((name) => el.removeEventListener(name, later))
    }
  }, [section])

  const running = !waiting && !done
  useEffect(() => {
    if (!running) return
    const timer = setTimeout(() => {
      const next = (scene + 1) % count
      setMoved(true)
      setScene(next)
      if (next === 0) setDone(true)
    }, SCENE_MS)
    return () => clearTimeout(timer)
  }, [running, scene, count])

  function pick(index: number): void {
    setMoved(true)
    setDone(true)
    setScene(index)
  }

  return { scene, moved, running, pick, stop: () => setDone(true) }
}
