import type { HubCopy } from '../types'
import { mixedScene } from '../helpers/mixed-scene'

// Eight lines per tab. A small screen shows fewer until someone asks for the rest (hub.css).
// `to` is a finished case in work.ts. Keep each line short enough for one row on a phone.
const scenes: HubCopy['hero']['scenes'] = [
  {
    tab: 'Life',
    topic: 'life',
    lines: ['Everybody’s behind', 'on their own life.', 'We’ll catch you up.'],
    pile: [
      { text: 'Find a therapist', detail: 'We look up who takes your insurance and has openings. You choose.' },
      { text: 'Book that checkup', detail: 'We call, find a time that works and put it on your calendar.' },
      { text: 'Do I still want this job?', detail: 'We lay your options side by side, so it isn’t all in your head.' },
      { text: 'One fun thing this month', detail: 'Tell us what you like. We find it, book it and remind you.' },
      { text: 'Ask me on Friday if I did it', detail: 'We will. On Friday.' },
      { text: 'Plan the trip', detail: 'Dates, flights and places to stay, on one page.' },
      { text: 'That goal from January', detail: 'We cut it into small steps and check in on each one.' },
      { text: 'Make a big decision', detail: 'Prices, rules and what could go wrong, on one page. You pick.' },
    ],
  },
  {
    tab: 'School',
    topic: 'school',
    lines: ['Everybody’s behind', 'on schoolwork.', 'We’ll catch you up.'],
    pile: [
      { text: 'Test on Friday', detail: 'We turn the old quizzes into new practice.', to: 'students' },
      { text: 'Application due Sunday', detail: 'Every form and document on one list, so nothing is missing.' },
      { text: 'Can I use AI for this?', detail: 'We check the class rules first, then show you what’s allowed.' },
      { text: 'Notes from three classes', detail: 'They become a quiz game.', to: 'students' },
      { text: 'Pick next semester’s classes', detail: 'What’s required, what fits your week and what can wait.' },
      { text: 'Slides for Tuesday', detail: 'We help it look good, and you practice out loud with us.', to: 'students' },
      { text: 'All these deadlines', detail: 'One list, with reminders.', to: 'students' },
      { text: 'Excel makes no sense', detail: 'One formula at a time, until it does.', to: 'students' },
    ],
  },
  {
    tab: 'Family',
    topic: 'family',
    lines: ['Everybody’s behind', 'on family stuff.', 'We’ll catch you up.'],
    pile: [
      { text: 'Mom’s doctor, Tuesday', detail: 'We book it, write the questions down and can come along.', to: 'move' },
      { text: 'Someone to translate', detail: 'In person near Boston, or on the phone.', to: 'move' },
      { text: 'A phone that works there', detail: 'We compare phones and plans, and help you set it up.', to: 'move' },
      { text: 'What goes in the container', detail: 'One list, from the sofa to the paperwork.', to: 'move' },
      { text: 'Flights for two', detail: 'Prices compared, bags included.', to: 'move' },
      { text: 'Boxes of old photos', detail: 'Scanned, sorted and easy to find.', to: 'photos' },
      { text: 'Papers for the notary', detail: 'We get them ready and set the time.', to: 'move' },
      { text: 'Who’s calling Dad back?', detail: 'We are, and you get a note about it.' },
    ],
  },
  {
    tab: 'Home',
    topic: 'home',
    lines: ['Everybody’s behind', 'on the mail.', 'We’ll catch you up.'],
    pile: [
      { text: 'Letter from the city', detail: 'Send a photo. We tell you what it wants and by when.', to: 'owner' },
      { text: 'Car insurance is due', detail: 'We watch the date and tell you before it passes.', to: 'owner' },
      { text: 'A bill that looks wrong', detail: 'We read it, then help you call and ask.', to: 'owner' },
      { text: 'Wi-Fi is out again', detail: 'We walk you through it, or come by if you’re close.' },
      { text: 'The password, again', detail: 'We help you set up one safe place for all of them.' },
      { text: 'Subscriptions nobody uses', detail: 'Keep, cancel or find cheaper. You decide.' },
      { text: 'Cheaper internet', detail: 'We compare the plans where you live.', to: 'owner' },
      { text: 'That drawer of papers', detail: 'Scanned, named and easy to search.', to: 'owner' },
    ],
  },
  {
    tab: 'Work',
    topic: 'business',
    lines: ['Everybody’s behind', 'on invoices.', 'We’ll catch you up.'],
    pile: [
      { text: 'Invoices to send', detail: 'We write them, send them and keep track of who paid.', to: 'cleaning' },
      { text: 'Who’s working Monday?', detail: 'Everybody gets the list the day before.', to: 'cleaning' },
      { text: 'A client wants a quote', detail: 'You tell us the price. We write it up and send it.' },
      { text: 'The insurance form', detail: 'We fill in what we can and ask you the rest.' },
      { text: 'The website is out of date', detail: 'New words, new look, back online.', to: 'zyon' },
      { text: 'Hire two people', detail: 'The ad, the calls, the interviews and the trial day.', to: 'cleaning' },
      { text: 'Hours for payroll', detail: 'Added up every week, ready to pay.', to: 'cleaning' },
      { text: 'A dashboard I’ll really use', detail: 'We build one page with only what you need on it.', to: 'cleaning' },
    ],
  },
  {
    tab: 'AI',
    topic: 'ai',
    lines: ['Everybody’s behind', 'on AI.', 'We’ll catch you up.'],
    pile: [
      { text: 'Which AI do I need?', detail: 'Often one is enough. We tell you which.' },
      { text: 'Is this answer right?', detail: 'We check it against the source.' },
      { text: 'Set it up on my phone', detail: 'Together, with your own kind of work.' },
      { text: 'Is it safe to paste this?', detail: 'We tell you what should stay out.' },
      { text: 'Do more than Google with it', detail: 'Bring one real chore. We do it with you.' },
      { text: 'Turn voice notes into text', detail: 'We built a tool for that, in three languages.' },
      { text: 'A chore it does every week', detail: 'We set it up, and a person checks what comes out.' },
      { text: 'Is it worth paying for?', detail: 'We look at how you’d use it before you pay.' },
    ],
  },
]

export const hero: HubCopy['hero'] = {
  scenes: [mixedScene('All', ['Everybody’s behind', 'on something.', 'We’ll catch you up.'], scenes), ...scenes],
  intro: 'The hours you lose and the chances that slip by usually come down to not having someone to just handle it. We’re Charles and Vitor, two real people who do.',
  languages: 'We speak English, Portuguese and Spanish. Any other language works too, with a translation tool in between.',
  tellUs: 'Tell us what you need',
  seeWork: 'See what we’ve done',
  scenesLabel: 'Show to-dos for',
  hint: 'Tick a box to add it to your list. Tap the words to see what we’d do.',
}
