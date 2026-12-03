/**
 * Image slots. Drop a file at `public{src}` and it shows up automatically
 * (ImgSlot checks the file at build time). Until then a styled placeholder renders.
 * Prompts for generating each image: see IMAGINI-AI.md (same ids).
 */
export type ImageSlot = { id: string; src: string; alt: string; ratio: string; hint: string }

const slot = (id: string, alt: string, ratio: string, hint: string): ImageSlot => ({
  id,
  src: `/images/${id}.jpg`,
  alt,
  ratio,
  hint,
})

export const images = {
  hero: { id: 'hero', src: '/garage-hero.png', alt: 'Mecanic montând o anvelopă pe mașina de demontat la Wheels Auto Service Clinceni', ratio: '928/1152', hint: 'Hero' },
  heroWide: slot('hero-wide', 'Atelierul Wheels Auto Service din Clinceni, seara, cu mașina pe elevator', '16/9', 'Hero desktop, atelier larg'),
  atelier: slot('atelier', 'Interiorul atelierului Wheels Auto Service, curat și organizat', '4/5', 'Atelier, detaliu ordonat'),
  rar: slot('rar', 'Mecanic verificând o mașină pe elevator în service-ul autorizat R.A.R.', '4/5', 'Autorizat R.A.R.'),
  location: slot('fatada', 'Fațada service-ului Wheels Auto Service din Clinceni, Ilfov', '16/10', 'Fațadă / intrare atelier'),
  vulcanizare: slot('vulcanizare', 'Reparație de anvelopă la vulcanizare, Clinceni', '4/5', 'Vulcanizare'),
  'schimb-anvelope': slot('schimb-anvelope', 'Montaj anvelope pe jantă la Wheels Auto Service', '4/5', 'Schimb anvelope'),
  'echilibrare-roti': slot('echilibrare-roti', 'Roată pe mașina de echilibrat', '4/5', 'Echilibrare'),
  'centrare-roti': slot('centrare-roti', 'Verificarea alinierii roților', '4/5', 'Centrare'),
  'revizii-schimb-ulei-filtre': slot('revizii-ulei-filtre', 'Schimb de ulei de motor și filtre la revizie', '4/5', 'Revizie ulei + filtre'),
  'aer-conditionat': slot('aer-conditionat', 'Încărcarea instalației de aer condiționat auto cu stația dedicată', '4/5', 'Aer condiționat'),
  'reparatii-auto-rapide': slot('reparatii-rapide', 'Mecanic lucrând sub capota unei mașini', '4/5', 'Mici reparații'),
} satisfies Record<string, ImageSlot>

export type ImageKey = keyof typeof images
