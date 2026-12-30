import { readFileSync } from 'node:fs'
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
      { source: '/adriana', destination: '/adriana/index.html' },
    ])
  })
})

describe('the locked page in public/adriana', () => {
  const file = readFileSync('public/adriana/index.html', 'utf8')

  it('is kept out of search and out of shared caches, at the address and under it', async () => {
    const rules = (await nextConfig.headers?.()) ?? []
    for (const source of ['/adriana', '/adriana/:path*']) {
      const headers = Object.fromEntries((rules.find((rule) => rule.source === source)?.headers ?? []).map((h) => [h.key, h.value]))
      expect(headers['X-Robots-Tag']).toContain('noindex')
      expect(headers['Referrer-Policy']).toBe('no-referrer')
      expect(headers['Cache-Control']).toContain('private')
    }
  })

  it('holds its page only as encrypted data, with no key in the file', () => {
    expect(file).toContain('type="application/octet-stream"')
    expect(file).toContain('AES-GCM')
    expect(file).toContain('noindex')
    // The readable build has sections with this class; the locked file must not.
    expect(file).not.toContain('class="screen')
    // The key travels only in the link, after the # sign.
    expect(file).not.toMatch(/[#?&]k=[A-Za-z0-9_-]{20,}/)
  })

  it('loads nothing from another site', () => {
    expect(file.match(/(src|href)="https?:/g)).toBeNull()
  })
})
