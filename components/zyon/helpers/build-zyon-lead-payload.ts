import type { ContactMethod, QuoteFormData } from '@/lib/validators/quote'

export type ZyonPlaceType = 'office' | 'facility' | 'event' | 'moveout' | 'str' | 'other'

export type ZyonLeadInput = {
  name: string
  contact: string
  contactMethod: ContactMethod
  placeType: ZyonPlaceType
  town?: string
  schedule?: string
  notes?: string
  /** Honeypot. Humans never see it; the route drops any submission that fills it. */
  website: string
}

export type ZyonLeadPayload = QuoteFormData & { website: string }

const placeTypeLabels: Record<ZyonPlaceType, string> = {
  office: 'Office',
  facility: 'Facility or building',
  event: 'Event',
  moveout: 'Move-out or post-construction',
  str: 'Short-term rental',
  other: 'Other',
}

// The live validator only knows Brazusa Cleaning's space types, so each Zyon
// place type borrows the closest one. The readable label rides in the notes.
const placeTypeToSpaceType: Record<ZyonPlaceType, string> = {
  office: 'office',
  facility: 'property',
  event: 'other',
  moveout: 'other',
  str: 'str',
  other: 'other',
}

export function labelZyonPlaceType(placeType: ZyonPlaceType): string {
  return placeTypeLabels[placeType]
}

/**
 * Zyon leads reuse the existing /api/quote route under the brazusa-cleaning
 * client (Charles's call, 2026-12-23): no API or integration change, and every
 * lead reaches Charles first, which keeps the commission record automatic.
 * The "ZYON PAGE LEAD" tag is what separates them in the inbox, Airtable and Sheet.
 */
export function buildZyonLeadPayload(lead: ZyonLeadInput): ZyonLeadPayload {
  const town = lead.town?.trim()
  const schedule = lead.schedule?.trim()
  const notes = lead.notes?.trim()

  const taggedNotes = [
    'ZYON PAGE LEAD',
    `Place: ${placeTypeLabels[lead.placeType]}`,
    town && `Town: ${town}`,
    schedule && `When: ${schedule}`,
    notes && `Notes: ${notes}`,
  ]
    .filter(Boolean)
    .join(' | ')

  return {
    clientId: 'brazusa-cleaning',
    name: lead.name.trim(),
    contact: lead.contact.trim(),
    contactMethod: lead.contactMethod,
    spaceType: placeTypeToSpaceType[lead.placeType],
    outcome: 'contact',
    address: town || undefined,
    notes: taggedNotes,
    website: lead.website,
  }
}
