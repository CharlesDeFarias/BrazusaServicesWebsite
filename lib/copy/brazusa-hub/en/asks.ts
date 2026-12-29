import type { HubCopy } from '../types'

// Tapping a group shows what people say about it; tapping one of those shows what we'd do.
export const asks: HubCopy['asks'] = {
  title: 'What’s on your plate?',
  intro: 'Pick the closest one. We’ll show you what we’d do and where to look on this page.',
  groups: [
    {
      title: 'My own life keeps waiting',
      topic: 'life',
      items: [
        {
          text: 'I have a big decision to make and no time to look into it.',
          steps: [
            'Tell us what you’re deciding and what worries you about it.',
            'We look into prices, rules, reviews and what could go wrong.',
            'You get one page with the choices side by side. You pick.',
          ],
        },
        {
          text: 'I keep putting myself last.',
          steps: [
            'Tell us the one thing you keep putting off.',
            'We find the place, the time and the price.',
            'It goes on your calendar, and we ask how it went.',
          ],
        },
      ],
    },
    {
      title: 'School, mine or my kid’s',
      topic: 'school',
      items: [
        {
          text: 'My kid wants to go to college and I don’t know where to start.',
          steps: [
            'Send us the list of schools, if there is one yet.',
            'We put every deadline, form and document in one place.',
            'Your kid writes the essays. We keep the rest on track.',
          ],
        },
        {
          text: 'There’s a test and I don’t know how to study for it.',
          steps: [
            'Send us the old quizzes and your notes.',
            'We make a plan, one topic a day.',
            'You practice until the hard ones feel normal.',
          ],
        },
      ],
    },
    {
      title: 'My family needs me for everything',
      topic: 'family',
      items: [
        {
          text: 'My parents are in Brazil and everything goes through me.',
          steps: [
            'We make one list: doctors, bills, phones, who to call.',
            'We book, call and follow up, in Portuguese.',
            'You get a note about what got done, so it stops going through you.',
          ],
        },
        {
          text: 'Somebody has to go to every appointment.',
          steps: [
            'Tell us who, when and where.',
            'We book it, write the questions down and can come along to translate.',
            'You get a plain summary after.',
          ],
        },
      ],
    },
    {
      title: 'The mail, the bills, the house',
      topic: 'home',
      items: [
        {
          text: 'There’s a letter here and I don’t know what it wants.',
          steps: [
            'Send us a photo of it.',
            'We tell you what it says, what it wants and by when.',
            'We help you answer it. If it needs a lawyer or an accountant, we say so.',
          ],
        },
        {
          text: 'I pay for things I don’t even use.',
          steps: [
            'We go through your subscriptions and monthly bills with you.',
            'You get a list: keep, cancel, or find cheaper.',
            'You decide, and we help you cancel.',
          ],
        },
        {
          text: 'Nothing in this house connects to anything.',
          steps: [
            'Tell us what you have. Photos of the boxes and cables help.',
            'We get the Wi-Fi, the TV, the printer and the phones working together.',
            'You get the passwords written down somewhere you can find them.',
          ],
        },
      ],
    },
    {
      title: 'My business runs me',
      topic: 'business',
      items: [
        {
          text: 'I’m still doing invoices at night.',
          steps: [
            'Show us how you do it now, even if it’s photos of a notebook.',
            'We write up the invoices and send them the way your clients are used to.',
            'We keep track of who paid and who needs a reminder.',
          ],
        },
        {
          text: 'I need more clients, and I don’t have a website.',
          steps: [
            'Tell us what you do and where you work. A voice note is enough.',
            'We write it, design it and put it online.',
            'We set it up on Google, so people nearby can find you and call.',
          ],
        },
        {
          text: 'I’m lost in my own spreadsheets and apps.',
          steps: [
            'Show us the mess. We’ve seen worse.',
            'We find out what you look at every day and what nobody uses.',
            'We build you one simple page for it.',
          ],
        },
      ],
    },
    {
      title: 'Work follows me home',
      topic: 'job',
      items: [
        {
          text: 'I spend my Sundays catching up on work.',
          steps: [
            'Show us what eats the time: email, reports, the calendar, the follow-ups.',
            'We take the parts you can hand off, by your company’s rules.',
            'You get a short list every week: done, waiting, needs you.',
          ],
        },
        {
          text: 'Nobody else knows how to do my job.',
          steps: [
            'You talk, we write it down.',
            'It becomes a guide someone else could follow.',
            'You can take a day off.',
          ],
        },
      ],
    },
    {
      title: 'Something I want to make',
      topic: 'creative',
      items: [
        {
          text: 'I have an idea and nowhere to put it.',
          steps: [
            'Send it as voice notes, in any order.',
            'We sort it and keep your words.',
            'You leave with the next small step.',
          ],
        },
        {
          text: 'I started it and never finished.',
          steps: [
            'Show us what’s there.',
            'We find the part that got stuck and talk it through.',
            'We pick one step for this week and ask how it went.',
          ],
        },
      ],
    },
    {
      title: 'AI, and where to start',
      topic: 'ai',
      items: [
        {
          text: 'Everyone talks about AI and I don’t know where to start.',
          steps: [
            'Tell us what fills your day. We find the two or three places it would help.',
            'We use it for you, or set it up and show you.',
            'You get the result, checked by a person.',
          ],
        },
        {
          text: 'I ask it things and that’s about it.',
          steps: [
            'Bring one chore you do every week.',
            'We do it together with AI, once, start to finish.',
            'You keep the steps, and use them again.',
          ],
        },
      ],
    },
  ],
  other: 'It’s something else.',
}
