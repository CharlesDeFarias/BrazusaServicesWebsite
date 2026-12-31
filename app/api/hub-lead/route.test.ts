import { beforeEach, describe, it, expect, vi } from 'vitest'
import { NextRequest } from 'next/server'

const send = vi.hoisted(() => vi.fn())
vi.mock('resend', () => ({ Resend: class { emails = { send } } }))
const saveSpam = vi.hoisted(() => vi.fn())
vi.mock('@/lib/integrations/spam-log', () => ({ saveSpam }))

import { POST } from './route'

const lead = { name: 'Dana', contact: 'dana@example.com', topics: ['school'], note: 'Hi', channel: 'direct', page: '/hub' }
const post = (body: unknown): Promise<Response> =>
  POST(new NextRequest('http://localhost/api/hub-lead', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) }))

describe('POST /api/hub-lead', () => {
  beforeEach(() => {
    send.mockReset().mockResolvedValue({ data: { id: '1' }, error: null })
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  it('emails the lead, with replies going to the person', async () => {
    expect((await post(lead)).status).toBe(200)
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ subject: 'Brazusa lead: Dana, school (the site)', replyTo: 'dana@example.com' }))
  })
  it('refuses a lead nobody could answer', async () => {
    expect((await post({ ...lead, contact: '' })).status).toBe(400)
    expect((await post('not json')).status).toBe(400)
    expect(send).not.toHaveBeenCalled()
  })
  it('tells a bot that filled the hidden field it worked, saves it, and emails nobody', async () => {
    const trapped = { ...lead, website: 'http://spam.example' }
    expect((await post(trapped)).status).toBe(200)
    expect(saveSpam).toHaveBeenCalledWith('hub', trapped, expect.any(Headers))
    expect(send).not.toHaveBeenCalled()
  })
  it('says so when the email did not go out, even though Resend does not throw', async () => {
    send.mockResolvedValue({ data: null, error: { message: 'down' } })
    expect((await post(lead)).status).toBe(500)
  })
  it('keeps the person’s details out of the error log', async () => {
    send.mockResolvedValue({ data: null, error: { message: 'down' } })
    await post(lead)
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain('dana')
  })
})
