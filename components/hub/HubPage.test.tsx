import { renderToStaticMarkup } from 'react-dom/server'
import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { es } from '@/lib/copy/brazusa-hub/es'
import { pt } from '@/lib/copy/brazusa-hub/pt'
import HubPage from './HubPage'

const strip = (html: string): string => html.replaceAll('&#x27;', "'").replaceAll('&amp;', '&')

describe('hub page before any script runs', () => {
  it.each([['en', en], ['pt', pt], ['es', es]])('already holds every case and every answer (%s)', (_lang, copy) => {
    const html = strip(renderToStaticMarkup(<HubPage copy={copy} base="/hub" draft />))
    for (const item of copy.work.cases) for (const line of [item.name, item.summary, ...item.done, ...(item.planned ?? [])]) expect(html).toContain(line)
    for (const ask of copy.asks.items) for (const line of [ask.text, ...ask.steps]) expect(html).toContain(line)
  })

  it('shows the email address, so people can write without the drawer', () => {
    const html = renderToStaticMarkup(<HubPage copy={en} base="/hub" />)
    expect(html).toContain('href="mailto:info@brazusa.com"')
    expect(html).toContain('>info@brazusa.com<')
  })

  it('links every language from every page', () => {
    for (const copy of [en, pt, es]) {
      const html = renderToStaticMarkup(<HubPage copy={copy} base="/hub" />)
      for (const href of ['/hub', '/hub/pt', '/hub/es']) expect(html).toContain(`href="${href}"`)
    }
  })

  it('has one case and one answer open', () => {
    const html = renderToStaticMarkup(<HubPage copy={en} base="/hub" />)
    expect(html.match(/aria-expanded="true"/g)).toHaveLength(2)
    expect(html.match(/data-open/g)).toHaveLength(1)
  })

  it('gives every contact button a WhatsApp link, so it works before the script loads', () => {
    const html = renderToStaticMarkup(<HubPage copy={en} base="/hub" />)
    const buttons = html.match(/<a[^>]*aria-haspopup="dialog"[^>]*>/g) ?? []
    expect(buttons).toHaveLength(en.asks.items.length + 7)
    for (const button of buttons) expect(button).toContain('https://wa.me/')
  })

  it('shows the blanks and the planned work only on the draft, with a note that says so', () => {
    const page = (draft: boolean): string => strip(renderToStaticMarkup(<HubPage copy={en} base="/hub" draft={draft} />))
    const planned = en.work.cases.flatMap((item) => item.planned ?? [])
    expect(planned.length).toBeGreaterThan(0)
    for (const blank of [en.us.photo, en.work.draftNote, ...planned]) {
      expect(page(true)).toContain(blank)
      expect(page(false)).not.toContain(blank)
    }
    expect(page(false)).not.toContain('bh-blank')
  })
})
