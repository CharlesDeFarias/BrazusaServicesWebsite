import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { es } from '@/lib/copy/brazusa-hub/es'
import { pt } from '@/lib/copy/brazusa-hub/pt'
import { NOTE_MAX } from '@/lib/validators/hub-lead'
import { noteWithPicks, togglePick, type Pick } from './picks'

const trip: Pick = { text: 'Planning a trip', topic: 'life' }
const mail: Pick = { text: 'Mail and bills', topic: 'home' }

describe('togglePick', () => {
  it('adds a line, and takes it off the second time', () => {
    expect(togglePick([trip], mail)).toEqual([trip, mail])
    expect(togglePick([trip, mail], { ...trip })).toEqual([mail])
  })
})

describe('noteWithPicks', () => {
  it('puts the list first, one line each, then what they typed', () => {
    expect(noteWithPicks('I picked:', [trip, mail], ' Sundays ')).toBe('I picked:\n- Planning a trip\n- Mail and bills\n\nSundays')
  })
  it('leaves their own note alone when nothing is ticked', () => {
    expect(noteWithPicks('I picked:', [], 'Sundays')).toBe('Sundays')
  })
  it.each([['en', en], ['pt', pt], ['es', es]])('never cuts what they typed, even if everything is ticked (%s)', (_lang, copy) => {
    const all: Pick[] = [
      ...copy.hero.scenes.flatMap((scene) => scene.pile),
      ...copy.asks.groups.flatMap((group) => group.items),
      ...copy.ideas.groups.flatMap((group) => group.items),
    ].map(({ text }) => ({ text, topic: 'other' }))
    const typed = 'x'.repeat(900)
    const note = noteWithPicks(copy.picks.note, all, typed)
    expect(note.length).toBeLessThanOrEqual(NOTE_MAX)
    expect(note.endsWith(typed)).toBe(true)
    expect(note).toMatch(/\n\+ \d+\n/)
  })
  it('sends a very long note alone, whole, rather than cut it for the list', () => {
    const typed = 'x'.repeat(NOTE_MAX - 4)
    expect(noteWithPicks('I picked:', [trip, mail], typed)).toBe(typed)
  })
})
