import type { HubPlace } from '@/lib/copy/brazusa-hub/types'
import { NOTE_MAX } from '@/lib/validators/hub-lead'

/** Something ticked anywhere on the page. The words are its identity: the same line in two places is one pick. */
export type Pick = { text: string; topic: HubPlace }

export function togglePick(picks: Pick[], pick: Pick): Pick[] {
  return picks.some((item) => item.text === pick.text) ? picks.filter((item) => item.text !== pick.text) : [...picks, pick]
}

/** What we receive: their list, one line each, then what they typed. If it all runs too long, the end of the list becomes a count. */
export function noteWithPicks(title: string, picks: Pick[], note: string): string {
  if (picks.length === 0) return note
  const typed = note.trim() ? `\n\n${note.trim()}` : ''
  const room = NOTE_MAX - typed.length - '\n+ 999'.length
  // What they typed fills the note by itself: it goes alone, whole.
  if (room < title.length) return note.trim().slice(0, NOTE_MAX)
  let list = title
  let used = 0
  for (const { text } of picks) {
    if (list.length + text.length + 3 > room) break
    list += `\n- ${text}`
    used += 1
  }
  if (used < picks.length) list += `\n+ ${picks.length - used}`
  return (list + typed).slice(0, NOTE_MAX)
}
