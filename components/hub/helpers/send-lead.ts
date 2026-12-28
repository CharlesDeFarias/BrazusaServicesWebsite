import type { HubChannel } from '@/lib/validators/hub-lead'
import type { LeadFields } from './lead-message'

const KEY = 'bh-first-visit'
type FirstVisit = { ref: string; referrer: string; at: number }

/** Remembers how they arrived, so it survives a change of language. Gone when the tab closes; no cookie. */
export function rememberArrival(): FirstVisit {
  const now = { ref: new URLSearchParams(location.search).get('ref') ?? '', referrer: document.referrer, at: Date.now() }
  try {
    const saved = sessionStorage.getItem(KEY)
    if (saved && !now.ref) return JSON.parse(saved) as FirstVisit
    sessionStorage.setItem(KEY, JSON.stringify(now))
  } catch {
    // Private windows can refuse storage. The lead still goes, with what this page knows.
  }
  return now
}

/** Emails the lead to us. `keepalive` lets it finish while WhatsApp takes over the screen. */
export async function sendLead(fields: LeadFields, channel: HubChannel, button: string, lang: string): Promise<boolean> {
  const arrival = rememberArrival()
  const minutes = Math.round((Date.now() - arrival.at) / 6000) / 10
  const body = {
    ...fields,
    channel,
    button,
    lang: `${lang} page, ${navigator.language} browser`,
    page: location.pathname,
    ref: arrival.ref,
    referrer: arrival.referrer,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    localTime: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
    screen: `${screen.width} x ${screen.height}`,
    timeOnPage: `${minutes} min`,
  }
  try {
    const response = await fetch('/api/hub-lead', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    return response.ok
  } catch {
    return false
  }
}
