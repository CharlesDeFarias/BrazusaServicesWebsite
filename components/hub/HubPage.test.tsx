import { renderToStaticMarkup } from 'react-dom/server'
import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { es } from '@/lib/copy/brazusa-hub/es'
import { pt } from '@/lib/copy/brazusa-hub/pt'
import HubEnglishPage from '@/app/hub/page'
import HubPortuguesePage from '@/app/hub/pt/page'
import HubSpanishPage from '@/app/hub/es/page'
import HubPage from './HubPage'

const strip = (html: string): string => html.replaceAll('&#x27;', "'").replaceAll('&amp;', '&')
const page = (copy: typeof en, draft = false, planned = false): string =>
  strip(renderToStaticMarkup(<HubPage copy={copy} base="/hub" draft={draft} planned={planned} />))
const plannedLines = (copy: typeof en): string[] => copy.work.cases.flatMap((item) => item.planned ?? []).map((line) => line.text)

describe('hub page before any script runs', () => {
  it.each([['en', en], ['pt', pt], ['es', es]])('already holds every case, every answer and every detail (%s)', (_lang, copy) => {
    const html = page(copy, true, true)
    for (const item of copy.work.cases) {
      for (const line of [item.name, item.summary]) expect(html).toContain(line)
      for (const line of [...item.done, ...(item.planned ?? [])]) expect(html).toContain(line.text)
      for (const line of item.done) if (line.detail) expect(html).toContain(line.detail)
    }
    for (const group of copy.asks.groups) for (const ask of group.items) for (const line of [ask.text, ...ask.steps]) expect(html).toContain(line)
    for (const group of copy.ideas.groups) for (const item of group.items) for (const line of [item.text, item.detail]) expect(html).toContain(line)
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

  it('opens nothing by itself except the first case', () => {
    const html = page(en)
    expect(html.match(/aria-expanded="true"/g)).toHaveLength(1)
    expect(html.match(/data-open/g)).toHaveLength(1)
    expect(html).not.toContain('<details open')
  })

  it('gives every contact button a WhatsApp link, so it works before the script loads', () => {
    const buttons = page(en).match(/<a[^>]*aria-haspopup="dialog"[^>]*>/g) ?? []
    expect(buttons.length).toBeGreaterThan(6)
    for (const button of buttons) expect(button).toContain('https://wa.me/')
  })

  it.each([['en', en], ['pt', pt], ['es', es]])('has no link to a place that is not on the page, even without the draft parts (%s)', (_lang, copy) => {
    for (const draft of [true, false]) {
      const html = page(copy, draft)
      const targets = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1])
      expect(targets.length).toBeGreaterThan(20)
      for (const id of new Set(targets)) expect(html).toContain(`id="${id}"`)
    }
  })

  it('uses every address once', () => {
    const ids = [...page(en, true).matchAll(/ id="([^"]+)"/g)].map((match) => match[1])
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('shows the blanks only on the draft', () => {
    for (const blank of [en.us.photo, en.work.blank, en.media.video, en.media.audio, en.media.part]) {
      expect(page(en, true)).toContain(blank)
      expect(page(en)).not.toContain(blank)
    }
    for (const mark of ['bh-blank', 'bh-logo', 'bh-listen']) expect(page(en)).not.toContain(mark)
  })

  // 12/31/2026: work that has not happened yet stays off every public address.
  it.each([['en', en, HubEnglishPage], ['pt', pt, HubPortuguesePage], ['es', es, HubSpanishPage]])('lists only finished work on the live page (%s)', (_lang, copy, LivePage) => {
    const html = strip(renderToStaticMarkup(<LivePage />))
    expect(plannedLines(copy).length).toBeGreaterThan(0)
    for (const line of plannedLines(copy)) expect(html).not.toContain(line)
    // The names are checked inside the work section only: a service offered elsewhere on the page can share one.
    const section = html.slice(html.indexOf('id="work"'), html.indexOf('</section>', html.indexOf('id="work"')))
    expect(section).toContain(copy.work.cases[0].name)
    for (const item of copy.work.cases) if (item.done.length === 0) expect(section).not.toContain(item.name)
  })
})
