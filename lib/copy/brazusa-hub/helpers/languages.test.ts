import { describe, it, expect } from 'vitest'
import { hubLanguages, languageHref } from './languages'

describe('languageHref', () => {
  it('works under /hub and as the home page', () => {
    expect(hubLanguages.map((l) => languageHref('/hub', l.path))).toEqual(['/hub', '/hub/pt', '/hub/es'])
    expect(hubLanguages.map((l) => languageHref('', l.path))).toEqual(['/', '/pt', '/es'])
  })
})
