import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { es } from '@/lib/copy/brazusa-hub/es'
import { pt } from '@/lib/copy/brazusa-hub/pt'
import { hubMetadata } from '@/lib/copy/brazusa-hub/helpers/hub-metadata'
import { hubContact } from '@/lib/copy/brazusa-hub/contact'
import { messageLink } from '@/lib/copy/brazusa-hub/helpers/message-link'
import sitemap from '../sitemap'
import { metadata as esPage } from './es/page'
import { metadata as enPage } from './page'
import { metadata as ptPage } from './pt/page'

describe('hub page while it is under review', () => {
  it.each([en, pt, es])('asks search engines not to list it', (copy) => {
    expect(hubMetadata(copy).robots).toEqual({ index: false, follow: false })
  })
  it.each([enPage, ptPage, esPage])('each of the three pages carries that', (page) => {
    expect(page.robots).toEqual({ index: false, follow: false })
  })
  it('is not in the sitemap', () => {
    expect(sitemap().some((entry) => entry.url.includes('/hub'))).toBe(false)
  })
})

describe('message buttons', () => {
  it('open WhatsApp on the number Charles chose, with the greeting typed in', () => {
    expect(messageLink(hubContact, 'Oi')).toBe('https://wa.me/16175797682?text=Oi')
  })
})
