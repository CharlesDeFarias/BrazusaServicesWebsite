import type { HubCopy } from '../types'

/** The page's languages, in the order the menu lists them. Each has its own words, so one can also say something different. */
export const hubLanguages: { lang: HubCopy['lang']; name: string; short: string; path: string }[] = [
  { lang: 'en', name: 'English', short: 'EN', path: '' },
  { lang: 'pt-BR', name: 'Português', short: 'PT', path: '/pt' },
  { lang: 'es', name: 'Español', short: 'ES', path: '/es' },
]

/** Where a language lives. `base` is '/hub', or '' once the page is the home page. */
export function languageHref(base: string, path: string): string {
  return `${base}${path}` || '/'
}
