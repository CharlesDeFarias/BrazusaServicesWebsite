import { describe, it, expect } from 'vitest'
import { readHubLead, type HubLead } from '@/lib/validators/hub-lead'
import { formatHubLead, replyAddress, visitFromHeaders } from './format-hub-lead'

const lead = readHubLead({ name: 'Dana', contact: '617-555-0142', topics: ['job', 'ai'], note: 'Sundays\nand Mondays', channel: 'whatsapp', page: '/hub', ref: 'pitch-1' }) as HubLead
const visit = { place: 'São Paulo, SP, BR', device: 'Phone', receivedAt: new Date('2026-12-28T17:05:00Z') }

describe('formatHubLead', () => {
  const { subject, text } = formatHubLead(lead, visit)
  it('says who, about what and where they want to talk in the subject', () => {
    expect(subject).toBe('Brazusa lead: Dana, my job, using AI (WhatsApp)')
  })
  it('holds the note as typed and the details of the visit', () => {
    for (const part of ['617-555-0142', 'Sundays\nand Mondays', 'pitch-1', 'São Paulo, SP, BR', 'Dec 28, 2026']) expect(text).toContain(part)
  })
  it('warns that the WhatsApp message may never have been sent', () => {
    expect(text).toContain('may not have pressed send')
    expect(formatHubLead({ ...lead, channel: 'direct' }, visit).text).not.toContain('may not have pressed send')
  })
  it('uses the phone or email in the subject when they left no name', () => {
    const { subject: unnamed, text: body } = formatHubLead({ ...lead, name: '', topics: [] }, visit)
    expect(unnamed).toBe('Brazusa lead: 617-555-0142 (WhatsApp)')
    expect(body).not.toContain('Name:')
  })
  it('leaves out lines with nothing to say', () => {
    expect(text).not.toContain('Came from')
  })
})

describe('replyAddress', () => {
  it('is their email when they gave one, and nothing for a phone number', () => {
    expect(replyAddress('dana@example.com')).toBe('dana@example.com')
    expect(replyAddress('617-555-0142')).toBeUndefined()
    expect(replyAddress('a@b.com, c@d.com')).toBeUndefined()
  })
})

describe('visitFromHeaders', () => {
  it('reads the place Vercel adds, which arrives percent-encoded', () => {
    const headers = new Headers({ 'x-vercel-ip-city': 'S%C3%A3o%20Paulo', 'x-vercel-ip-country-region': 'SP', 'x-vercel-ip-country': 'BR', 'user-agent': 'Phone' })
    expect(visitFromHeaders(headers)).toMatchObject({ place: 'São Paulo, SP, BR', device: 'Phone' })
  })
  it('survives a broken or missing place', () => {
    expect(visitFromHeaders(new Headers({ 'x-vercel-ip-city': '%E0%A4%A' })).place).toBe('%E0%A4%A')
    expect(visitFromHeaders(new Headers()).place).toBe('')
  })
})
