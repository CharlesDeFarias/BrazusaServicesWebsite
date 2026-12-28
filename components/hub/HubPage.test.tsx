import { renderToStaticMarkup } from 'react-dom/server'
import { describe, it, expect } from 'vitest'
import { en } from '@/lib/copy/brazusa-hub/en'
import { pt } from '@/lib/copy/brazusa-hub/pt'
import HubPage from './HubPage'

const strip = (html: string): string => html.replaceAll('&#x27;', "'").replaceAll('&amp;', '&')

describe('hub page before any script runs', () => {
  it.each([['en', en], ['pt', pt]])('already holds every case and every answer (%s)', (_lang, copy) => {
    const html = strip(renderToStaticMarkup(<HubPage copy={copy} homeHref="/hub" otherLanguageHref="/hub/pt" />))
    for (const item of copy.work.cases) for (const line of [item.name, item.summary, ...item.done]) expect(html).toContain(line)
    for (const ask of copy.asks.items) for (const line of [ask.text, ...ask.steps]) expect(html).toContain(line)
  })

  it('has one case and one answer open', () => {
    const html = renderToStaticMarkup(<HubPage copy={en} homeHref="/hub" otherLanguageHref="/hub/pt" />)
    expect(html.match(/aria-expanded="true"/g)).toHaveLength(2)
    expect(html.match(/data-open/g)).toHaveLength(1)
  })
})
