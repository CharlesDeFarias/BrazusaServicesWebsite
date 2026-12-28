// How people reach Brazusa from the hub page.
// The phone and email are the ones already public on /clean and /condos.
// `whatsapp` is the number Charles chose on 12/28/2026 to answer the message
// buttons. Set it to null and they go back to text messages (phones) and email
// (computers).
export type HubContact = {
  phone: string
  phoneDisplay: string
  /** Digits only, with country code, e.g. '17815550100'. */
  whatsapp: string | null
  email: string
}

export const hubContact: HubContact = {
  phone: '+17816867189',
  phoneDisplay: '781-686-7189',
  whatsapp: '16175797682',
  email: 'info@brazusa.com',
}
