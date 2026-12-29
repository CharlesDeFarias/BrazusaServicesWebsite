import { describe, it, expect } from 'vitest'
import { en } from './en'
import { es } from './es'
import { pt } from './pt'

const strings = (value: unknown): string[] =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []

describe('hub copy', () => {
  it.each([['pt', pt], ['es', es]])('has everything English has, in the same order (%s)', (_lang, copy) => {
    // Same shape all the way down: every text, list and link. Topics and links must match exactly.
    const shape = (value: unknown, key = ''): unknown =>
      Array.isArray(value) ? value.map((item) => shape(item)) : value && typeof value === 'object' ? Object.entries(value).map(([k, v]) => [k, shape(v, k)]) : ['topic', 'href', 'src', 'id', 'to'].includes(key) ? value : typeof value
    expect(shape(copy)).toEqual(shape(en))
    expect(strings(copy)).toHaveLength(strings(en).length)
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('gives every scene three headline lines and eight different to-dos (%s)', (_lang, copy) => {
    for (const scene of copy.hero.scenes) {
      expect(scene.lines).toHaveLength(3)
      expect(new Set(scene.pile.map((task) => task.text)).size).toBe(8)
    }
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('has headline lines short enough for a small phone (%s)', (_lang, copy) => {
    const longest = Math.max(...copy.hero.scenes.flatMap((s) => s.lines).map((line) => line.length))
    expect(longest).toBeLessThanOrEqual(19)
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('says what we would do for every line on the plate, in three steps (%s)', (_lang, copy) => {
    expect(copy.asks.groups).toHaveLength(8)
    for (const group of copy.asks.groups) for (const ask of group.items) expect(ask.steps).toHaveLength(3)
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('uses each line of the long list and the plate once, since the words are what tells picks apart (%s)', (_lang, copy) => {
    const all = [...copy.ideas.groups.flatMap((group) => group.items), ...copy.asks.groups.flatMap((group) => group.items)].map((item) => item.text)
    expect(new Set(all).size).toBe(all.length)
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('links the top list only to cases with finished work (%s)', (_lang, copy) => {
    const finished = copy.work.cases.filter((item) => item.done.length > 0).map((item) => item.id)
    for (const task of copy.hero.scenes.flatMap((scene) => scene.pile)) if (task.to) expect(finished).toContain(task.to)
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('makes no unconfirmed claim and uses no em-dash (%s)', (_lang, copy) => {
    const all = strings(copy).join(' ')
    expect(all).not.toMatch(/insured|licensed|registered|vetted|since 19|segurad|licenciad|registrad|desde 19/i)
    expect(all).not.toMatch(/\$|%|5 stars|cinco estrelas/i)
    expect(all).not.toContain('\u2014')
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('names both of them, Charles first, and all three languages (%s)', (_lang, copy) => {
    expect(copy.us.title).toMatch(/^Charles .* Vitor$/)
    for (const language of [/engl|ingl/i, /portug/i, /spanish|espa[nñ]/i]) expect(copy.us.languages).toMatch(language)
  })
})
