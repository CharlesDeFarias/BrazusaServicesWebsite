import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { translations } from './translations'

// The page may only say what its owner has confirmed (12/30/2026). Reviews go
// back in when a real client has said yes to the words and the name shown.
const read = (file: string): string => readFileSync(join(process.cwd(), file), 'utf8')
const everything = [
  JSON.stringify(translations),
  read('app/nurse-aloane/layout.tsx'),
  read('components/nurse-aloane/Hero.tsx'),
  read('components/nurse-aloane/Header.tsx'),
  read('components/nurse-aloane/Testimonials.tsx'),
].join('\n')

describe('Nurse Aloane page claims', () => {
  it('shows no reviews or ratings until there are some', () => {
    expect(translations.en.reviews.items).toEqual([])
    expect(translations.pt.reviews.items).toEqual([])
    expect(everything).not.toMatch(/sample client|cliente \(exemplo\)|5\.0|5\u2605|\u2605|client rated|avalia\u00e7\u00e3o 5/i)
  })

  it('claims no certificate, injector title or doctor behind it', () => {
    expect(everything).not.toMatch(/certified|certificada|injector|injetora|physician|respaldo m\u00e9dico|medical weight|emagrecimento m\u00e9dico/i)
  })

  it('marks the title as still to be confirmed, in both languages', () => {
    expect(translations.en.hero.eyebrow).toMatch(/title to be confirmed/)
    expect(translations.pt.hero.eyebrow).toMatch(/t\u00edtulo a confirmar/)
  })

  it('has its own share title, not the cleaning company\u2019s', () => {
    expect(read('app/nurse-aloane/layout.tsx')).toMatch(/openGraph: \{ title: 'Nurse Aloane, Greater Boston'/)
  })
})
