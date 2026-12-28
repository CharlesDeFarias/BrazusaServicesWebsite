import type { HubCopy } from '../types'

// The long list people pick from, and the questions. These are things we can do,
// not things we have done, so the page says so. Do not add legal, immigration,
// tax, benefits or medical advice, or handling anyone's money or passwords.
export const more: Pick<HubCopy, 'ideas' | 'faq'> = {
  ideas: {
    title: 'And everything else you could hand us',
    intro: 'Some of this we do every week, some we’d love to do for you. Tap everything that applies and we’ll tell you where we’d start.',
    groups: [
      {
        name: 'Your life',
        topic: 'life',
        items: ['Finding a therapist', 'Finding a doctor', 'A career change', 'Planning a trip', 'Goals you can keep', 'Someone to keep you on track', 'More fun on the calendar', 'The book or game in your head', 'A routine that fits you', 'A big decision'],
        reply: 'For your life, one conversation first: what you want more of, and what keeps getting in the way. You’d leave with a short plan and someone checking in on it.',
      },
      {
        name: 'School',
        topic: 'school',
        items: ['A test coming up', 'A study plan', 'Using AI without cheating', 'Applying to college', 'Picking classes', 'A presentation', 'Going back to school'],
        reply: 'For school, send the syllabus and whatever got graded last. We’d build practice around what went wrong.',
      },
      {
        name: 'Your family',
        topic: 'family',
        items: ['Doctor appointments', 'Someone along to translate', 'Parents in another country', 'A move', 'Photos scanned and sorted', 'Albums, printed or online', 'Phones for the grandparents'],
        reply: 'For the family, tell us who it’s for and who should hear from us. We’d make one list everyone can see, then start calling.',
      },
      {
        name: 'Your home',
        topic: 'home',
        items: ['Mail and bills', 'Subscriptions you don’t use', 'Internet and phone plans', 'Wi-Fi, TV and cameras', 'Old papers scanned', 'Selling a car', 'A big purchase', 'Letters from the insurance'],
        reply: 'For the house, send photos of the pile. We’d sort it into what’s urgent, what can wait and what’s trash.',
      },
      {
        name: 'Your business',
        topic: 'business',
        items: ['Invoices and who still owes you', 'Schedules and daily lists', 'Hours for payroll', 'Job ads and interviews', 'Customer messages', 'A website or online shop', 'Showing up on Google', 'State paperwork', 'Getting ready for the accountant', 'Dropping software you overpay for'],
        reply: 'For the business, show us how you do it today, even if it’s a notebook. We’d take over one weekly job first, so you feel the difference before handing us more.',
      },
      {
        name: 'Your job',
        topic: 'job',
        items: ['Spreadsheets', 'A report you make every week', 'Inbox and calendar', 'Learning the tools you already have', 'A small tool of your own', 'Resume and LinkedIn', 'Looking for a job', 'Working remotely for the first time'],
        reply: 'For your job, tell us which part of the week you dread and what your company allows. We’d start with that part, using no company files.',
      },
      {
        name: 'Your creative work',
        topic: 'creative',
        items: ['A story that’s stuck', 'A game idea', 'Songs or videos', 'Too many notes, no order', 'Someone to think out loud with', 'Research for a scene', 'A plan to finish it'],
        reply: 'For something creative, tell us the idea the way you’d tell a friend. We’d ask questions, write it all down, and you’d leave with the next step.',
      },
      {
        name: 'AI',
        topic: 'ai',
        items: ['Getting started with AI', 'Which one to pay for', 'Setting it up on your phone', 'An AI assistant for your business', 'A chore it could do every week', 'Checking what it told you', 'Keeping private things private'],
        reply: 'For AI, tell us one thing you did this week that felt slow. We’d do it with you once, with AI, and you’d see right away if it’s worth it.',
      },
    ],
    replyTitle: 'Here’s where we’d start',
    send: 'Send us these',
    clear: 'Clear',
    note: 'I picked',
  },
  faq: {
    title: 'Questions people ask',
    items: [
      { title: 'Is my thing too small?', detail: 'No. One letter or one phone call is a good way to try us.' },
      { title: 'What does it cost?', detail: 'It depends on the job, so we look first. You get a price before anything starts, and if you say no, that’s the end of it.' },
      { title: 'Who does the work?', detail: 'Charles, Vitor and Clara. If someone else is going to see your things, we tell you first.' },
      { title: 'Isn’t this just AI?', detail: 'No. AI can’t sit with you at the bank or notice you sound tired. We do the work and use AI where it saves time, the way an accountant uses a calculator.' },
      { title: 'When can I reach you?', detail: 'Any time. We answer 24/7, every day of the year.' },
      { title: 'Do you put my private things into AI?', detail: 'Only when it helps with your work. If you’d rather we didn’t, tell us and we’ll do that part by hand.' },
      { title: 'Can you help if my company has strict rules?', detail: 'Yes. We work without its files, logins or screenshots. If it doesn’t allow outside help at all, we can still take care of things at home.' },
      { title: 'I don’t speak English well. Is that a problem?', detail: 'No. We speak Portuguese and Spanish too. For other languages we use AI to translate, and for steady work we can look for someone who speaks yours.' },
      { title: 'Do you come to my house?', detail: 'Charles does, around Greater Boston. Everything else we do by phone, WhatsApp or video.' },
      { title: 'What don’t you do?', detail: 'We’re not lawyers, accountants or doctors, and we don’t give immigration advice. We don’t hold your money. We can get your papers ready and help you find the right person.' },
    ],
    other: 'Ask something else',
  },
}
