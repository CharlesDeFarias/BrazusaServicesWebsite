// FAQ for the Brazusa Cleaning page (12/29/2026, Charles: "just draft it ...
// push it live"). Every answer restates something the page already says, so
// the FAQ adds no new claim: service area (ServiceArea), pricing approach and
// partial cleaning and ways to lower the price (Pricing), same team and care
// notes (homes and offices segments), insurance (TrustStats), confirmation and
// photos (Positioning), reply time (QuoteDrawer). No client names, languages,
// prices or guarantees. Wording checked by the copy-review agent against those files.

export type CleaningFaq = { question: string; answer: string }

export const cleaningFaqCopy = {
  eyebrow: 'FAQ',
  headline: 'Common questions',
  items: [
    {
      question: 'Which areas do you cover?',
      answer:
        'Greater Boston and surrounding areas, including many Boston neighborhoods. Not sure if you\u2019re in range? Just ask. We\u2019re flexible.',
    },
    {
      question: 'How do you price a cleaning?',
      answer:
        'We don\u2019t price from a generic chart. Size and layout, level of cleaning, service type, frequency, access and timing, and anything beyond cleaning all affect your quote. We walk you through the price before anything starts.',
    },
    {
      question: 'Can you clean only part of a place?',
      answer:
        'Yes. We can quote just the kitchens and bathrooms, one roommate\u2019s half of an apartment, or a one-time deep clean of the areas that need it.',
    },
    {
      question: 'Is there a way to lower the price?',
      answer:
        'Recurring service, flexible timing, scheduling with neighbors and referrals all help us work more efficiently. We pass that on where we can.',
    },
    {
      question: 'Will it be the same team each time?',
      answer:
        'We keep the same team where possible, so they learn your space. For homes, we keep care notes so nothing needs to be re-explained.',
    },
    {
      question: 'Are you insured?',
      answer: 'Yes. We\u2019re a registered company with full liability coverage.',
    },
    {
      question: 'How do I know the work got done?',
      answer:
        'We confirm each cleaning and send photos right away, through the channel you prefer. If something is off, we flag it with context before it becomes a problem.',
    },
    {
      question: 'How fast do you reply?',
      answer: 'We\u2019ll respond within a few hours, usually sooner. If you can\u2019t wait, call or text 781-686-7189.',
    },
  ] satisfies CleaningFaq[],
} as const
