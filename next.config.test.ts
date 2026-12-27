import { describe, it, expect } from 'vitest'
import nextConfig from './next.config'

describe('next.config redirects', () => {
  it('sends both Zyon domains, bare and www, to the /zyon page on brazusa.com', async () => {
    const redirects = (await nextConfig.redirects?.()) ?? []
    const zyonRedirect = redirects.find((rule) => rule.destination === 'https://www.brazusa.com/zyon')
    expect(zyonRedirect).toBeDefined()
    expect(zyonRedirect?.source).toBe('/:path*')

    const hostRule = zyonRedirect?.has?.find((condition) => condition.type === 'host')
    const hostPattern = new RegExp(`^${hostRule?.value}$`)
    for (const host of ['contactzyon.com', 'www.contactzyon.com', 'zyonservices.com', 'www.zyonservices.com']) {
      expect(hostPattern.test(host)).toBe(true)
    }
    for (const host of ['www.brazusa.com', 'brazusa.com', 'zyonpro.com', 'evilcontactzyon.com']) {
      expect(hostPattern.test(host)).toBe(false)
    }
  })

  it('uses a temporary redirect, since a Zyon domain may host the page itself later', async () => {
    const redirects = (await nextConfig.redirects?.()) ?? []
    const zyonRedirect = redirects.find((rule) => rule.destination === 'https://www.brazusa.com/zyon')
    expect(zyonRedirect && 'permanent' in zyonRedirect ? zyonRedirect.permanent : undefined).toBe(false)
  })
})

describe('next.config rewrites', () => {
  it('serves the static Phoenix Nest Studio draft from public/phoenix, folder pages included', async () => {
    const rewrites = (await nextConfig.rewrites?.()) ?? []
    expect(rewrites).toEqual([
      { source: '/phoenix', destination: '/phoenix/index.html' },
      { source: '/phoenix/:path*', destination: '/phoenix/:path*/index.html' },
    ])
  })
})
