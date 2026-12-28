import type { HubCopy } from '../types'

// Why it works, who does it, and the three kinds of help that need explaining.
// Facts about Charles and Vitor were checked against Charles's records on
// 12/28/2026. Do not add job titles, results, hours saved or prices.
export const pitch: Pick<HubCopy, 'why' | 'us' | 'ai' | 'job' | 'school'> = {
  why: {
    title: 'More than an assistant',
    body: 'An assistant has two hands and so many hours in a day. With us you get two people, the tools they’ve built, and AI doing the slow parts.',
    reasons: [
      { title: 'One of us can show up', detail: 'Charles doesn’t work a nine to five. He can sit at your kitchen table on a Tuesday, or spend a whole day on one problem.' },
      { title: 'One of us keeps it moving', detail: 'Vitor works online from Brazil and stays on top of the daily things. If a job needs more hands, we bring in someone who fits.' },
      { title: 'AI does the slow parts', detail: 'Reading, sorting, comparing, first drafts. Then a person checks it before it gets to you.' },
    ],
    close: 'That’s how two people can take on this much, for less than hiring someone full time.',
  },
  us: {
    title: 'Who you’re talking to',
    people: [
      {
        name: 'Charles',
        role: 'Greater Boston, in person and online',
        body: [
          'I read your message, plan the work, and I’m who you call if something’s wrong.',
          'I wrote software at Wayfair, then ran the operations of a cleaning company. So I’ve built the tools, and I’ve also been the person stuck using them.',
        ],
        languages: 'English, Portuguese, Spanish',
        photo: 'Charles’s photo goes here',
      },
      {
        name: 'Vitor',
        role: 'Brazil, online',
        body: [
          'My partner in this. We’ve worked together since January 2023, and most of what you see here we built between the two of us.',
          'He comes from programming and data. He built the database a whole company runs on, and he keeps its schedules, invoices and client messages moving.',
        ],
        languages: 'Portuguese, English',
        photo: 'Vitor’s photo goes here',
      },
    ],
    more: 'Clara works with us online too.',
    language: 'You speak something else? That works too. We use AI to translate, and when the work is steady we can bring in someone who speaks your language.',
    privacy: 'What you hand us stays yours. Only the people working on it see it.',
    hours: 'Hours we answer go here',
  },
  ai: {
    title: 'You don’t have to figure out AI. We did.',
    body: 'Think of us as the people in between. You say what you need in plain words, we deal with the AI, and you get something you can use.',
    items: [
      { title: 'We use it for you', detail: 'Send a voice note. We pick the right tool, do the work and check what comes back.' },
      { title: 'We set it up with you', detail: 'On your own phone or computer, with your own kind of work. You leave knowing what to ask it.' },
      { title: 'We build with it', detail: 'A website, a small app, a spreadsheet that fills itself in. We made these before AI, and now we make them faster.' },
      { title: 'We tell you when not to', detail: 'Some things shouldn’t go into an AI, and sometimes it’s wrong and sounds sure. We know where to look.' },
    ],
    builtTitle: 'Things we’ve built and use',
    built: [
      'The app a cleaning company runs its days on',
      'A database for its jobs, crews and invoices',
      'A tool that turns voice notes into text, in three languages',
      'A scanner that makes old papers searchable',
      'An app for sorting over 30,000 of our own family photos',
      'Websites, this one included',
    ],
    send: 'Ask us about AI',
    ask: 'I’d like help with AI.',
  },
  job: {
    title: 'Too much on your desk?',
    body: 'You run a site, a team, or a system nobody else understands, and it follows you home. We can take a lot of that off you without seeing anything your company owns.',
    ruleTitle: 'Your company’s rules come first',
    rule: 'No company files, no logins, no screenshots. If there are rules about outside help or AI, we follow them.',
    items: [
      { title: 'We look things up', detail: 'Vendors, rules, prices, how other people solved it. All from public sources.' },
      { title: 'We teach you the tools you already have', detail: 'Excel, Outlook, the shortcuts nobody showed you. We practice on made-up numbers.' },
      { title: 'We help you make your own', detail: 'A checklist, a template, a small tool that does the boring part. You build it with us beside you, so it’s yours.' },
      { title: 'We take the rest of your life', detail: 'Appointments, bills, the car, the trip. None of that is your company’s business.' },
    ],
    inside: 'If your company wants to hire us, we can work with the real files too, with whatever access and limits it sets.',
    send: 'Tell us about your job',
    ask: 'I have too much on my desk.',
  },
  school: {
    title: 'Students use AI anyway. We teach them to learn with it.',
    body: 'Any level, from grade school to going back at fifty.',
    quote: 'Ask the coach to spot you, not to lift the weight for you.',
    quoteBy: 'Charles, to a student this fall',
    items: [
      { title: 'Practice from their own mistakes', detail: 'Send the old quizzes. We make new problems out of what went wrong.' },
      { title: 'The practice final, on paper first', detail: 'New numbers, and no peeking at the answers until they’ve tried.' },
      { title: 'AI that explains', detail: 'They ask it about the question they missed. Not for the answer to the one that’s due.' },
      { title: 'Class notes as a quiz game', detail: 'The ones they get wrong come up first.' },
      { title: 'One topic a day', detail: 'A plan that ends the night before the test, with time left to sleep.' },
      { title: 'Said out loud', detail: 'Slides, one index card, and a run-through before they stand up in class.' },
    ],
    rule: 'They do their own work, and we follow each class’s rules on AI.',
    send: 'Tell us about the student',
    ask: 'I’d like help with school.',
  },
}
