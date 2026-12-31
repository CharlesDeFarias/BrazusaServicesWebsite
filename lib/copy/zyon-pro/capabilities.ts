// One-page capability statement for Zyon Pro Services: the sheet a facility
// firm (City Wide, KBS, Lessen) or a public buyer (town bids) files when it
// vets a new janitorial contractor. Held on Charles's branch until his yes.
// Sources, same record as ./content.ts: MA filing (ID 001489967, organized
// 2021-02-24), Jean's 11/29 answers (crew 4 Norwood + 2 Boston, nights,
// liability and workers' comp with the certificate from his agent, any size,
// bigger jobs get a better rate), Charles's 12/23 and 12/27 answers. NAICS
// 561720 is the federal janitorial code the leads seat's gov research uses.
// Deliberately absent: the registered office (Jean's home), client names
// (none cleared by Jean), and any registration or certification not yet held
// (no SAM/UEI, no MBE).
import { zyonContact, zyonCrewSize } from './content'

export const capabilitySheetCopy = {
  documentTitle: 'Capability statement',
  legalName: zyonContact.legalName,
  tagline: 'Commercial janitorial and event cleaning \u00B7 Greater Boston, Massachusetts',
  overviewTitle: 'Overview',
  overview:
    `A Massachusetts cleaning company, incorporated in 2021, with a crew of ${zyonCrewSize} based in Norwood and Boston. Night and after-hours shifts are our normal work. The owner prices every job and stays the day-to-day contact.`,
  servicesTitle: 'Core services',
  services: [
    { name: 'Office janitorial', detail: 'Nightly or on a set schedule: workspaces, kitchens, restrooms, trash and floors.' },
    { name: 'Building common areas', detail: 'Lobbies, entrances, hallways, stairwells and shared restrooms.' },
    { name: 'Event cleaning', detail: 'Before the doors open, during, and the full clean-up after.' },
    { name: 'Move-out and post-construction', detail: 'One-time cleans to get a space ready to show, hand over or occupy.' },
    { name: 'Short-term rental turnovers', detail: 'Local units, between guests.' },
  ],
  companyTitle: 'Company data',
  company: [
    { label: 'Legal name', value: zyonContact.legalName },
    { label: 'Entity', value: 'Massachusetts corporation, organized February 2021' },
    { label: 'State ID', value: '001489967' },
    { label: 'NAICS', value: '561720 Janitorial Services' },
    { label: 'Crew', value: `${zyonCrewSize}, based in Norwood and Boston` },
    { label: 'Hours', value: 'Nights and after hours' },
    { label: 'Area', value: 'Greater Boston; farther for the right contract' },
    { label: 'Languages', value: 'English, Portuguese, Spanish' },
  ],
  complianceTitle: 'Insurance and paperwork',
  compliance: [
    'Liability insurance',
    'Workers\u2019 compensation insurance',
    'Certificate of insurance on request, issued by our agent',
    'W-9 on request',
  ],
  termsTitle: 'Pricing',
  terms: 'Priced after a free on-site walk-through. Any job size; larger contracts get a better rate.',
  capacityTitle: 'Room to grow',
  capacity:
    'Zyon works with Brazusa Services, a Greater Boston group of service businesses. When a contract needs more hands or another trade, Brazusa can bring them in, with Zyon still your contact.',
  contactTitle: 'Contact',
  contact: {
    name: zyonContact.ownerName,
    role: 'Owner',
    phone: zyonContact.phoneDisplay,
    phoneHref: zyonContact.phoneHref,
    email: zyonContact.email,
    emailHref: zyonContact.emailHref,
    web: 'www.zyonservices.com',
    webHref: 'https://www.zyonservices.com',
  },
  printHint: 'To save this as a PDF, use your browser\u2019s Print and choose Save as PDF.',
} as const
