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
      'Help for business owners and families in Greater Boston, in English and Portuguese. Tell us what is piling up and we get it done.',
  },
  greeting: 'Hi! I saw your website.',
  header: { otherLanguage: 'Português', otherLanguageShort: 'PT', call: 'Call' },
  hero: {
    scenes: [
      {
        tab: 'All',
        lines: ['The paperwork,', 'the phone calls,', 'the computer.'],
        pile: ['Invoices to send', 'Letter from the city', 'Mom’s doctor, Tuesday', 'Wi-Fi is out again', 'We need a website'],
      },
      {
        tab: 'Work',
        lines: ['The invoices,', 'the schedule,', 'the website.'],
        pile: ['Invoices to send', 'Who’s working Monday?', 'A client wants a quote', 'The insurance form', 'The website is out of date'],
      },
      {
        tab: 'Home',
        lines: ['The mail,', 'the bills,', 'the Wi-Fi.'],
        pile: ['Letter from the city', 'Car insurance is due', 'A bill that looks wrong', 'Wi-Fi is out again', 'The password, again'],
      },
      {
        tab: 'Family',
        lines: ['The doctors,', 'the phones,', 'the big move.'],
        pile: ['Mom’s doctor, Tuesday', 'Someone to translate', 'A phone that works there', 'What goes in the container', 'Flights for two'],
      },
    ],
    lastLine: 'Give it to us.',
    intro:
      'You run a business, a house and a family, maybe in two countries. We take what’s piling up and get it done, in English or Portuguese.',
    seeWork: 'See what we’ve done',
    scenesLabel: 'Show to-dos for',
    pileLabel: 'A messy pile of to-dos that straightens out and gets checked off',
  },
  asks: {
    title: 'What’s on your plate?',
    intro: 'Tap the one that sounds like you and see what we’d do.',
    send: 'Send us this one',
    items: [
      {
        text: 'I’m still doing invoices at night.',
        inMessage: true,
        steps: [
          'Show us how you do it now, even if it’s photos of a notebook.',
          'We write up the invoices and send them the way your clients are used to.',
          'We keep track of who paid and who needs a reminder.',
        ],
      },
      {
        text: 'I need more clients, and I don’t have a website.',
        inMessage: true,
        steps: [
          'Tell us what you do and where you work. A voice note is enough.',
          'We write it, design it and put it online.',
          'We set it up on Google, so people nearby can find you and call.',
        ],
      },
      {
        text: 'There’s a letter here and I don’t know what it wants.',
        inMessage: true,
        steps: [
          'Send us a photo of it.',
          'We tell you what it says, what it wants and by when.',
          'We help you answer it. If it needs a lawyer or an accountant, we say so.',
        ],
      },
      {
        text: 'My parents are in Brazil and everything goes through me.',
        inMessage: true,
        steps: [
          'We make one list: doctors, bills, phones, who to call.',
          'We book, call and follow up, in Portuguese.',
          'You get a note about what got done, so it stops going through you.',
        ],
      },
      {
        text: 'I pay for things I don’t even use.',
        inMessage: true,
        steps: [
          'We go through your subscriptions and monthly bills with you.',
          'You get a list: keep, cancel, or find cheaper.',
          'You decide, and we help you cancel.',
        ],
      },
      {
        text: 'Nothing in this house connects to anything.',
        inMessage: true,
        steps: [
          'Tell us what you have. Photos of the boxes and cables help.',
          'We get the Wi-Fi, the TV, the printer and the phones working together.',
          'You get the passwords written down somewhere you can find them.',
        ],
      },
      {
        text: 'I have a big decision to make and no time to look into it.',
        inMessage: true,
        steps: [
          'Tell us what you’re deciding and what worries you about it.',
          'We look into prices, rules, reviews and what could go wrong.',
          'You get one page with the choices side by side. You pick.',
        ],
      },
      { text: 'It’s something else.', inMessage: false, steps: [] },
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
        name: 'A business owner, off the clock',
        summary: 'He runs crews all day. The mail at home doesn’t wait for him.',
        done: [
          'Mail opened, sorted and scanned',
          'House bills and due dates watched',
          'Car insurance letters caught and dealt with',
          'Tax letters read and explained',
          'Electric and gas discounts looked up',
          'Home internet plan picked out',
        ],
      },
      {
        name: 'A couple’s move back to Brazil',
        summary: 'Two people, two countries, and a lot that had to happen first.',
        done: [
          'Doctors booked, with someone along who speaks both languages',
          'Papers signed and notarized',
          'Phones and TV set up',
          'Everything for the container on one list',
          'Cars sold, accounts cleaned up',
          'Flights and travel day planned',
        ],
      },
      {
        name: 'Brazusa Cleaning',
        summary: 'We run the office side of a cleaning company, in an app we built for it.',
        done: [
          'The next day’s cleaning lists',
          'Payroll drafted from clock-in messages',
          'Invoices sent and followed up',
          'Client messages answered',
          'Insurance and state paperwork',
          'A website with a quote form',
        ],
        link: { href: '/clean', label: 'See Brazusa Cleaning' },
      },
      {
        name: 'Zyon Pro Services',
        summary: 'A commercial cleaning company that needed somewhere to send people.',
        done: [
          'Website written, designed and built',
          'A button to call and a form for quotes',
          'Its own web address',
          'Set up so Google can find it',
        ],
        link: { href: '/zyon', label: 'See the Zyon site' },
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
