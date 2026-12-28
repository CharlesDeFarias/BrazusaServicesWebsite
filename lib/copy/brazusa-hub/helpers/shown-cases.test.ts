import { describe, it, expect } from 'vitest'
import { shownCases } from './shown-cases'

const cases = [
  { name: 'Half', summary: '', done: ['finished'], planned: ['planned'] },
  { name: 'Later', summary: '', done: [], planned: ['planned'] },
]

describe('shownCases', () => {
  it('lists planned work with the rest on a draft', () => {
    expect(shownCases(cases, true).map((item) => item.done)).toEqual([['finished', 'planned'], ['planned']])
  })
  it('leaves only finished work once the page is not a draft', () => {
    expect(shownCases(cases, false)).toEqual([{ name: 'Half', summary: '', done: ['finished'] }])
  })
})
