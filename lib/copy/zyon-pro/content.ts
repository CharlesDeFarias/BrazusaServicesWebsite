// Copy for the /zyon landing page (Zyon Pro Services, Inc.).
// Every claim here traces to the record: the MA corporation filing (organized
// 2021-02-24), Jean's own 11/29 answers (insurance, crew, nights, any job size,
// bigger jobs get a better rate), Charles's 12/23 rulings (crew of 6 to 9,
// Greater Boston incl. North Reading, short-term rentals in but not the focus)
// and Charles's 12/27 answers (company first, Jean named once; English,
// Portuguese and Spanish; daily, weekly, one-time, move-out and
// post-construction; free on-site estimate; supplies can be ours, not by default).
// No reviews, client names, years of experience or certifications exist on the
// record, so none appear. Never add Jean's street address: it is his home.
// The per-service "what we cover" lists are standard scope, flagged to Charles
// for a check; they describe tasks, not credentials.

export const zyonContact = {
  ownerName: 'Jean Farias',
  businessName: 'Zyon Pro Services',
  legalName: 'Zyon Pro Services, Inc.',
  phoneDisplay: '617-308-4448',
  phoneHref: 'tel:+16173084448',
  smsHref: 'sms:+16173084448',
  email: 'jeanlfarias@hotmail.com',
  emailHref: 'mailto:jeanlfarias@hotmail.com',
} as const

export type ZyonNavLink = { label: string; href: string }

export const navLinks: ZyonNavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Schedules', href: '#schedules' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
]

export const headerCopy = {
  estimateCta: 'Free estimate',
} as const

export const heroCopy = {
  eyebrow: 'Commercial cleaning \u00B7 Greater Boston',
  headline: 'Your building, clean before anyone walks in.',
  subline:
    'Zyon Pro Services cleans offices, facilities and event spaces across Greater Boston. Daily, weekly or one time, with night shifts available. The on-site estimate is free.',
  primaryCta: 'Get a free estimate',
  callCtaPrefix: 'Call',
  textPrompt: 'Rather text?',
  textCta: 'Send a text',
  glanceTitle: 'At a glance',
  glance: [
    { label: 'We clean', value: 'Offices, facilities, events, move-outs' },
    { label: 'Schedule', value: 'Daily, weekly, one-time, nights' },
    { label: 'Estimate', value: 'Free, on site' },
    { label: 'Insurance', value: 'Liability and workers\u2019 comp' },
    { label: 'Languages', value: 'English, Portugu\u00EAs, Espa\u00F1ol' },
    { label: 'Area', value: 'Greater Boston' },
  ],
} as const

export type ZyonServiceIconName = 'office' | 'building' | 'event' | 'moveout'

export type ZyonService = {
  icon: ZyonServiceIconName
  name: string
  description: string
  covers: string[]
}

export const servicesCopy = {
  eyebrow: 'Services',
  headline: 'What we clean.',
  intro: 'The exact list gets set at your free estimate. This is where most jobs start.',
  coversLabel: 'What we cover',
  main: [
    {
      icon: 'office',
      name: 'Offices',
      description: 'Workspaces, kitchens, restrooms and common areas.',
      covers: ['Desks and surfaces wiped', 'Floors vacuumed and mopped', 'Kitchens and break rooms', 'Restrooms cleaned', 'Trash and recycling out'],
    },
    {
      icon: 'building',
      name: 'Facilities and buildings',
      description: 'Shared spaces in larger buildings, kept up on a schedule.',
      covers: ['Lobbies and entrances', 'Hallways and stairwells', 'Shared restrooms', 'Floors throughout'],
    },
    {
      icon: 'event',
      name: 'Events',
      description: 'Ready before doors open, kept up while it runs, cleaned up when it ends.',
      covers: ['Clean before guests arrive', 'Restrooms and trash kept up during', 'Full clean-up after'],
    },
    {
      icon: 'moveout',
      name: 'Move-out and post-construction',
      description: 'One-time cleans when a tenant leaves or a build-out wraps up.',
      covers: ['Dust and debris cleared', 'Floors and fixtures cleaned', 'Space left ready to use'],
    },
  ] satisfies ZyonService[],
  secondary: {
    name: 'Also available: short-term rental turnovers.',
    description: 'Cleaning between guests for local hosts and operators.',
  },
} as const

/** Which days a week-strip lights up: Monday first. */
export type ZyonWeekPattern = [boolean, boolean, boolean, boolean, boolean, boolean, boolean]

export type ZyonScheduleOption = { name: string; body: string; week: ZyonWeekPattern }

export const schedulesCopy = {
  eyebrow: 'Schedules',
  headline: 'Set it up the way your building runs.',
  options: [
    { name: 'Daily', body: 'For offices and buildings with steady traffic.', week: [true, true, true, true, true, false, false] },
    { name: 'A few times a week', body: 'For spaces that don\u2019t need a full clean every day.', week: [true, false, true, false, true, false, false] },
    { name: 'Weekly', body: 'A steady reset for quieter spaces.', week: [false, false, false, false, true, false, false] },
    { name: 'One time', body: 'Move-outs, post-construction, events or a deep clean.', week: [false, false, false, false, false, false, false] },
  ] satisfies ZyonScheduleOption[],
  oneTimeMark: 'Once',
  detailsTitle: 'The details',
  details: [
    { label: 'Hours', body: 'Days, nights or after hours. We work when your space is empty.' },
    { label: 'Supplies', body: 'We use the supplies you already have, or bring our own. We settle it at the estimate.' },
    { label: 'Pricing', body: 'A clear price after the free on-site estimate. Bigger jobs get a better rate.' },
    { label: 'Paperwork', body: 'A certificate of insurance (liability and workers\u2019 comp) and a W-9 before the first shift.' },
  ],
} as const

export const howItWorksCopy = {
  eyebrow: 'How it works',
  headline: 'From first call to first clean.',
  steps: [
    { title: 'Reach out', body: 'Call, text or send the form. Tell us what the space is and when you need it cleaned.' },
    { title: 'Free on-site estimate', body: 'We visit, walk the space with you and agree on what gets cleaned.' },
    { title: 'Price and paperwork', body: 'You get a clear price, then a certificate of insurance and a W-9 before day one.' },
    { title: 'Cleaning starts', body: 'On the schedule you picked, with the same contact from the first call on.' },
  ],
} as const

export const aboutCopy = {
  eyebrow: 'About',
  headline: 'A local crew with one number to call.',
  body:
    'Zyon Pro Services is a Massachusetts cleaning company, incorporated in 2021, with a crew of 6 to 9 working out of Norwood and Boston. The owner, Jean Farias, quotes every job and stays your contact after it starts.',
  stats: [
    { figure: '6\u20139', label: 'people on the crew' },
    { figure: '2021', label: 'incorporated in Massachusetts' },
    { figure: '3', label: 'languages: English, Portuguese, Spanish' },
  ],
  backingTitle: 'Need more than one crew?',
  backingBody:
    'Zyon Pro Services works with Brazusa Services, a Greater Boston group of service businesses. When a contract needs more hands or another trade, Brazusa can bring them in. You keep the same contact.',
  trades: ['More cleaning crews', 'Painting', 'Tiling', 'Roofing', 'Construction'],
} as const

export const serviceAreaCopy = {
  eyebrow: 'Service area',
  headline: 'Greater Boston.',
  towns: ['Boston', 'Norwood', 'North Reading'],
  rest: 'and the towns around them',
  note: 'Farther out? Ask. We travel for the right job.',
} as const

export const quoteRequestFormCopy = {
  eyebrow: 'Free estimate',
  headline: 'Tell us about the space.',
  intro: 'A few details is enough. We\u2019ll get back to you to set up the free on-site estimate.',
  prefer: 'Rather talk now?',
  successTitle: 'Got it. Thank you.',
  successBody: 'We\u2019ll be in touch. If it\u2019s urgent, call or text 617-308-4448.',
  errorMessage: 'Something went wrong. Please call or text 617-308-4448.',
  submitLabel: 'Request my free estimate',
} as const

export const footerCopy = {
  tagline: 'Commercial cleaning for offices, buildings and events in Greater Boston.',
  partner: 'Working with Brazusa Services',
  area: 'Greater Boston, Massachusetts',
} as const

export const stickyBarCopy = {
  call: 'Call',
  estimate: 'Free estimate',
} as const
