import { google } from 'googleapis'
import { brazusaCleaningConfig } from '@/lib/clients/brazusa-cleaning'
import { visitFromHeaders } from '@/lib/helpers/format-hub-lead'
import { log } from '@/lib/helpers/logger'

const TAB = 'Form spam'
const COLUMNS = ['Saved at (Boston)', 'Form', 'Page', 'Name', 'Contact', 'Message', 'Hidden field', 'Came from', 'Rough place', 'Device', 'Language', 'Everything sent']
/** Google Sheets refuses a cell over 50,000 characters, and nobody reads past this. */
const CELL_MAX = 5000

type SheetsClient = ReturnType<typeof google.sheets>

function sheetsClient(): SheetsClient {
  const key = Buffer.from(process.env.GOOGLE_SERVICE_ACCOUNT_KEY!, 'base64').toString('utf-8')
  const auth = new google.auth.GoogleAuth({ credentials: JSON.parse(key), scopes: ['https://www.googleapis.com/auth/spreadsheets'] })
  return google.sheets({ version: 'v4', auth })
}

function cell(value: unknown): string {
  if (value === undefined || value === null) return ''
  return (typeof value === 'string' ? value : JSON.stringify(value)).slice(0, CELL_MAX)
}

/**
 * Keeps a request that filled a form's hidden field, in its own tab of the quote sheet, and emails nobody.
 * A failed save only goes to the error log: the bot still hears that it worked.
 */
export async function saveSpam(form: 'quote' | 'hub', body: unknown, headers: Headers): Promise<void> {
  const sent = (body ?? {}) as Record<string, unknown>
  const visit = visitFromHeaders(headers)
  const row = [
    visit.receivedAt.toLocaleString('sv-SE', { timeZone: 'America/New_York' }),
    form,
    sent.page || headers.get('referer'),
    sent.name,
    sent.contact,
    sent.notes ?? sent.note,
    sent.website,
    sent.referrer,
    visit.place,
    visit.device,
    headers.get('accept-language'),
    sent,
  ].map(cell)

  try {
    const sheets = sheetsClient()
    const spreadsheetId = brazusaCleaningConfig.googleSheets.spreadsheetId
    // RAW keeps the text as text. USER_ENTERED would run a formula a bot typed in.
    const append = (values: string[]): Promise<unknown> =>
      sheets.spreadsheets.values.append({ spreadsheetId, range: `${TAB}!A1`, valueInputOption: 'RAW', requestBody: { values: [values] } })
    try {
      await append(row)
    } catch (error) {
      if (!(error instanceof Error) || !error.message.includes('Unable to parse range')) throw error
      // The tab is not there yet.
      await sheets.spreadsheets.batchUpdate({ spreadsheetId, requestBody: { requests: [{ addSheet: { properties: { title: TAB } } }] } })
      await append(COLUMNS)
      await append(row)
    }
  } catch (error) {
    log.error('spam_save_failed', error, { form })
  }
}
