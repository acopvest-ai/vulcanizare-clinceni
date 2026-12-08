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
  /** Second workshop photo, stacked under the main image. */
  extraImage?: ImageKey
}

export const services: Service[] = [
  {
    slug: 'vulcanizare',
    image: 'vulcanizare',
    name: 'Vulcanizare',
    short: 'Pană, cui, roată care pierde aer. Găsim cauza și îți spunem direct dacă anvelopa se repară.',
    title: 'Vulcanizare Clinceni și Bragadiru, Ilfov',
    metaDescription: 'Service vulcanizare în Clinceni și Bragadiru, Ilfov, lângă București. Reparații anvelope, pene, roți care pierd aer. Service autorizat R.A.R. Sună: +40 750 207 089.',
    keywords: ['vulcanizare Clinceni', 'vulcanizare Bragadiru', 'service vulcanizare Clinceni Bragadiru', 'vulcanizare Ilfov', 'vulcanizare lângă București', 'reparație pană Clinceni'],
    h1: 'Vulcanizare în Clinceni și Bragadiru.',
    intro: 'Pană, cui în anvelopă sau o roată care pierde aer peste noapte. Aduci mașina, căutăm cauza și reparăm doar când anvelopa permite o reparație sigură.',
    heading: 'Reparăm ce se poate repara. Restul îți spunem pe față.',
    paragraphs: [
      'Verificăm anvelopa pe interior și exterior, găsim locul exact pe unde pierde aer și îți spunem dacă reparația e sigură. Nu peticim o anvelopă care trebuie schimbată. Pentru reparație, anvelopa coboară de pe jantă pe mașina Corghi din atelier, ca să vedem interiorul, nu doar gaura de afară.',
      'Atelierul este pe Șoseaua Clinceni, în Ilfov, și lucrează pentru Clinceni și Bragadiru. Vin la noi și șoferi din Cornetu, Domnești și din sudul Bucureștiului. Sună înainte și îți spunem când te putem primi.',
    ],
    includes: ['Identificare pierdere de aer', 'Reparație pană (când e sigur)', 'Verificare jantă și valvă', 'Umflare la presiunea corectă'],
    signs: ['Roata pierde presiune în câteva zile.', 'Ai călcat un cui sau un obiect ascuțit.', 'Anvelopa are o tăietură, o umflătură sau uzură ciudată.'],
  },
  {
    slug: 'schimb-anvelope',
    image: 'schimb-anvelope',
    name: 'Schimb anvelope',
    short: 'Schimb de sezon, montaj și demontaj pe jantă, cu verificarea stării fiecărui cauciuc.',
    title: 'Schimb anvelope Clinceni și Bragadiru, Ilfov',
    metaDescription: 'Schimb și montaj anvelope în Clinceni și Bragadiru, Ilfov. Schimb de sezon vară / iarnă, montaj pe jantă, echilibrare. Wheels Auto Service: +40 750 207 089.',
    keywords: ['schimb anvelope Clinceni', 'schimb anvelope Bragadiru', 'montaj anvelope Ilfov', 'schimb cauciucuri de iarnă', 'anvelope de sezon Clinceni'],
    h1: 'Schimb anvelope în Clinceni și Bragadiru.',
    intro: 'Vară, iarnă sau set nou. Montăm atent pe jantă, fără zgârieturi, și îți spunem sincer dacă vreun cauciuc și-a terminat treaba.',
    heading: 'Schimbul de sezon, făcut fără grabă proastă.',
    paragraphs: [
      'La fiecare schimb verificăm profilul, vârsta anvelopei și eventualele deformări. Dacă vedem ceva, îți arătăm direct pe roată. Montajul se face pe un Corghi 321: janta stă pe platou.',
      'În perioadele aglomerate de sezon, sună sau scrie pe WhatsApp înainte. Îți găsim o oră și nu stai la coadă. Dacă janta e lovită, o îndreptăm pe mașina de jante înainte de montaj: o jantă strâmbă nu ține presiunea și nu se echilibrează.',
    ],
    includes: ['Demontare și montare pe jantă', 'Verificare profil și uzură', 'Îndreptat jantă lovită, înainte de montaj', 'Echilibrare după montaj', 'Presiune reglată corect'],
    extraImage: 'indreptat-jante',
    signs: ['Vine sezonul rece sau cel cald.', 'Ai cumpărat anvelope noi și cauți montaj.', 'Pleci la drum lung și vrei roțile verificate.'],
  },
  {
    slug: 'echilibrare-roti',
    image: 'echilibrare-roti',
    name: 'Echilibrare roți',
    short: 'Volanul vibrează la viteză? Echilibrăm roțile pe mașină dedicată și scăpăm de tremurat.',
    title: 'Echilibrare roți Clinceni și Bragadiru, Ilfov',
    metaDescription: 'Echilibrare roți în Clinceni și Bragadiru, Ilfov, lângă București. Scapi de vibrațiile din volan. Service autorizat R.A.R. Sună: +40 750 207 089.',
    keywords: ['echilibrare roți Clinceni', 'echilibrare roți Bragadiru', 'echilibrare roți Ilfov', 'vibrații volan', 'echilibrare anvelope București'],
    h1: 'Echilibrare roți în Clinceni și Bragadiru.',
    intro: 'Dacă volanul tremură la anumite viteze, roțile sunt de obicei dezechilibrate. Le punem pe mașina de echilibrat și corectăm cu greutăți.',
    heading: 'Drum drept, volan liniștit.',
    paragraphs: [
      'O roată dezechilibrată obosește suspensia și uzează anvelopa inegal. Echilibrarea durează puțin și se simte imediat la volan. Roata se învârte pe mașina din atelier, computerul arată unde lipsește greutatea, punem greutățile și o verificăm încă o dată.',
      'Recomandăm echilibrarea la fiecare montaj de anvelope și ori de câte ori simți vibrații noi.',
    ],
    includes: ['Echilibrare pe mașină dedicată', 'Greutăți adezive sau cu clips', 'Verificare jantă', 'Test la final'],
    signs: ['Volanul sau caroseria vibrează la 80–120 km/h.', 'Ai schimbat anvelopele de curând.', 'Vezi uzură neuniformă pe banda de rulare.'],
  },
  {
    slug: 'geometrie-auto',
    image: 'geometrie-auto',
    name: 'Geometrie auto',
    short: 'Mașina trage într-o parte sau anvelopele se uzează pe muchie? Măsurăm unghiurile și le reglăm.',
    title: 'Geometrie auto Clinceni și Bragadiru, Ilfov',
    metaDescription:
      'Geometrie roți în Clinceni și Bragadiru, Ilfov, lângă București. Reglaj unghiuri când mașina trage într-o parte sau anvelopele se uzează inegal. Sună: +40 750 207 089.',
    keywords: ['geometrie auto Clinceni', 'geometrie auto Bragadiru', 'geometrie roți Ilfov', 'reglaj direcție Clinceni', 'geometrie roți lângă București'],
    h1: 'Geometrie auto în Clinceni și Bragadiru.',
    intro:
      'Dacă mașina trage într-o parte sau anvelopele se tocesc pe muchie, unghiurile roților nu mai sunt cele din fabrică. Le măsurăm și le reglăm.',
    heading: 'Roți drepte, anvelope care țin cât trebuie.',
    paragraphs: [
      'Geometria nu e același lucru cu echilibrarea. Echilibrarea scoate vibrația din roată. Geometria pune roțile în unghiurile corecte, ca mașina să meargă drept și cauciucurile să se uzeze uniform.',
      'După o groapă, o bordură sau o schimbare de piese la direcție, unghiurile se mută. Măsurăm, îți arătăm ce e în afara valorilor și reglăm doar ce se poate regla pe mașina ta. Dacă o piesă e uzată și nu ține reglajul, îți spunem înainte.',
    ],
    includes: ['Măsurare unghiuri', 'Reglaj convergență', 'Verificare după groapă sau bordură', 'Control uzură anvelope'],
    signs: [
      'Mașina trage stânga sau dreapta pe drum drept.',
      'Volanul stă strâmb când mergi drept.',
      'Anvelopele se uzează pe interior sau pe exterior.',
    ],
  },
  {
    slug: 'revizii-schimb-ulei-filtre',
    image: 'revizii-schimb-ulei-filtre',
    name: 'Revizii · ulei și filtre',
    short: 'Revizie periodică: schimb ulei de motor și filtre de ulei, aer, habitaclu și combustibil.',
    title: 'Revizie auto, schimb ulei și filtre Clinceni și Bragadiru',
    metaDescription: 'Revizii auto în Clinceni și Bragadiru, Ilfov: schimb ulei de motor, filtru ulei, aer, habitaclu și combustibil. Service autorizat R.A.R. Sună: +40 750 207 089.',
    keywords: ['schimb ulei Clinceni', 'schimb ulei Bragadiru', 'revizie auto Clinceni', 'schimb filtre Ilfov', 'revizie auto Bragadiru', 'schimb ulei lângă București'],
    h1: 'Revizii auto în Clinceni și Bragadiru.',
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
    title: 'Încărcare aer condiționat auto Clinceni și Bragadiru',
    metaDescription: 'Încărcare și completare instalații aer condiționat auto în Clinceni și Bragadiru, Ilfov. A/C care nu mai răcește? Sună Wheels Auto Service: +40 750 207 089.',
    keywords: ['încărcare freon Clinceni', 'încărcare freon Bragadiru', 'încărcare aer condiționat auto Ilfov', 'completare AC auto', 'freon auto lângă București'],
    h1: 'Aer condiționat auto în Clinceni și Bragadiru.',
    intro: 'A/C-ul suflă cald sau răcește slab? Verificăm instalația, apoi o încărcăm sau o completăm cu agent frigorific la cantitatea corectă.',
    heading: 'Rece din nou, fără să ghicim cantitatea.',
    paragraphs: [
      'Încărcăm instalația pe stația CTR Kheos Plus din atelier. Recuperează agentul vechi, face vid și reîncarcă cantitatea de pe eticheta mașinii, nu „după ureche”.',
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
    title: 'Mici reparații auto Clinceni și Bragadiru, Ilfov',
    metaDescription: 'Mici reparații și verificări auto în Clinceni și Bragadiru, Ilfov, lângă București. Service autorizat R.A.R. Sună Wheels Auto Service: +40 750 207 089.',
    keywords: ['service auto Clinceni', 'service auto Bragadiru', 'mici reparații auto Ilfov', 'mecanic auto Clinceni', 'mecanic auto Bragadiru'],
    h1: 'Mici reparații în Clinceni și Bragadiru.',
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
