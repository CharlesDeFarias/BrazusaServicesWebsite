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
  })

  it.each([['en', en], ['pt', pt]])('makes no unconfirmed claim and uses no em-dash (%s)', (_lang, copy) => {
    const all = strings(copy).join(' ')
    expect(all).not.toMatch(/insured|licensed|registered|vetted|since 19|segurad|licenciad|registrad|desde 19/i)
    expect(all).not.toMatch(/\$|%|5 stars|cinco estrelas/i)
    expect(all).not.toContain('\u2014')
  })
})
