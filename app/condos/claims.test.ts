import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it, expect } from 'vitest'

// Change a number on the page only with a new yearly count (last one: 12/31/2026).
const read = (file: string): string => readFileSync(join(process.cwd(), file), 'utf8')

describe('claims on the condo page and the team picture', () => {
  it('gives the yearly count, not a daily one', () => {
    const condos = read('app/condos/page.tsx') + read('app/condos/layout.tsx')
    expect(condos).not.toMatch(/100\+/)
    expect(condos.match(/7,500/g)).toHaveLength(3)
  })

  it('shows no review count that goes out of date', () => {
    expect(read('app/condos/page.tsx')).not.toMatch(/\d+ reviews/)
  })

  it('labels the team picture as an illustration', () => {
    const about = read('components/clean/About.tsx')
    expect(about).not.toContain('Brazusa Cleaning team')
    expect(about).toMatch(/>Illustration</)
  })
})
