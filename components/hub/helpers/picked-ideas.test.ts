import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { es } from '@/lib/copy/brazusa-hub/es'
import { pt } from '@/lib/copy/brazusa-hub/pt'
import { NOTE_MAX } from '@/lib/validators/hub-lead'
import { pickedRequest } from './picked-ideas'

describe('pickedRequest', () => {
  it('types the picks in page order and marks what they are about', () => {
    expect(pickedRequest(en.ideas, ['Planning a trip', 'Mail and bills', 'A move'])).toEqual({
      button: 'Send us these',
      topics: ['life', 'family', 'home'],
      note: 'I picked: Planning a trip, A move, Mail and bills',
    })
  })
  it.each([['en', en], ['pt', pt], ['es', es]])('still fits in the note if someone picks everything, and no two picks share a name (%s)', (_lang, copy) => {
    const all = copy.ideas.groups.flatMap((group) => group.items)
    expect(new Set(all).size).toBe(all.length)
    expect(pickedRequest(copy.ideas, all).note?.length).toBeLessThan(NOTE_MAX)
  })
})
