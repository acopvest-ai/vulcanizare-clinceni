/**
 * Single source of truth for business facts.
 * Values wrapped in [ ] are PLACEHOLDERS: replace them before going live.
 */
export const BUSINESS = {
  name: 'Wheels Auto Service',
  short: 'SAR',
  phone: '+40 750 207 089',
  phoneLink: '+40750207089',
  whatsapp: '40750207089',
  locality: 'Clinceni',
  /** Towns the workshop serves. The street address stays in Clinceni. */
  area: 'Clinceni și Bragadiru',
  region: 'Ilfov',
  street: 'Șoseaua Clinceni 16a',
  road: 'DJ401',
  postalCode: '077060',
  // TODO: completează numărul autorizației R.A.R.
  rarNumber: '[nr. autorizație R.A.R.]',
  // TODO: completează programul real
  hours: [
    { days: 'Luni – Vineri', time: '[08:00 – 18:00]' },
    { days: 'Sâmbătă', time: '[09:00 – 14:00]' },
    { days: 'Duminică', time: 'Închis' },
  ],
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Șoseaua Clinceni 16a, DJ401, 077060 Clinceni, Ilfov')}`,
} as const

/** Street, road, postal code and town, in the order used on the site. */
export const addressLine = `${BUSINESS.street}, ${BUSINESS.road}, ${BUSINESS.postalCode} ${BUSINESS.locality}`

export const postalAddress = {
  '@type': 'PostalAddress' as const,
  streetAddress: `${BUSINESS.street}, ${BUSINESS.road}`,
  postalCode: BUSINESS.postalCode,
  addressLocality: BUSINESS.locality,
  addressRegion: BUSINESS.region,
  addressCountry: 'RO',
}

export const DEFAULT_WA_MESSAGE = 'Bună ziua! Aș vrea să programez mașina la Wheels Auto Service, vulcanizare Clinceni și Bragadiru.'

export const whatsappLink = (message: string = DEFAULT_WA_MESSAGE) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`

export const telLink = `tel:${BUSINESS.phoneLink}`
