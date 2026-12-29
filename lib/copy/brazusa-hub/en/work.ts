import type { HubCopy } from '../types'

// People are never named. Every line was checked against Charles's records on
// 12/28/2026. `done` is finished work only: no results, grades, hours or money.
// `planned` is written as if finished, for planning (Charles, 12/28/2026). It shows only on the draft page. Once a line is true, move it to `done`.
export const work: HubCopy['work'] = {
  title: 'Work we’ve done',
  blank: 'More about this goes here.',
  cases: [
    {
      id: 'cleaning',
      name: 'Brazusa Cleaning',
      summary: 'We run the office side of a cleaning company, in an app we built for it.',
      done: [
        { text: 'QuickBooks replaced: we keep the day-to-day books, the accountant does the rest', detail: 'The invoices and payments live in a system we built. The accountant they already had does the rest.' },
        { text: 'Most of the day-to-day messages with clients', detail: 'Requests, schedule changes, questions about a job. The owner steps in when it matters.' },
        { text: 'The job app a big client requires, so the crews don’t have to deal with it', detail: 'Every job has to be updated and closed there. We do that part, so the crew can clean.' },
        { text: 'Crews just text us on WhatsApp: no phone tag, no app to learn, we handle the software', detail: 'They send a text or a voice note. We put it where it needs to go.' },
        { text: 'The next day’s cleaning lists', detail: 'Who goes where, and what kind of clean. Sent the day before.' },
        { text: 'Job ads, interviews and trial days', detail: 'We write the ad, answer the people who apply and set up the interviews.' },
        { text: 'Hours added up for payroll every week', detail: 'Each person’s hours in one place, ready for the owner to pay.' },
        { text: 'The back and forth with the accountant, the insurance agent and the bank', detail: 'They ask for a document, we find it and send it.' },
        { text: 'A website with a quote form', detail: 'People ask for a quote there, and it lands in an inbox we watch.' },
      ],
      link: { href: '/clean', label: 'See Brazusa Cleaning' },
    },
    {
      id: 'owner',
      name: 'A business owner, off the clock',
      summary: 'He runs crews all day. The mail at home doesn’t wait for him.',
      done: [
        { text: 'Mail opened, sorted and scanned' },
        { text: 'House bills and due dates watched' },
        { text: 'Car insurance letters caught and dealt with' },
        { text: 'Contracts and tax letters read and explained' },
        { text: 'Electric and gas discounts looked up' },
        { text: 'Home internet plan picked out' },
      ],
    },
    {
      id: 'move',
      name: 'A couple’s move back to Brazil',
      summary: 'Two people, two countries, and a lot that had to happen first.',
      done: [
        { text: 'Doctors booked, with someone along who speaks both languages' },
        { text: 'Questions written before each visit, and a plain summary after' },
        { text: 'Papers prepared, signed and notarized' },
        { text: 'Phones, plans and a simpler TV picked out' },
        { text: 'Everything for the container on one list' },
        { text: 'An old car sold and forgotten accounts tracked down' },
        { text: 'Shipping and flight prices compared' },
      ],
    },
    {
      id: 'photos',
      name: 'A family’s photos',
      summary: 'Decades of old prints and years of phone pictures, scattered everywhere.',
      done: [
        { text: 'Thousands of old prints scanned', detail: 'Old prints, now on the computer too.' },
        { text: 'Over 30,000 photos and videos brought into one archive', detail: 'Phones, computers and cloud accounts, brought together.' },
        { text: 'More than 12,000 duplicates taken out', detail: 'The same picture saved more than once. We kept one.' },
        { text: 'Sorted by date, place and event', detail: 'So you can ask for a year, a place or a party, and find it.' },
        { text: 'Our own app for picking the keepers', detail: 'You see the photos side by side and keep the ones you love.' },
      ],
      planned: [
        { text: 'Every date fixed and the best ones picked' },
        { text: 'Albums printed for the family' },
      ],
    },
    {
      id: 'students',
      name: 'Two college students',
      summary: 'Finals were coming, in accounting, computers and science.',
      done: [
        { text: 'Old quizzes turned into new practice problems', detail: 'Same idea, new numbers, built around what they got wrong.' },
        { text: 'Practice finals, taken on paper', detail: 'Pencil first, answers after.' },
        { text: 'Class notes turned into a quiz game', detail: 'The ones they got wrong came up first.' },
        { text: 'Excel, one formula at a time', detail: 'What each part does, then one to try alone.' },
        { text: 'Presentations said out loud before class', detail: 'Slides, one card of notes, and a practice run.' },
        { text: 'Every deadline on one list', detail: 'Tests, papers and presentations, in order.' },
      ],
    },
    {
      id: 'desk',
      name: 'A desk at a big company',
      summary: 'Someone went on leave, and Charles covered the job for two months.',
      done: [
        { text: 'Thousands of photos checked against the records' },
        { text: 'A daily report, sent on time' },
        { text: 'Hundreds of rental extensions followed up' },
        { text: 'A guide written for whoever came next' },
      ],
    },
    {
      id: 'front-desk',
      name: 'The front desk of an apartment building',
      summary: 'Charles worked the desk, and fixed what kept going wrong.',
      done: [
        { text: 'Keys matched back up with their records' },
        { text: 'Out-of-date resident records corrected' },
        { text: 'Piles of old notes cut down to what people would read' },
        { text: 'Desk logs rebuilt so anyone could fill them in' },
      ],
      planned: [
        { text: 'One shared inbox and one running log for every shift' },
      ],
    },
    {
      id: 'zyon',
      name: 'Zyon Pro Services',
      summary: 'A commercial cleaning company that needed somewhere to send people.',
      done: [
        { text: 'Website written, designed and built', detail: 'The words, the look and the code.' },
        { text: 'A button to call and a form for quotes', detail: 'One tap to call, or a short form for anyone who’d rather write.' },
        { text: 'Its own web address', detail: 'Short enough for a business card.' },
        { text: 'Set up so Google can find it', detail: 'The page tells Google what the company does and where.' },
      ],
      link: { href: '/zyon', label: 'See the Zyon site' },
      picture: { src: '/hub/zyon-site.webp', alt: 'The top of the Zyon Pro Services website' },
    },
    {
      id: 'practice',
      name: 'A small practice',
      summary: 'The owner looks after patients. The paperwork kept waiting.',
      done: [
        { text: 'Yearly state report filed' },
        { text: 'One list of everything the business has to keep up with' },
        { text: 'All of it explained in short audios, in two languages' },
      ],
      planned: [
        { text: 'A website in two languages' },
      ],
    },
    {
      id: 'studio',
      name: 'A studio’s first website',
      summary: 'A new studio that needed a place to send people.',
      done: [
        { text: 'Website designed and written' },
      ],
      planned: [
        { text: 'Finished with the owner’s notes and put online' },
        { text: 'A human artist found for the logo' },
        { text: 'Booking set up online' },
      ],
    },
    {
      id: 'manager',
      name: 'A manager with too much on the desk',
      summary: 'The work kept coming home at night.',
      done: [],
      planned: [
        { text: 'Company rules read first, and followed' },
        { text: 'The weekly report turned into a template' },
        { text: 'Spreadsheet shortcuts practiced on made-up numbers' },
        { text: 'Vendors and rules looked up from public sources' },
        { text: 'Appointments, bills and the car taken care of' },
      ],
    },
    {
      id: 'career',
      name: 'A career change',
      summary: 'A big question, and no time to look into it.',
      done: [],
      planned: [
        { text: 'Careers compared side by side' },
        { text: 'What each one asks for, on one page' },
        { text: 'Student loan paperwork gone through' },
        { text: 'AI set up on the phone, and how to use it' },
      ],
    },
    {
      id: 'game',
      name: 'A video game in someone’s head',
      summary: 'A whole world and its story, and no clear place to start.',
      done: [],
      planned: [
        { text: 'The story and its world organized in one place' },
        { text: 'AI set up to keep the details straight' },
        { text: 'Communities of game makers to learn from' },
        { text: 'A plan in small steps' },
        { text: 'Working sessions together to keep it moving' },
      ],
    },
  ],
}
