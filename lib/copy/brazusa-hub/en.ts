import type { HubCopy } from './types'

// The case list and its wording are approved outside this repo: do not add detail
// to it here. Do not add claims of being registered, insured or vetted, or years,
// client counts, reviews or prices, until they are confirmed.
export const en: HubCopy = {
  lang: 'en',
  meta: {
    title: 'Brazusa | The paperwork, the phone calls, the computer',
    description:
      'Help for business owners and families in Greater Boston, in English and Portuguese. Tell us what is piling up and we get it done.',
  },
  greeting: 'Hi! I saw your website.',
  header: { otherLanguage: 'Português', otherLanguageShort: 'PT', call: 'Call' },
  hero: {
    headline: ['The paperwork,', 'the phone calls,', 'the computer.', 'Give it to us.'],
    intro:
      'You run a business, a house and a family, maybe in two countries. We take what’s piling up and get it done, in English or Portuguese.',
    seeWork: 'See what we’ve done',
    pile: ['Invoices to send', 'Letter from the city', 'Mom’s doctor, Tuesday', 'Wi-Fi is out again', 'We need a website'],
    pileLabel: 'A messy pile of to-dos that straightens out and gets checked off',
  },
  asks: {
    title: 'What’s on your plate?',
    intro: 'Tap the one that sounds like you. It opens a message to us with the words already in it.',
    items: [
      { text: 'I’m still doing invoices at night.', inMessage: true },
      { text: 'I need more clients, and I don’t have a website.', inMessage: true },
      { text: 'There’s a letter here and I don’t know what it wants.', inMessage: true },
      { text: 'My parents are in Brazil and everything goes through me.', inMessage: true },
      { text: 'I pay for things I don’t even use.', inMessage: true },
      { text: 'Nothing in this house connects to anything.', inMessage: true },
      { text: 'I have a big decision to make and no time to look into it.', inMessage: true },
      { text: 'It’s something else.', inMessage: false },
    ],
  },
  services: {
    title: 'What we take over',
    business: {
      title: 'For your business',
      items: [
        { title: 'The office side', detail: 'Scheduling, invoices and keeping track of payroll.' },
        { title: 'Your website', detail: 'Built, kept up to date, and set up on Google so people can find you.' },
        { title: 'Customer messages', detail: 'Read and answered, in English or Portuguese.' },
        { title: 'Tools that fit', detail: 'If you run on WhatsApp and a notebook, we start from there.' },
      ],
    },
    personal: {
      title: 'For you and your family',
      items: [
        { title: 'Mail, forms and bills', detail: 'We read it, tell you what it wants, and help you answer it.' },
        { title: 'Doctor appointments', detail: 'Booked and written down, with someone who speaks both languages.' },
        { title: 'Phones, TV and cameras', detail: 'Set up so they work, with passwords you can find again.' },
        { title: 'Parents and grandparents', detail: 'Here or in Brazil. One person to call, and you know what got done.' },
        { title: 'The big stuff', detail: 'A move, a trip, a big purchase. We look into it and lay out the choices.' },
      ],
    },
  },
  work: {
    title: 'Work we’ve done',
    cases: [
      {
        name: 'Brazusa Cleaning',
        summary: 'We run the office side of a cleaning company, in an app we built for it.',
        tags: ['Schedule', 'Payroll', 'Invoices', 'Client messages'],
        link: { href: '/clean', label: 'See Brazusa Cleaning' },
      },
      {
        name: 'Zyon Pro Services',
        summary: 'A website for a commercial cleaning company, so people can call the owner or ask for a quote.',
        tags: ['Website', 'Quote requests'],
        link: { href: '/zyon', label: 'See the Zyon site' },
      },
      {
        name: 'Geny and Osvaldo',
        summary: 'Two people moving back to Brazil, and everything that has to happen first.',
        tags: ['Doctors', 'Phones', 'Documents', 'Container'],
      },
    ],
  },
  how: {
    title: 'How it works',
    steps: [
      { title: 'Tell us what’s going on', detail: 'A voice note is fine. So is a photo of the letter.' },
      { title: 'We look into it first', detail: 'Then we ask you only what we couldn’t find out ourselves.' },
      { title: 'You get a plan and a price', detail: 'Before anything starts. If you say no, that’s the end of it.' },
      { title: 'We do the work and show you', detail: 'You see what got done and what’s left.' },
    ],
    payment: 'Projects are half up front and half when it’s done. Ongoing help is monthly.',
  },
  people: {
    title: 'Who you’re talking to',
    body: [
      'Charles, here in Greater Boston. Vitor and Clara work with him online.',
      'We speak English, Portuguese and Spanish. Use whichever one is easier for you.',
    ],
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
    text: 'Text us',
    whatsapp: 'Message us on WhatsApp',
    call: 'Call',
    email: 'Email us',
  },
  footer: 'Brazusa. Greater Boston, and online anywhere.',
}
