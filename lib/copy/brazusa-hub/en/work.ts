import type { HubCopy } from '../types'

// People are never named. Every line was checked against Charles's records on
// 12/28/2026. Keep it to what was finished: no results, grades, hours or money. Unfinished work goes under `now`.
export const work: HubCopy['work'] = {
  title: 'Work we’ve done',
  cases: [
    {
      name: 'Brazusa Cleaning',
      summary: 'We run the office side of a cleaning company, in an app we built for it.',
      done: [
        'QuickBooks replaced: we keep the day-to-day books, the accountant does the rest',
        'Most of the day-to-day messages with clients',
        'The job app a big client requires, so the crews don’t have to deal with it',
        'The next day’s cleaning lists',
        'Job ads, interviews and trial days',
        'Hours added up for payroll every week',
        'The back and forth with the accountant, the insurance agent and the bank',
        'A website with a quote form',
      ],
      link: { href: '/clean', label: 'See Brazusa Cleaning' },
    },
    {
      name: 'A business owner, off the clock',
      summary: 'He runs crews all day. The mail at home doesn’t wait for him.',
      done: [
        'Mail opened, sorted and scanned',
        'House bills and due dates watched',
        'Car insurance letters caught and dealt with',
        'Contracts and tax letters read and explained',
        'Electric and gas discounts looked up',
        'Home internet plan picked out',
      ],
    },
    {
      name: 'A couple’s move back to Brazil',
      summary: 'Two people, two countries, and a lot that had to happen first.',
      done: [
        'Doctors booked, with someone along who speaks both languages',
        'Questions written before each visit, and a plain summary after',
        'Papers prepared, signed and notarized',
        'Phones, plans and a simpler TV picked out',
        'Everything for the container on one list',
        'An old car sold and forgotten accounts tracked down',
        'Shipping and flight prices compared',
      ],
    },
    {
      name: 'A family’s photos',
      summary: 'Decades of old prints and years of phone pictures, scattered everywhere.',
      done: [
        'Thousands of old prints scanned',
        'Over 30,000 photos and videos brought into one archive',
        'More than 12,000 duplicates taken out',
        'Sorted by date, place and event',
        'Our own app for picking the keepers',
      ],
    },
    {
      name: 'Two college students',
      summary: 'Finals were coming, in accounting, computers and science.',
      done: [
        'Old quizzes turned into new practice problems',
        'Practice finals, taken on paper',
        'Class notes turned into a quiz game',
        'Excel, one formula at a time',
        'Presentations said out loud before class',
        'Every deadline on one list',
      ],
    },
    {
      name: 'A desk at a big company',
      summary: 'Someone went on leave, and Charles covered the job for two months.',
      done: [
        'Thousands of photos checked against the records',
        'A daily report, sent on time',
        'Hundreds of rental extensions followed up',
        'A guide written for whoever came next',
      ],
    },
    {
      name: 'The front desk of an apartment building',
      summary: 'Charles worked the desk, and fixed what kept going wrong.',
      done: [
        'Keys matched back up with their records',
        'Out-of-date resident records corrected',
        'Piles of old notes cut down to what people would read',
        'Desk logs rebuilt so anyone could fill them in',
      ],
    },
    {
      name: 'Zyon Pro Services',
      summary: 'A commercial cleaning company that needed somewhere to send people.',
      done: [
        'Website written, designed and built',
        'A button to call and a form for quotes',
        'Its own web address',
        'Set up so Google can find it',
      ],
      link: { href: '/zyon', label: 'See the Zyon site' },
      picture: { src: '/hub/zyon-site.webp', alt: 'The top of the Zyon Pro Services website' },
    },
    {
      name: 'A small practice',
      summary: 'The owner looks after patients. The paperwork kept waiting.',
      done: [
        'Yearly state report filed',
        'One list of everything the business has to keep up with',
        'All of it explained in short audios, in two languages',
      ],
    },
  ],
  now: {
    title: 'On our desk right now',
    items: [
      'A studio’s website, designed and waiting for the owner’s notes',
      'A website for a small practice, in two languages',
      'The rest of those family photos: dates fixed, keepers picked',
    ],
  },
}
