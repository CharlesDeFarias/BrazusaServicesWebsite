import { describe, it, expect } from 'vitest'
import { readHubLead } from './hub-lead'

const lead = { name: ' Dana ', contact: '617-555-0142', topic: 'job', note: 'Sundays', channel: 'whatsapp', lang: 'en', page: '/hub' }

describe('readHubLead', () => {
  it('keeps what was typed, trimmed', () => {
    expect(readHubLead(lead)).toMatchObject({ name: 'Dana', contact: '617-555-0142', topic: 'job', channel: 'whatsapp' })
  })
  it.each([['no name', { ...lead, name: '  ' }], ['no way to reach them', { ...lead, contact: '' }], ['an unknown channel', { ...lead, channel: 'fax' }], ['not an object', null]])('refuses %s', (_why, body) => {
    expect(readHubLead(body)).toBeNull()
  })
  it('takes a lead with no topic and no note, because a name and a number are enough to call back', () => {
    expect(readHubLead({ name: 'Dana', contact: 'a@example.com', channel: 'email' })).toMatchObject({ topic: '', note: '' })
  })
  it('drops an unknown topic instead of the whole lead', () => {
    expect(readHubLead({ ...lead, topic: 'spam' })?.topic).toBe('')
  })
  it('cuts text that is far too long and flattens line breaks where one line is expected', () => {
    const read = readHubLead({ ...lead, name: 'Dana\r\nBcc: x', note: 'a'.repeat(9000) })
    expect(read?.name).toBe('Dana Bcc: x')
    expect(read?.note).toHaveLength(2000)
  })
})
