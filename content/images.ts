/**
 * Image slots. Drop a file at `public{src}` and it shows up automatically
 * (ImgSlot checks the file at build time). Until then a styled placeholder renders.
 * Prompts for generating each image: see IMAGINI-AI.md (same ids).
 * `objectPosition` frames tall phone photos inside the slot (CSS object-position).
 */
export type ImageSlot = {
  id: string
  src: string
  alt: string
  ratio: string
  hint: string
  objectPosition?: string
}

const slot = (id: string, alt: string, ratio: string, hint: string): ImageSlot => ({
  id,
  src: `/images/${id}.jpg`,
  alt,
  ratio,
  hint,
})

/** A real photo already in /public, not a generated placeholder. */
const photo = (id: string, src: string, alt: string, ratio: string, hint: string, objectPosition: string): ImageSlot => ({
  id,
  src,
  alt,
  ratio,
  hint,
  objectPosition,
})

export const images = {
  hero: {
    id: 'hero',
    src: '/garage-hero.png',
    alt: 'Mecanic montând o anvelopă pe mașina de demontat la Wheels Auto Service Clinceni',
    ratio: '928/1152',
    hint: 'Hero',
    objectPosition: undefined,
  },
  heroWide: slot('hero-wide', 'Atelierul Wheels Auto Service din Clinceni, seara, cu mașina pe elevator', '16/9', 'Hero desktop, atelier larg'),
  atelier: slot('atelier', 'Interiorul atelierului Wheels Auto Service, curat și organizat', '4/5', 'Atelier, detaliu ordonat'),
  rar: slot('rar', 'Mecanic verificând o mașină pe elevator în service-ul autorizat R.A.R.', '4/5', 'Autorizat R.A.R.'),
  location: photo(
    'fatada',
    '/service-location.jpeg',
    'Fațada Wheels Auto Service din Clinceni, văzută de la stradă',
    '3/4',
    'Fațadă / intrare atelier',
    'center 18%',
  ),
  vulcanizare: photo(
    'vulcanizare',
    '/masina-dejantat-roti.jpeg',
    'Mașina Corghi 321 pe care se demontează anvelopa pentru reparație, la Wheels Auto Service Clinceni',
    '4/5',
    'Vulcanizare',
    'center 38%',
  ),
  'schimb-anvelope': photo(
    'schimb-anvelope',
    '/masina-dejantat-roti.jpeg',
    'Mașina Corghi 321 de montat și demontat anvelope, în atelierul din Clinceni',
    '4/5',
    'Schimb anvelope',
    'center 38%',
  ),
  'echilibrare-roti': photo(
    'echilibrare-roti',
    '/masina-echilibrat-roti.jpeg',
    'Mașina de echilibrat roți cu computer, în atelierul din Clinceni',
    '4/5',
    'Echilibrare',
    'center 58%',
  ),
  /** Placeholder until a real alignment-stand photo is dropped at public/images/geometrie-auto.jpg. */
  'geometrie-auto': slot(
    'geometrie-auto',
    'Stand de geometrie roți în atelierul Wheels Auto Service din Clinceni',
    '4/5',
    'Geometrie auto',
  ),
  'revizii-schimb-ulei-filtre': slot('revizii-ulei-filtre', 'Schimb de ulei de motor și filtre la revizie', '4/5', 'Revizie ulei + filtre'),
  'aer-conditionat': photo(
    'aer-conditionat',
    '/aparat-incarcat-freon-auti.jpeg',
    'Stația CTR Kheos Plus de încărcat instalația de aer condiționat, în atelierul din Clinceni',
    '4/5',
    'Aer condiționat',
    'center 36%',
  ),
  'reparatii-auto-rapide': slot('reparatii-rapide', 'Mecanic lucrând sub capota unei mașini', '4/5', 'Mici reparații'),
  'indreptat-jante': photo(
    'indreptat-jante',
    '/masina-indreptat-jante.jpeg',
    'Mașina de îndreptat jante din atelierul Wheels Auto Service Clinceni',
    '4/5',
    'Îndreptat jante',
    'center 42%',
  ),
} satisfies Record<string, ImageSlot>

export type ImageKey = keyof typeof images
