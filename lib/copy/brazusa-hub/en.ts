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
    title: 'Brazusa Services | Everybody’s behind on something',
    description:
      'Help for business owners, office workers, students and families, in Greater Boston and online. In English, Portuguese and Spanish.',
  },
  greeting: 'Hi! I saw your website.',
  header: { language: 'Language', contact: 'Contact us', theme: 'Change the colors' },
  nav: {
    label: 'Page sections',
    items: {
      plate: 'On your plate',
      ai: 'More than AI',
      us: 'Who we are',
      work: 'Our work',
      ideas: 'Everything else',
      job: 'Your job',
      school: 'School',
      creative: 'Creative',
      how: 'How it works',
      faq: 'Questions',
      services: 'Services',
    },
  },
  places: {
    life: 'More for your life',
    school: 'How we help with school',
    family: 'More for your family',
    home: 'More for your home',
    business: 'More for your business',
    job: 'How we help at work',
    creative: 'How we help with creative work',
    ai: 'How we use AI',
    other: 'See the long list',
  },
  picks: {
    title: 'Your list',
    add: 'Add to my list',
    send: 'Send us these',
    sendOne: 'Send us this one',
    clear: 'Clear',
    note: 'I picked:',
    case: 'See one we’ve done',
    all: 'Show all',
    less: 'Show fewer',
    more: 'Tell me more',
    remove: 'Take off the list',
    browse: 'Pick from the long list',
  },
  media: {
    video: 'The explainer video goes here',
    videoNote: 'About 90 seconds: who we are and how it works.',
    title: 'Rather listen?',
    audio: 'A spoken version of this page goes here. One short part per section, in each language.',
    part: 'Audio goes here',
  },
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
    title: 'Services like cleaning',
    intro: 'Companies we work with. Tap one to see its page.',
    items: [
      { href: '/clean', name: 'Brazusa Cleaning', detail: 'Homes, rentals, offices and buildings' },
      { href: '/zyon', name: 'Zyon Pro Services', detail: 'Commercial spaces and events' },
    ],
    soonTitle: 'Coming soon',
    soon: ['Painting', 'Construction and remodeling', 'Health and beauty clinics', 'Art and wellness studios'],
    other: 'Painting, tile, or something else at the house? Ask us. If we know somebody good, we’ll tell you.',
  },
  contact: {
    title: 'What’s first?',
    body: 'Send one thing, any time of day. We’ll write back and take it from there.',
    whatsapp: 'Message us on WhatsApp',
    call: 'Call',
  },
  footer: 'Brazusa Services. Greater Boston, and online anywhere.',
}
