import { describe, it, expect } from 'vitest'
import { shownCases } from './shown-cases'

const cases = [
  { id: 'half', name: 'Half', summary: '', done: [{ text: 'finished' }], planned: [{ text: 'planned' }] },
  { id: 'later', name: 'Later', summary: '', done: [], planned: [{ text: 'planned' }] },
]

describe('shownCases', () => {
  it('lists planned work with the rest on a draft', () => {
    expect(shownCases(cases, true).map((item) => item.done.map((line) => line.text))).toEqual([['finished', 'planned'], ['planned']])
  })
  it('leaves only finished work once the page is not a draft', () => {
    expect(shownCases(cases, false)).toEqual([{ id: 'half', name: 'Half', summary: '', done: [{ text: 'finished' }] }])
  })
})
