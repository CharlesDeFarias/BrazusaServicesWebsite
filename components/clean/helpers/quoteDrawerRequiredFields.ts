// The fields /api/quote requires from the Brazusa quote drawer, checked in the
// browser so a visitor is told what is missing instead of losing the request
// to a server error. Space type is required by lib/validators/quote.ts.
export type QuoteDrawerRequiredFields = { name: string; contact: string; spaceType: string }

export function findMissingQuoteDrawerField(fields: QuoteDrawerRequiredFields): string | null {
  if (!fields.name.trim() || !fields.contact.trim()) return 'Please add your name and a way to reach you.'
  if (!fields.spaceType) return 'Please pick a type of space. If none fits, choose Other.'
  return null
}
