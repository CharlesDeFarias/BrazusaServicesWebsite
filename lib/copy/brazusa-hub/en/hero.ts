import type { HubCopy } from '../types'

export const hero: HubCopy['hero'] = {
  scenes: [
    {
      tab: 'All',
      lines: ['Everybody’s behind', 'on something.', 'We’ll catch you up.'],
      pile: ['Invoices to send', 'Letter from the city', 'Mom’s doctor, Tuesday', 'Wi-Fi is out again', 'We need a website'],
    },
    {
      tab: 'Life',
      lines: ['Everybody’s behind', 'on their own life.', 'We’ll catch you up.'],
      pile: ['Find a therapist', 'Book that checkup', 'Do I still want this job?', 'One fun thing this month', 'Ask me on Friday if I did it'],
    },
    {
      tab: 'School',
      lines: ['Everybody’s behind', 'on schoolwork.', 'We’ll catch you up.'],
      pile: ['Test on Friday', 'Application due Sunday', 'Can I use AI for this?', 'Notes from three classes', 'Pick next semester’s classes'],
    },
    {
      tab: 'Family',
      lines: ['Everybody’s behind', 'on family stuff.', 'We’ll catch you up.'],
      pile: ['Mom’s doctor, Tuesday', 'Someone to translate', 'A phone that works there', 'What goes in the container', 'Flights for two'],
    },
    {
      tab: 'Home',
      lines: ['Everybody’s behind', 'on the mail.', 'We’ll catch you up.'],
      pile: ['Letter from the city', 'Car insurance is due', 'A bill that looks wrong', 'Wi-Fi is out again', 'The password, again'],
    },
    {
      tab: 'Work',
      lines: ['Everybody’s behind', 'on invoices.', 'We’ll catch you up.'],
      pile: ['Invoices to send', 'Who’s working Monday?', 'A client wants a quote', 'The insurance form', 'The website is out of date'],
    },
    {
      tab: 'AI',
      lines: ['Everybody’s behind', 'on AI.', 'We’ll catch you up.'],
      pile: ['Which AI do I need?', 'Is this answer right?', 'Set it up on my phone', 'Is it safe to paste this?', 'Do more than Google with it'],
    },
  ],
  intro: 'The hours you lose and the chances that slip by usually come down to not having someone to just handle it. We’re Charles and Vitor, two real people who do.',
  languages: 'We speak English, Portuguese and Spanish. Any other language works too, with a translation tool in between.',
  tellUs: 'Tell us what you need',
  seeWork: 'See what we’ve done',
  scenesLabel: 'Show to-dos for',
  pileLabel: 'A messy pile of to-dos that straightens out and gets checked off',
}
