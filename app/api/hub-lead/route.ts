import { NextRequest, NextResponse } from 'next/server'
import { visitFromHeaders } from '@/lib/helpers/format-hub-lead'
import { log } from '@/lib/helpers/logger'
import { sendHubLead } from '@/lib/integrations/hub-lead-email'
import { saveSpam } from '@/lib/integrations/spam-log'
import { readHubLead } from '@/lib/validators/hub-lead'

export async function POST(request: NextRequest): Promise<NextResponse> {
  const body: unknown = await request.json().catch(() => null)

  // Hidden field people never see. A bot that fills it is told it worked, and what it sent is saved as spam, with no email.
  const trap = body && typeof body === 'object' ? (body as Record<string, unknown>).website : ''
  if (typeof trap === 'string' && trap.trim()) {
    await saveSpam('hub', body, request.headers)
    return NextResponse.json({ success: true })
  }

  const lead = readHubLead(body)
  if (!lead) return NextResponse.json({ success: false, error: 'A phone number or an email is needed' }, { status: 400 })

  try {
    await sendHubLead(lead, visitFromHeaders(request.headers))
    return NextResponse.json({ success: true })
  } catch (error) {
    log.error('hub_lead_failed', error, { channel: lead.channel })
    return NextResponse.json({ success: false, error: 'Not sent' }, { status: 500 })
  }
}
