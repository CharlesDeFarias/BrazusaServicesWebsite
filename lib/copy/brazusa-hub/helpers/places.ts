import type { HubPlace } from '../types'

/** Where each kind of help lives on the page. Some have a section, the rest a group in the long list. */
export const placeHref: Record<HubPlace, string> = {
  life: '#ideas-life',
  school: '#school',
  family: '#ideas-family',
  home: '#ideas-home',
  business: '#ideas-business',
  job: '#job',
  creative: '#creative',
  ai: '#ai',
  other: '#ideas',
}

export const caseHref = (id: string): string => `#case-${id}`
