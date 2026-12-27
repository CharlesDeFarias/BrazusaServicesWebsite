// How people reach Brazusa from the hub page.
// The phone and email are the ones already public on /clean and /condos.
// `whatsapp` stays null until Charles says which number should answer it. While
// it is null, every message button opens a text message to `phone` instead.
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
  whatsapp: null,
  email: 'info@brazusa.com',
}
