// Copy for the /zyon landing page (Zyon Pro Services, Inc., Jean Farias).
// Every claim here traces to the record: the MA corporation filing (organized
// 2021-02-24), Jean's own 11/29 answers (insurance, crew, nights, any job size,
// bigger jobs get a better rate), and Charles's 12/23 rulings (crew of 6 to 9,
// Greater Boston incl. North Reading, short-term rentals in but not the focus).
// No reviews, client names, years of experience or certifications exist on the
// record, so none appear. Never add Jean's street address: it is his home.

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

export const heroCopy = {
  eyebrow: 'Zyon Pro Services \u00B7 Commercial cleaning \u00B7 Greater Boston',
  headline: 'Commercial cleaning where the owner answers the phone.',
  subline:
    'Jean Farias owns Zyon Pro Services. He quotes your job himself, works it alongside his crew, and stays your one contact from the first call on.',
  primaryCta: 'Call or text Jean',
  secondaryCta: 'Request a quote',
  facts: ['Massachusetts corporation since 2021', 'Liability and workers\u2019 comp insured', 'Night shifts available'],
  phoneCardLabel: 'Jean\u2019s direct line',
  phoneCardNote: 'Jean answers his own phone. On a job? Send a text.',
} as const

export const meetJeanCopy = {
  eyebrow: 'Meet the owner',
  headline: 'You deal with Jean. Not a dispatcher.',
  paragraphs: [
    'When you call Zyon Pro Services, Jean answers. He gives you the price, supervises the work, and is the person you talk to after that. If a cleaner can\u2019t make a shift, he covers it himself or sends someone he trusts.',
    'His crew of 6 to 9 people works out of Norwood and Boston, with night shifts available, so offices and facilities get cleaned after everyone has gone home.',
    'Small job or big contract, Jean will take it on. Recurring contracts and one-time jobs are both welcome.',
  ],
  stats: [
    { figure: '1', label: 'phone number, and Jean answers it' },
    { figure: '6\u20139', label: 'people on Jean\u2019s crew' },
    { figure: '2021', label: 'incorporated in Massachusetts' },
  ],
} as const

export type ZyonService = { name: string; description: string }

export const servicesCopy = {
  eyebrow: 'What Zyon Pro cleans',
  headline: 'Offices, buildings and events. Nights included.',
  main: [
    {
      name: 'Offices',
      description: 'Desks, floors, kitchens, restrooms and trash, on the schedule you set.',
    },
    {
      name: 'Facilities and buildings',
      description: 'Lobbies, hallways, restrooms and floors for larger buildings and shared spaces.',
    },
    {
      name: 'Events',
      description: 'Before, during and after: ready before doors open, kept up while it runs, cleaned up when it ends.',
    },
    {
      name: 'Nights and after hours',
      description: 'Your space gets cleaned when nobody is there, so the cleaning happens after your staff and customers have gone home.',
    },
  ] satisfies ZyonService[],
  secondary: {
    name: 'Also available: short-term rental turnovers',
    description: 'Cleaning between guests for local short-term-rental hosts and operators.',
  } satisfies ZyonService,
} as const

export const howItWorksCopy = {
  eyebrow: 'How it works',
  headline: 'From first call to first clean.',
  steps: [
    { title: 'Call or text Jean', body: 'Tell him what the space is and when you need it cleaned. He answers his own phone.' },
    { title: 'A clear price', body: 'Jean looks the job over and gives you a price. Bigger jobs get a better rate.' },
    { title: 'Paperwork before day one', body: 'A certificate of insurance (liability and workers\u2019 comp) and a W-9, before the first shift.' },
    { title: 'Work starts', body: 'Jean supervises the work and stays your contact.' },
  ],
} as const

export const brazusaBackingCopy = {
  eyebrow: 'Backed by Brazusa Services',
  headline: 'A bigger job won\u2019t outgrow him.',
  body: 'Zyon Pro Services works with Brazusa Services, a Greater Boston group of service businesses. When a contract needs more hands than Jean\u2019s crew, or a different trade, Brazusa can bring in more crews. You still deal with Jean.',
  trades: ['More cleaning crews', 'Painting', 'Tiling', 'Roofing', 'Construction'],
} as const

export const serviceAreaCopy = {
  eyebrow: 'Service area',
  headline: 'Greater Boston.',
  towns: ['Boston', 'Norwood', 'North Reading', 'And the rest of Greater Boston'],
  note: 'Farther out? Ask. Jean travels for the right job.',
} as const

export const quoteRequestFormCopy = {
  eyebrow: 'Request a quote',
  headline: 'Tell Jean about the space.',
  intro: 'A few details is enough. Jean will get back to you with next steps and a price.',
  prefer: 'Rather talk now?',
  successTitle: 'Got it. Thank you.',
  successBody: 'Jean will be in touch. If it\u2019s urgent, call or text Jean at 617-308-4448.',
  errorMessage: 'Something went wrong. Please call or text Jean at 617-308-4448.',
} as const

export const footerCopy = {
  tagline: 'Commercial cleaning in Greater Boston, run by its owner.',
  partner: 'Working with Brazusa Services',
  area: 'Greater Boston, Massachusetts',
} as const
