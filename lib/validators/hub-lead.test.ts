import { describe, it, expect } from 'vitest'
import { isReachable, readHubLead } from './hub-lead'

const lead = { name: ' Dana ', contact: '617-555-0142', topics: ['job', 'ai'], note: 'Sundays', channel: 'whatsapp', lang: 'en', page: '/hub' }

describe('readHubLead', () => {
  it('keeps what was typed, trimmed', () => {
    expect(readHubLead(lead)).toMatchObject({ name: 'Dana', contact: '617-555-0142', topics: ['job', 'ai'], channel: 'whatsapp' })
  })
  it('needs nothing but a phone number or an email', () => {
    expect(readHubLead({ contact: 'dana@example.com', channel: 'direct' })).toMatchObject({ name: '', topics: [], note: '' })
  })
  it.each([['no way to reach them', { ...lead, contact: '' }], ['an unknown channel', { ...lead, channel: 'fax' }], ['not an object', null]])('refuses %s', (_why, body) => {
    expect(readHubLead(body)).toBeNull()
  })
  it('drops unknown topics instead of the whole lead', () => {
    expect(readHubLead({ ...lead, topics: ['spam', 'school', 7] })?.topics).toEqual(['school'])
    expect(readHubLead({ ...lead, topics: 'school' })?.topics).toEqual([])
  })
  it('cuts text that is far too long and flattens line breaks where one line is expected', () => {
    const read = readHubLead({ ...lead, name: 'Dana\r\nBcc: x', note: 'a'.repeat(9000) })
    expect(read?.name).toBe('Dana Bcc: x')
    expect(read?.note).toHaveLength(2000)
  })
})

describe('isReachable', () => {
  it.each(['617-555-0142', '+55 33 99999-0000', 'dana@example.com', 'a.b+c@mail.example.co'])('takes %s', (contact) => expect(isReachable(contact)).toBe(true))
  it.each(['', '555', 'Dana', 'dana@', 'dana@example', 'dana@example.', 'a@b.com, c@d.com'])('refuses "%s"', (contact) => expect(isReachable(contact)).toBe(false))
})
