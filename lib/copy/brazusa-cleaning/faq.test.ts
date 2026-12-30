import { describe, it, expect } from 'vitest'
import { cleaningFaqCopy } from './faq'

const faqText = cleaningFaqCopy.items.flatMap((item) => [item.question, item.answer])

describe('Brazusa Cleaning FAQ copy', () => {
  it('has a handful of questions, each ending in a question mark', () => {
    expect(cleaningFaqCopy.items.length).toBeGreaterThanOrEqual(6)
    for (const item of cleaningFaqCopy.items) expect(item.question.endsWith('?')).toBe(true)
  })

  it('uses no em dashes', () => {
    expect(faqText.filter((line) => line.includes('\u2014'))).toEqual([])
  })

  // The case studies name clients by choice; the FAQ never does, and quotes no price.
  it('names no client and quotes no price', () => {
    expect(faqText.filter((line) => /thatch|michelle|brec|capital one|five guys|new horizons|\$/i.test(line))).toEqual([])
  })

  it('gives the same phone number as the rest of the page', () => {
    expect(faqText.join(' ')).toContain('781-686-7189')
  })
})
