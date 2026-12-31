// Questions a facilities or office manager asks before calling a new cleaner.
// Answers stick to the record listed at the top of ./content.ts.

import { serviceAreaCopy, zyonCrewSize, zyonPageSwitches } from './content'

export type ZyonFaq = { question: string; answer: string }


export const zyonFaqsCopy = {
  eyebrow: 'FAQ',
  headline: 'Before you call.',
} as const

export function buildZyonFaqs(showBrazusaCapacityOffer: boolean): ZyonFaq[] {
  return [
    {
      question: 'Are you insured?',
      answer: 'Yes, for liability and workers\u2019 comp. You get a certificate of insurance and a W-9 before the first shift.',
    },
    {
      question: 'How do you price a job?',
      answer: 'We come out for a free on-site estimate, then give you a clear price. Bigger jobs get a better rate.',
    },
    {
      question: 'Do you bring your own supplies?',
      answer: 'We can. Many places already have supplies on site, and we use those. We settle it at the estimate.',
    },
    {
      question: 'Can you clean at night?',
      answer: 'Yes. Night and after-hours shifts are available, so the cleaning happens when your space is empty.',
    },
    {
      question: 'Do you take one-time jobs?',
      answer: 'Yes: move-outs, post-construction, events and one-off deep cleans, as well as recurring contracts.',
    },
    {
      question: 'Who do I call if something gets missed?',
      answer: 'The number on this page. It reaches the owner, who priced your job.',
    },
    {
      question: 'Can you take on a big contract?',
      answer: showBrazusaCapacityOffer
        ? 'Yes. Bigger jobs get a better rate, and through Brazusa Services we can add crews when a contract needs more hands.'
        : `Walk us through the size and schedule at the estimate, and we\u2019ll tell you if our crew of ${zyonCrewSize} can cover it. Bigger jobs get a better rate.`,
    },
    {
      question: 'Is there a minimum job size?',
      answer: 'No. Small jobs and big contracts are both welcome.',
    },
    {
      question: 'What languages does the crew speak?',
      answer: 'English, Portuguese and Spanish.',
    },
    {
      question: 'Where do you work?',
      // Built from the Service area copy so the FAQ and that section never name different towns.
      answer: `Across Greater Boston: ${serviceAreaCopy.towns.join(', ')}, ${serviceAreaCopy.rest}. ${serviceAreaCopy.note}`,
    },
  ]
}

export const zyonFaqs: ZyonFaq[] = buildZyonFaqs(zyonPageSwitches.showBrazusaCapacityOffer)
