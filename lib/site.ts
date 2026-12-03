/**
 * Single source of truth for business facts.
 * Values wrapped in [ ] are PLACEHOLDERS: replace them before going live.
 */
export const BUSINESS = {
  name: 'Service Auto Rapid',
  short: 'SAR',
  phone: '+40 750 207 089',
  phoneLink: '+40750207089',
  whatsapp: '40750207089',
  locality: 'Clinceni',
  region: 'Ilfov',
  // TODO: completează adresa exactă (stradă, număr)
  street: '[Strada și numărul]',
  // TODO: completează numărul autorizației R.A.R.
  rarNumber: '[nr. autorizație R.A.R.]',
  // TODO: completează programul real
  hours: [
    { days: 'Luni – Vineri', time: '[08:00 – 18:00]' },
    { days: 'Sâmbătă', time: '[09:00 – 14:00]' },
    { days: 'Duminică', time: 'Închis' },
  ],
  // TODO: link Google Maps către atelier
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Service+Auto+Rapid+Clinceni',
} as const

export const DEFAULT_WA_MESSAGE = 'Bună ziua! Aș vrea să programez mașina la Service Auto Rapid Clinceni.'

export const whatsappLink = (message: string = DEFAULT_WA_MESSAGE) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`

export const telLink = `tel:${BUSINESS.phoneLink}`
