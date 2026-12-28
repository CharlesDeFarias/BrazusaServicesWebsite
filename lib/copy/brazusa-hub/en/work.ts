import type { HubCopy } from '../types'

// People are never named. Every line was checked against Charles's records on
// 12/28/2026. `done` is finished work only: no results, grades, hours or money.
// `planned` is written as if finished, for planning (Charles, 12/28/2026). It shows only on the draft page. Once a line is true, move it to `done`.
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
        'Crews just text us on WhatsApp: no phone tag, no app to learn, we handle the software',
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
      planned: [
        'Every date fixed and the best ones picked',
        'Albums printed for the family',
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
      planned: [
        'One shared inbox and one running log for every shift',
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
      planned: [
        'A website in two languages',
      ],
    },
    {
      name: 'A studio’s first website',
      summary: 'A new studio that needed a place to send people.',
      done: [
        'Website designed and written',
      ],
      planned: [
        'Finished with the owner’s notes and put online',
        'A human artist found for the logo',
        'Booking set up online',
      ],
    },
    {
      name: 'A manager with too much on the desk',
      summary: 'The work kept coming home at night.',
      done: [],
      planned: [
        'Company rules read first, and followed',
        'The weekly report turned into a template',
        'Spreadsheet shortcuts practiced on made-up numbers',
        'Vendors and rules looked up from public sources',
        'Appointments, bills and the car taken care of',
      ],
    },
    {
      name: 'A career change',
      summary: 'A big question, and no time to look into it.',
      done: [],
      planned: [
        'Careers compared side by side',
        'What each one asks for, on one page',
        'Student loan paperwork gone through',
        'AI set up on the phone, and how to use it',
      ],
    },
    {
      name: 'A video game in someone’s head',
      summary: 'A whole world and its story, and no clear place to start.',
      done: [],
      planned: [
        'The story and its world organized in one place',
        'AI set up to keep the details straight',
        'Communities of game makers to learn from',
        'A plan in small steps',
        'Working sessions together to keep it moving',
      ],
    },
  ],
  draftNote: 'A draft for planning. Some of the work on this list is still ahead of us.',
}
