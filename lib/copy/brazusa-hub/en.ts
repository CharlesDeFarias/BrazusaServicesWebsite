import { asks } from './en/asks'
import { drawer } from './en/drawer'
import { hero } from './en/hero'
import { more } from './en/more'
import { pitch } from './en/pitch'
import { work } from './en/work'
import type { HubCopy } from './types'

// Charles approved the case list on 12/28/2026. People in it are never named:
// do not add names or personal detail. Do not add claims of being registered,
// insured or vetted, or years, client counts, reviews or prices, until they are
// confirmed.
export const en: HubCopy = {
  lang: 'en',
  meta: {
    title: 'Brazusa | The paperwork, the phone calls, the computer',
    description:
      'Help for business owners, office workers, students and families, in Greater Boston and online. In English, Portuguese and Spanish.',
  },
  greeting: 'Hi! I saw your website.',
  header: { otherLanguage: 'Português', otherLanguageShort: 'PT', contact: 'Contact us' },
  hero,
  asks,
  work,
  drawer,
  ...pitch,
  ...more,
  how: {
    title: 'How it works',
    steps: [
      { title: 'Tell us what’s going on', detail: 'A voice note is fine. So is a photo of the letter.' },
      { title: 'We look into it first', detail: 'Then we ask you only what we couldn’t find out ourselves.' },
      { title: 'You get a plan and a price', detail: 'Before anything starts. If you say no, that’s the end of it.' },
      { title: 'We do the work and show you', detail: 'You see what got done and what’s left.' },
    ],
    ways: [
      { title: 'One thing', detail: 'A letter, a form, a phone call.' },
      { title: 'A project', detail: 'A website, a move, a mess that needs sorting.' },
      { title: 'Every month', detail: 'Invoices, mail, scheduling, your calendar.' },
    ],
    payment: 'Projects are half up front and half when it’s done. Ongoing help is monthly.',
  },
  doors: {
    title: 'Here for cleaning?',
    items: [
      { href: '/clean', name: 'Brazusa Cleaning', detail: 'Homes, rentals, offices and buildings' },
      { href: '/zyon', name: 'Zyon Pro Services', detail: 'Commercial spaces and events' },
    ],
    other: 'Painting, tile, or something else at the house? Ask us. If we know somebody good, we’ll tell you.',
  },
  contact: {
    title: 'What’s first?',
    body: 'Send one thing. We’ll write back and take it from there.',
    whatsapp: 'Message us on WhatsApp',
    call: 'Call',
  },
  footer: 'Brazusa. Greater Boston, and online anywhere.',
}
