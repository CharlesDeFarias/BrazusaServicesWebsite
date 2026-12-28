import { describe, it, expect } from 'vitest'
import { en } from './en'
import { pt } from './pt'

const strings = (value: unknown): string[] =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []

describe('hub copy', () => {
  it('has the same number of lines in both languages, so nothing is missing from one of them', () => {
    expect(strings(pt)).toHaveLength(strings(en).length)
    expect(pt.asks.items.map((a) => a.inMessage)).toEqual(en.asks.items.map((a) => a.inMessage))
    expect(pt.work.cases.map((c) => c.link?.href)).toEqual(en.work.cases.map((c) => c.link?.href))
    expect(pt.asks.items.map((a) => a.steps.length)).toEqual(en.asks.items.map((a) => a.steps.length))
    expect(pt.asks.items.map((a) => a.topic)).toEqual(en.asks.items.map((a) => a.topic))
    expect(pt.ideas.groups.map((g) => [g.topic, g.items.length])).toEqual(en.ideas.groups.map((g) => [g.topic, g.items.length]))
    expect(pt.work.cases.map((c) => c.done.length)).toEqual(en.work.cases.map((c) => c.done.length))
  })

  it.each([['en', en], ['pt', pt]])('gives every scene three headline lines and five different to-dos (%s)', (_lang, copy) => {
    for (const scene of copy.hero.scenes) {
      expect(scene.lines).toHaveLength(3)
      expect(new Set(scene.pile).size).toBe(5)
    }
  })

  it.each([['en', en], ['pt', pt]])('has headline lines short enough for a small phone (%s)', (_lang, copy) => {
    const longest = Math.max(...copy.hero.scenes.flatMap((s) => s.lines).map((line) => line.length))
    expect(longest).toBeLessThanOrEqual(18)
  })

  it.each([['en', en], ['pt', pt]])('says what we would do for every line except "something else" (%s)', (_lang, copy) => {
    expect(copy.asks.items.map((a) => a.steps.length)).toEqual([...copy.asks.items.slice(1).map(() => 3), 0])
  })

  it.each([['en', en], ['pt', pt]])('makes no unconfirmed claim and uses no em-dash (%s)', (_lang, copy) => {
    const all = strings(copy).join(' ')
    expect(all).not.toMatch(/insured|licensed|registered|vetted|since 19|segurad|licenciad|registrad|desde 19/i)
    expect(all).not.toMatch(/\$|%|5 stars|cinco estrelas/i)
    expect(all).not.toContain('\u2014')
  })

  it.each([['en', en], ['pt', pt]])('gives Charles and Vitor the same space, Charles first, and Spanish to Charles only (%s)', (_lang, copy) => {
    expect(copy.us.people.map((person) => person.name)).toEqual(['Charles', 'Vitor'])
    expect(copy.us.people.map((person) => person.body.length)).toEqual([2, 2])
    expect(copy.us.people.map((person) => /spanish|espanhol/i.test(person.languages))).toEqual([true, false])
  })
})
