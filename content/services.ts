import type { ImageKey } from './images'

export type Service = {
  slug: string
  image: ImageKey
  name: string
  short: string
  title: string
  metaDescription: string
  keywords: string[]
  h1: string
  intro: string
  heading: string
  paragraphs: string[]
  includes: string[]
  signs: string[]
}

export const services: Service[] = [
  {
    slug: 'vulcanizare',
    image: 'vulcanizare',
    name: 'Vulcanizare',
    short: 'Pană, cui, roată care pierde aer. Găsim cauza și îți spunem direct dacă anvelopa se repară.',
    title: 'Vulcanizare Clinceni, Ilfov',
    metaDescription: 'Vulcanizare în Clinceni, Ilfov, lângă București. Reparații anvelope, pene, roți care pierd aer. Service autorizat R.A.R. Sună: +40 750 207 089.',
    keywords: ['vulcanizare Clinceni', 'vulcanizare Ilfov', 'vulcanizare lângă București', 'reparație pană Clinceni'],
    h1: 'Vulcanizare în Clinceni.',
    intro: 'Pană, cui în anvelopă sau o roată care pierde aer peste noapte. Aduci mașina, căutăm cauza și reparăm doar când anvelopa permite o reparație sigură.',
    heading: 'Reparăm ce se poate repara. Restul îți spunem pe față.',
    paragraphs: [
      'Verificăm anvelopa pe interior și exterior, găsim locul exact pe unde pierde aer și îți spunem dacă reparația e sigură. Nu peticim o anvelopă care trebuie schimbată.',
      'Atelierul este în Clinceni, Ilfov. Vin la noi șoferi din Clinceni, Bragadiru, Cornetu, Domnești și din sudul Bucureștiului. Sună înainte și îți spunem când te putem primi.',
    ],
    includes: ['Identificare pierdere de aer', 'Reparație pană (când e sigur)', 'Verificare jantă și valvă', 'Umflare la presiunea corectă'],
    signs: ['Roata pierde presiune în câteva zile.', 'Ai călcat un cui sau un obiect ascuțit.', 'Anvelopa are o tăietură, o umflătură sau uzură ciudată.'],
  },
  {
    slug: 'schimb-anvelope',
    image: 'schimb-anvelope',
    name: 'Schimb anvelope',
    short: 'Schimb de sezon, montaj și demontaj pe jantă, cu verificarea stării fiecărui cauciuc.',
    title: 'Schimb anvelope Clinceni, Ilfov',
    metaDescription: 'Schimb și montaj anvelope în Clinceni, Ilfov. Schimb de sezon vară / iarnă, montaj pe jantă, echilibrare. Wheels Auto Service: +40 750 207 089.',
    keywords: ['schimb anvelope Clinceni', 'montaj anvelope Ilfov', 'schimb cauciucuri de iarnă', 'anvelope de sezon Clinceni'],
    h1: 'Schimb anvelope în Clinceni.',
    intro: 'Vară, iarnă sau set nou. Montăm atent pe jantă, fără zgârieturi, și îți spunem sincer dacă vreun cauciuc și-a terminat treaba.',
    heading: 'Schimbul de sezon, făcut fără grabă proastă.',
    paragraphs: [
      'La fiecare schimb verificăm profilul, vârsta anvelopei și eventualele deformări. Dacă vedem ceva, îți arătăm direct pe roată.',
      'În perioadele aglomerate de sezon, sună sau scrie pe WhatsApp înainte. Îți găsim o oră și nu stai la coadă.',
    ],
    includes: ['Demontare și montare pe jantă', 'Verificare profil și uzură', 'Echilibrare după montaj', 'Presiune reglată corect'],
    signs: ['Vine sezonul rece sau cel cald.', 'Ai cumpărat anvelope noi și cauți montaj.', 'Pleci la drum lung și vrei roțile verificate.'],
  },
  {
    slug: 'echilibrare-roti',
    image: 'echilibrare-roti',
    name: 'Echilibrare roți',
    short: 'Volanul vibrează la viteză? Echilibrăm roțile pe mașină dedicată și scăpăm de tremurat.',
    title: 'Echilibrare roți Clinceni, Ilfov',
    metaDescription: 'Echilibrare roți în Clinceni, Ilfov, lângă București. Scapi de vibrațiile din volan. Service autorizat R.A.R. Sună: +40 750 207 089.',
    keywords: ['echilibrare roți Clinceni', 'echilibrare roți Ilfov', 'vibrații volan', 'echilibrare anvelope București'],
    h1: 'Echilibrare roți în Clinceni.',
    intro: 'Dacă volanul tremură la anumite viteze, roțile sunt de obicei dezechilibrate. Le punem pe mașina de echilibrat și corectăm cu greutăți.',
    heading: 'Drum drept, volan liniștit.',
    paragraphs: [
      'O roată dezechilibrată obosește suspensia și uzează anvelopa inegal. Echilibrarea durează puțin și se simte imediat la volan.',
      'Recomandăm echilibrarea la fiecare montaj de anvelope și ori de câte ori simți vibrații noi.',
    ],
    includes: ['Echilibrare pe mașină dedicată', 'Greutăți adezive sau cu clips', 'Verificare jantă', 'Test la final'],
    signs: ['Volanul sau caroseria vibrează la 80–120 km/h.', 'Ai schimbat anvelopele de curând.', 'Vezi uzură neuniformă pe banda de rulare.'],
  },
  {
    slug: 'centrare-roti',
    image: 'centrare-roti',
    name: 'Centrare roți',
    short: 'Mașina trage într-o parte sau volanul stă strâmb? Verificăm alinierea, nu ghicim.',
    title: 'Centrare roți Clinceni, Ilfov',
    metaDescription: 'Centrare și verificare roți în Clinceni, Ilfov. Mașina trage într-o parte? Verificăm alinierea. Sună Wheels Auto Service: +40 750 207 089.',
    keywords: ['centrare roți Clinceni', 'aliniere roți Ilfov', 'mașina trage într-o parte', 'geometrie roți București'],
    h1: 'Centrare roți în Clinceni.',
    intro: 'O groapă sau o bordură poate strica alinierea. Mașina trage într-o parte, iar anvelopele se mănâncă pe o margine. Verificăm și reglăm.',
    heading: 'Aliniere corectă, anvelope care țin mai mult.',
    paragraphs: [
      'Înainte de orice reglaj ne uităm la simptome și la uzura anvelopelor. Dacă problema vine din altă parte, îți spunem direct.',
      'Dacă e nevoie de o verificare pe care nu o facem noi, îți spunem pe față și te îndrumăm.',
    ],
    includes: ['Verificare simptome la drum', 'Inspecție uzură anvelope', 'Reglaj aliniere', 'Test final'],
    signs: ['Mașina trage stânga sau dreapta pe drum drept.', 'Volanul nu stă drept când mergi înainte.', 'Anvelopele se uzează mai tare pe o margine.'],
  },
  {
    slug: 'revizii-schimb-ulei-filtre',
    image: 'revizii-schimb-ulei-filtre',
    name: 'Revizii · ulei și filtre',
    short: 'Revizie periodică: schimb ulei de motor și filtre de ulei, aer, habitaclu și combustibil.',
    title: 'Revizie auto, schimb ulei și filtre Clinceni',
    metaDescription: 'Revizii auto în Clinceni, Ilfov: schimb ulei de motor, filtru ulei, aer, habitaclu și combustibil. Service autorizat R.A.R. Sună: +40 750 207 089.',
    keywords: ['schimb ulei Clinceni', 'revizie auto Clinceni', 'schimb filtre Ilfov', 'revizie auto Bragadiru', 'schimb ulei lângă București'],
    h1: 'Revizii auto în Clinceni.',
    intro: 'Schimb de ulei și filtre, făcut la timp și cu piesele potrivite pentru motorul tău. Îți spunem ce ulei punem și de ce.',
    heading: 'Uleiul curat e cea mai ieftină reparație.',
    paragraphs: [
      'Respectăm specificația producătorului pentru vâscozitate și normă. Poți aduce și uleiul sau filtrele tale, dacă preferi.',
      'La fiecare revizie aruncăm o privire și la nivelurile de lichide, la curele și la eventualele scurgeri. Dacă vedem ceva, îți spunem înainte să ne apucăm de altceva.',
    ],
    includes: ['Schimb ulei de motor', 'Filtru de ulei', 'Filtru de aer și de habitaclu', 'Filtru de combustibil (la cerere)', 'Verificare niveluri lichide', 'Resetare indicator service (unde se poate)'],
    signs: ['S-a aprins indicatorul de service.', 'Au trecut 10.000–15.000 km sau un an de la ultima revizie.', 'Ai cumpărat mașina și nu știi istoricul.'],
  },
  {
    slug: 'aer-conditionat',
    image: 'aer-conditionat',
    name: 'Aer condiționat',
    short: 'Încărcare și completare instalație A/C, cu verificarea instalației înainte.',
    title: 'Încărcare aer condiționat auto Clinceni',
    metaDescription: 'Încărcare și completare instalații aer condiționat auto în Clinceni, Ilfov. A/C care nu mai răcește? Sună Wheels Auto Service: +40 750 207 089.',
    keywords: ['încărcare freon Clinceni', 'încărcare aer condiționat auto Ilfov', 'completare AC auto', 'freon auto lângă București'],
    h1: 'Aer condiționat auto în Clinceni.',
    intro: 'A/C-ul suflă cald sau răcește slab? Verificăm instalația, apoi o încărcăm sau o completăm cu agent frigorific la cantitatea corectă.',
    heading: 'Rece din nou, fără să ghicim cantitatea.',
    paragraphs: [
      'Încărcăm instalația cu stație dedicată. Golim, facem vid și reîncărcăm cu cantitatea indicată de producător, nu „după ureche”.',
      'Dacă instalația pierde agent frigorific, îți spunem. O încărcare peste o scurgere ține puțin, iar noi nu-ți vindem soluții de-o săptămână.',
    ],
    includes: ['Verificare presiune instalație', 'Recuperare și vidare', 'Încărcare la cantitatea corectă', 'Completare agent frigorific', 'Test temperatură la guri'],
    signs: ['Aerul condiționat suflă cald sau călduț.', 'Răcește doar la turații mari.', 'N-a mai fost încărcat de 2–3 ani.'],
  },
  {
    slug: 'reparatii-auto-rapide',
    image: 'reparatii-auto-rapide',
    name: 'Mici reparații',
    short: 'Zgomote, becuri, martori aprinși, intervenții punctuale făcute fără amânare.',
    title: 'Mici reparații auto Clinceni, Ilfov',
    metaDescription: 'Mici reparații și verificări auto în Clinceni, Ilfov, lângă București. Service autorizat R.A.R. Sună Wheels Auto Service: +40 750 207 089.',
    keywords: ['service auto Clinceni', 'mici reparații auto Ilfov', 'mecanic auto Clinceni', 'service auto Bragadiru'],
    h1: 'Mici reparații în Clinceni.',
    intro: 'Un zgomot nou, un bec ars sau un martor aprins. Ne uităm, îți explicăm ce am găsit și lucrăm doar după ce confirmi.',
    heading: 'Intervenții punctuale, explicate pe românește.',
    paragraphs: [
      'Nu orice problemă cere o reparație cât o saga. Facem verificări și intervenții punctuale, cu prețul spus înainte.',
      'Dacă lucrarea depășește ce facem în atelier, îți spunem direct, fără să te ținem pe loc.',
    ],
    includes: ['Diagnostic vizual', 'Înlocuire becuri și consumabile', 'Verificări înainte de drum', 'Intervenții punctuale'],
    signs: ['Ai auzit un zgomot nou.', 'S-a aprins un martor în bord.', 'Ai nevoie de o intervenție mică, azi.'],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
