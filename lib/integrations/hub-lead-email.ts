import { Resend } from 'resend'
import { brazusaCleaningConfig } from '@/lib/clients/brazusa-cleaning'
import { formatHubLead, replyAddress, type HubVisit } from '@/lib/helpers/format-hub-lead'
import type { HubLead } from '@/lib/validators/hub-lead'

/** Emails a lead from the hub page to the inbox that already gets the quote requests. */
export async function sendHubLead(lead: HubLead, visit: HubVisit): Promise<void> {
  const { subject, text } = formatHubLead(lead, visit)
  const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: 'Brazusa <hello@brazusa.com>',
    to: brazusaCleaningConfig.notificationEmail,
    replyTo: replyAddress(lead.contact),
    subject,
    text,
  })
  // Resend returns a failed send instead of throwing it.
  if (error) throw new Error(`Resend: ${error.message}`)
}
