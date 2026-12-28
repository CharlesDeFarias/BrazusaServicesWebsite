import type { HubCopy } from '../types'

export const hero: HubCopy['hero'] = {
  scenes: [
    {
      tab: 'All',
      lines: ['The paperwork,', 'the phone calls,', 'the computer.'],
      pile: ['Invoices to send', 'Letter from the city', 'Mom’s doctor, Tuesday', 'Wi-Fi is out again', 'We need a website'],
    },
    {
      tab: 'Life',
      lines: ['The therapist,', 'the career,', 'the trip.'],
      pile: ['Find a therapist', 'Book that checkup', 'Do I still want this job?', 'One fun thing this month', 'Ask me on Friday if I did it'],
    },
    {
      tab: 'School',
      lines: ['The deadlines,', 'the studying,', 'the forms.'],
      pile: ['Test on Friday', 'Application due Sunday', 'Can I use AI for this?', 'Notes from three classes', 'Pick next semester’s classes'],
    },
    {
      tab: 'Family',
      lines: ['The doctors,', 'the phones,', 'the big move.'],
      pile: ['Mom’s doctor, Tuesday', 'Someone to translate', 'A phone that works there', 'What goes in the container', 'Flights for two'],
    },
    {
      tab: 'Home',
      lines: ['The mail,', 'the bills,', 'the Wi-Fi.'],
      pile: ['Letter from the city', 'Car insurance is due', 'A bill that looks wrong', 'Wi-Fi is out again', 'The password, again'],
    },
    {
      tab: 'Work',
      lines: ['The invoices,', 'the schedule,', 'the website.'],
      pile: ['Invoices to send', 'Who’s working Monday?', 'A client wants a quote', 'The insurance form', 'The website is out of date'],
    },
    {
      tab: 'AI',
      lines: ['The chatbots,', 'the settings,', 'the hype.'],
      pile: ['Which AI do I need?', 'Is this answer right?', 'Set it up on my phone', 'Is it safe to paste this?', 'Do more than Google with it'],
    },
  ],
  lastLine: 'Give it to us.',
  intro: 'You have a job, a business or a family, maybe in two countries. We’re Charles and Vitor, two real people who take what’s piling up and get it done.',
  languages: 'We speak English, Portuguese and Spanish. Any other language works too, with a translation tool in between.',
  tellUs: 'Tell us what you need',
  seeWork: 'See what we’ve done',
  scenesLabel: 'Show to-dos for',
  pileLabel: 'A messy pile of to-dos that straightens out and gets checked off',
}
