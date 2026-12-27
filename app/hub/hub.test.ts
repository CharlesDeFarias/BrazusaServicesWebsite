import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { pt } from '@/lib/copy/brazusa-hub/pt'
import { hubMetadata } from '@/lib/copy/brazusa-hub/helpers/hub-metadata'
import sitemap from '../sitemap'

describe('hub page while it is under review', () => {
  it.each([en, pt])('asks search engines not to list it', (copy) => {
    expect(hubMetadata(copy).robots).toEqual({ index: false, follow: false })
  })
  it('is not in the sitemap', () => {
    expect(sitemap().some((entry) => entry.url.includes('/hub'))).toBe(false)
  })
})
