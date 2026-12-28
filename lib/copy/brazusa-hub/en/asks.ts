import type { HubCopy } from '../types'

export const asks: HubCopy['asks'] = {
  title: 'What’s on your plate?',
  intro: 'Tap the one that sounds like you and see what we’d do.',
  send: 'Send us this one',
  items: [
    {
      text: 'I’m still doing invoices at night.',
      topic: 'business',
      inMessage: true,
      steps: [
        'Show us how you do it now, even if it’s photos of a notebook.',
        'We write up the invoices and send them the way your clients are used to.',
        'We keep track of who paid and who needs a reminder.',
      ],
    },
    {
      text: 'I need more clients, and I don’t have a website.',
      topic: 'business',
      inMessage: true,
      steps: [
        'Tell us what you do and where you work. A voice note is enough.',
        'We write it, design it and put it online.',
        'We set it up on Google, so people nearby can find you and call.',
      ],
    },
    {
      text: 'Everyone talks about AI and I don’t know where to start.',
      topic: 'ai',
      inMessage: true,
      steps: [
        'Tell us what fills your day. We find the two or three places it would help.',
        'We use it for you, or set it up and show you.',
        'You get the result, checked by a person.',
      ],
    },
    {
      text: 'I spend my Sundays catching up on work.',
      topic: 'job',
      inMessage: true,
      steps: [
        'Show us what eats the time: email, reports, the calendar, the follow-ups.',
        'We take the parts you can hand off, by your company’s rules.',
        'You get a short list every week: done, waiting, needs you.',
      ],
    },
    {
      text: 'There’s a letter here and I don’t know what it wants.',
      topic: 'home',
      inMessage: true,
      steps: [
        'Send us a photo of it.',
        'We tell you what it says, what it wants and by when.',
        'We help you answer it. If it needs a lawyer or an accountant, we say so.',
      ],
    },
    {
      text: 'My kid wants to go to college and I don’t know where to start.',
      topic: 'school',
      inMessage: true,
      steps: [
        'Send us the list of schools, if there is one yet.',
        'We put every deadline, form and document in one place.',
        'Your kid writes the essays. We keep the rest on track.',
      ],
    },
    {
      text: 'My parents are in Brazil and everything goes through me.',
      topic: 'family',
      inMessage: true,
      steps: [
        'We make one list: doctors, bills, phones, who to call.',
        'We book, call and follow up, in Portuguese.',
        'You get a note about what got done, so it stops going through you.',
      ],
    },
    {
      text: 'I pay for things I don’t even use.',
      topic: 'home',
      inMessage: true,
      steps: [
        'We go through your subscriptions and monthly bills with you.',
        'You get a list: keep, cancel, or find cheaper.',
        'You decide, and we help you cancel.',
      ],
    },
    {
      text: 'Nothing in this house connects to anything.',
      topic: 'home',
      inMessage: true,
      steps: [
        'Tell us what you have. Photos of the boxes and cables help.',
        'We get the Wi-Fi, the TV, the printer and the phones working together.',
        'You get the passwords written down somewhere you can find them.',
      ],
    },
    {
      text: 'I have a big decision to make and no time to look into it.',
      topic: 'other',
      inMessage: true,
      steps: [
        'Tell us what you’re deciding and what worries you about it.',
        'We look into prices, rules, reviews and what could go wrong.',
        'You get one page with the choices side by side. You pick.',
      ],
    },
    { text: 'It’s something else.', topic: 'other', inMessage: false, steps: [] },
  ],
}
