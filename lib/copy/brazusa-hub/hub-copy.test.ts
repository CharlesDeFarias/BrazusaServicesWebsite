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
      Array.isArray(value) ? value.map((item) => shape(item)) : value && typeof value === 'object' ? Object.entries(value).map(([k, v]) => [k, shape(v, k)]) : ['topic', 'href', 'src'].includes(key) ? value : typeof value
    expect(shape(copy)).toEqual(shape(en))
    expect(strings(copy)).toHaveLength(strings(en).length)
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('gives every scene three headline lines and five different to-dos (%s)', (_lang, copy) => {
    for (const scene of copy.hero.scenes) {
      expect(scene.lines).toHaveLength(3)
      expect(new Set(scene.pile).size).toBe(5)
    }
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('has headline lines short enough for a small phone (%s)', (_lang, copy) => {
    const longest = Math.max(...copy.hero.scenes.flatMap((s) => s.lines).map((line) => line.length))
    expect(longest).toBeLessThanOrEqual(19)
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('says what we would do for every line except "something else" (%s)', (_lang, copy) => {
    expect(copy.asks.items.map((a) => a.steps.length)).toEqual([...copy.asks.items.slice(1).map(() => 3), 0])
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
