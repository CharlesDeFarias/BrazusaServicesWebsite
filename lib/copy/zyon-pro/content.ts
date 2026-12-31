// Copy for the /zyon landing page (Zyon Pro Services, Inc.).
// Every claim here traces to the record: the MA corporation filing (organized
// 2021-02-24), Jean's own 11/29 answers (insurance, crew, nights, any job size,
// bigger jobs get a better rate), Charles's 12/23 rulings (crew size, see zyonCrewSize;
// Greater Boston incl. North Reading, short-term rentals in but not the focus;
// Jean 11/29 again: extra hours are nights only, so no daytime offer)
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

// Lines that can come off the page, each behind one switch, so it is a one-word
// change and a redeploy instead of an edit across files.
export type ZyonPageSwitches = {
  // Off hides the About block "Need more than one crew?", the FAQ's Brazusa
  // sentence and the sheet's "Room to grow".
  showBrazusaCapacityOffer: boolean
}

export const zyonPageSwitches: ZyonPageSwitches = {
  showBrazusaCapacityOffer: false,
}

// One crew figure for the page and the capability sheet. Change it here only.
export const zyonCrewSize = '6'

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
  headline: 'Cleaned after hours. Ready by morning.',
  subline:
    'Zyon Pro Services cleans offices, buildings and event spaces across Greater Boston, on a set schedule or one time. Insured, with a free on-site estimate and one number to call.',
  primaryCta: 'Get a free estimate',
  callCtaPrefix: 'Call',
  textPrompt: 'Rather text?',
  textCta: 'Send a text',
  glanceTitle: 'At a glance',
  glance: [
    { label: 'We clean', value: 'Offices, buildings, events, move-outs' },
    { label: 'Hours', value: 'Nights and after hours' },
    { label: 'Schedule', value: 'Daily, weekly or one time' },
    { label: 'Estimate', value: 'Free, on site' },
    { label: 'Insurance', value: 'Liability and workers\u2019 comp' },
    { label: 'Languages', value: 'English, Portugu\u00EAs, Espa\u00F1ol' },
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
  intro: 'We agree on the exact list when we visit. This is the usual starting point.',
  coversLabel: 'What we cover',
  main: [
    {
      icon: 'office',
      name: 'Offices',
      description: 'Done after your team goes home: desks, kitchens and restrooms ready for the morning.',
      covers: ['Desks, counters and door handles wiped', 'Floors vacuumed and mopped', 'Kitchen and break room counters and sinks', 'Restrooms cleaned', 'Trash and recycling taken out'],
    },
    {
      icon: 'building',
      name: 'Facilities and buildings',
      description: 'For property and facility managers: lobbies, halls and shared restrooms on a set schedule.',
      covers: ['Lobbies and entrances', 'Hallways and stairwells', 'Shared restrooms', 'Floors throughout'],
    },
    {
      icon: 'event',
      name: 'Events',
      description: 'Before the doors open, during, and after the last guest leaves. Tell us which you need.',
      covers: ['Clean before guests arrive', 'Restrooms and trash kept up during', 'Full clean-up after'],
    },
    {
      icon: 'moveout',
      name: 'Move-out and post-construction',
      description: 'For landlords, tenants and contractors: a one-time clean so the space is ready to show, hand over or move into.',
      covers: ['Construction dust and debris cleared', 'Floors and fixtures cleaned', 'Kitchens and restrooms cleaned', 'Space left ready to use'],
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
    { name: 'Weekly', body: 'One scheduled clean each week, for quieter spaces.', week: [false, false, false, false, true, false, false] },
    { name: 'One time', body: 'Move-outs, post-construction, events or a deep clean.', week: [false, false, false, false, false, false, false] },
  ] satisfies ZyonScheduleOption[],
  oneTimeMark: 'Once',
  detailsTitle: 'The details',
  details: [
    { label: 'Hours', body: 'Nights and after hours, set around when your space is empty.' },
    { label: 'Supplies', body: 'We use the supplies you already have, or bring our own. We settle it at the estimate.' },
    { label: 'Pricing', body: 'A clear price after the free on-site estimate. Bigger jobs get a better rate.' },
    { label: 'Paperwork', body: 'A certificate of insurance (liability and workers\u2019 comp) and a W-9 before the first shift.' },
  ],
  // Charles 12/28, from the Brazusa comparison: say what moves the price,
  // never a number (prices come from the on-site estimate).
  priceFactorsTitle: 'What sets the price',
  priceFactors: [
    'How big the space is',
    'How often we clean',
    'When we clean: nights or after hours',
    'How much cleaning it needs',
    'Whose supplies we use',
  ],
} as const

export const howItWorksCopy = {
  eyebrow: 'How it works',
  headline: 'From first call to first clean.',
  steps: [
    { title: 'Reach out', body: 'Call, text or send the form. Tell us what the space is, roughly how big, and when it needs cleaning.' },
    { title: 'Free on-site estimate', body: 'We come by, walk the space with you and agree on exactly what gets cleaned.' },
    { title: 'Price and paperwork', body: 'You get a clear price, then a certificate of insurance and a W-9 before day one.' },
    { title: 'Cleaning starts', body: 'On the schedule you picked. If anything needs fixing, you call the same number you called first.' },
  ],
} as const

export const aboutCopy = {
  eyebrow: 'About',
  headline: 'A local crew with one number to call.',
  body:
    `Zyon Pro Services is a Massachusetts cleaning company, incorporated in 2021, with a crew of ${zyonCrewSize} working out of Norwood and Boston. The owner, Jean Farias, quotes every job and stays your contact after it starts.`,
  stats: [
    { figure: zyonCrewSize, label: 'people on the crew' },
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
  // Charles 12/28 approved the towns around Norwood and Boston beyond the first three.
  towns: ['Boston', 'Norwood', 'North Reading', 'Dedham', 'Westwood', 'Canton', 'Walpole', 'Needham', 'Quincy'],
  rest: 'and the towns around them',
  note: 'Farther out? Ask. We travel for the right job.',
} as const

export const quoteRequestFormCopy = {
  eyebrow: 'Free estimate',
  headline: 'Tell us about the space.',
  intro: 'A few details is enough. We\u2019ll get back to you to set up the free on-site estimate.',
  prefer: 'Rather talk now?',
  successTitle: 'Got it. Thank you.',
  // "The owner", not Jean by name: company first (12/27). No reply-time promise until Jean confirms one.
  successBody: 'The owner will get back to you to set up the free estimate. If it\u2019s urgent, call or text 617-308-4448.',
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
