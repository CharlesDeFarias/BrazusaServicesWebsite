import type { HubCopy } from '../types'

// Why it works, who does it, and the three kinds of help that need explaining.
// Facts about Charles and Vitor were checked against Charles's records on
// 12/28/2026. Do not add job titles, results, hours saved or prices.
export const pitch: Pick<HubCopy, 'why' | 'us' | 'ai' | 'job' | 'school' | 'creative'> = {
  why: {
    title: 'More than an assistant',
    body: 'An assistant has two hands and so many hours in a day. With us you get a small team of real people, and whatever tool the job calls for.',
    reasons: [
      { title: 'One of us can show up', detail: 'Charles doesn’t work a nine to five. He can sit at your kitchen table on a Tuesday, or spend a whole day on one problem.' },
      { title: 'One of us keeps it moving', detail: 'Vitor works online from Brazil and stays on top of the daily things. If a job needs more hands, we bring in someone who fits.' },
      { title: 'We start where you are', detail: 'A notebook, WhatsApp, a drawer full of mail. You don’t have to change how you do things for us to begin. We work your way first, then make it better a step at a time.' },
      { title: 'We use the right tool for each job', detail: 'Sometimes that’s a phone call, a spreadsheet or a drive across town. Sometimes it’s an app we built, or AI. A person decides, and a person checks the result.' },
    ],
    close: 'That’s how a small team can take on this much, for less than hiring someone full time.',
  },
  us: {
    title: 'Charles and Vitor',
    body: [
      'We’re partners, and we’ve worked together since January 2023. Charles is in Greater Boston and can show up in person. Vitor is in Brazil and keeps everything moving online.',
      'We were building things before AI. Charles wrote software at Wayfair, then ran the operations of a cleaning company. Vitor comes from programming and data, and built the database that company runs on.',
    ],
    languages: 'Between us we speak English, Portuguese and Spanish. You speak something else? We use AI to translate, and when the work is steady we can bring in someone who speaks your language.',
    hours: 'We answer 24/7, every day of the year.',
    privacy: 'What you hand us stays yours. Only the people working on it see it.',
    team: 'Our team grew this year. Clara, Vitor’s sister, makes sure each day’s jobs are checked and closed out, and we plan to keep growing.',
    photo: 'A photo of the two of us goes here',
  },
  ai: {
    title: 'People do the work. AI is just one of our tools.',
    body: 'A person reads your message, does the thinking and checks everything before you see it. AI sits in the toolbox, next to the phone and the spreadsheet.',
    turn: 'Everyone says it will change the world, and you’re still asking it things you could ask Google. We stand in between: you say what you need in plain words, and we get the good out of it for you.',
    before: 'This company was the plan before AI. The idea was always a small team of good people in different countries, paid and treated well, with real work in front of them instead of hours to fill. That’s how good help stays affordable. It’s still the plan, and AI is one more tool in their hands.',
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
      { title: 'We start where the student is', detail: 'Maybe AI is doing most of the homework right now. No lecture. We start from there and hand a little more back to them each week, until they can do it and know they can.' },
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
  creative: {
    title: 'Stuck on the thing you’re making?',
    body: 'For writers, game makers, musicians, video people, anyone with a project living in their head. Talk it through with us and leave with more than you came in with.',
    fan: 'Charles isn’t an author or a producer. He takes your idea seriously, gets curious, and asks what your audience would ask.',
    items: [
      { title: 'You talk, we catch it', detail: 'Ideas show up at bad times. Send them as voice notes, and they land in one place, in your own words.' },
      { title: 'We push on the idea', detail: 'Why does she stay? Why didn’t they just leave? You find the holes before your audience does.' },
      { title: 'We keep the whole thing straight', detail: 'Names, places, rules, what happened when. If a new idea breaks an old one, we tell you.' },
      { title: 'We look things up', detail: 'How that job really works, what that place was like, who already tried something close.' },
      { title: 'We help you finish', detail: 'One next step small enough for this week, and someone asking how it went.' },
    ],
    rule: 'It stays your work. We don’t post it, share it or put our name on it.',
    send: 'Tell us what you’re making',
    ask: 'I’m working on something creative.',
  },
}
