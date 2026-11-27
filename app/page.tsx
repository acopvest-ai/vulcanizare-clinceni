import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CircleDot, Disc3, MapPin, Phone, ShieldCheck, Wrench } from 'lucide-react'
import { Reveal, WordReveal } from '@/components/motion-reveal'
import { BUSINESS, MobileCall, SiteFooter, SiteHeader } from '@/components/site-chrome'

const services = [
  { slug: 'vulcanizare', icon: Disc3, title: 'Vulcanizare', text: 'Pană? Pierde aer? Adu roata. Găsim de unde suflă și o punem pe picioare.' },
  { slug: 'echilibrare-roti', icon: CircleDot, title: 'Echilibrare roți', text: 'Volanul joacă hora? Echilibrăm roțile și-l învățăm să stea drept.' },
  { slug: 'centrare-roti', icon: Disc3, title: 'Centrare roți', text: 'Mașina trage într-o parte? Verificăm alinierea roților, nu ghicim.' },
  { slug: 'schimb-anvelope', icon: Wrench, title: 'Schimb anvelope', text: 'Schimb de sezon și montaj atent. Tu aduci roțile, noi facem treaba.' },
  { slug: 'reparatii-auto-rapide', icon: Wrench, title: 'Reparații auto rapide', text: 'Mici reparații și verificări. Fără telenovele, cu explicații pe românește.' },
  { slug: 'verificare-frane', icon: ShieldCheck, title: 'Verificare frâne', text: 'Frâna face zgomot? O ascultăm înainte să strige mai tare.' },
]

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: BUSINESS.name,
  telephone: BUSINESS.phone,
  areaServed: [
    { '@type': 'Place', name: 'Clinceni, Ilfov, România' },
    { '@type': 'AdministrativeArea', name: 'București și zona metropolitană' },
    { '@type': 'Place', name: 'Zonă de servicii până la 60 km în jurul Clinceni, Ilfov; disponibilitatea se confirmă telefonic' },
  ],
  knowsLanguage: 'ro',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Vulcanizare și service auto rapid',
    itemListElement: services.map((service) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: service.title } })),
  },
}

export const metadata: Metadata = {
  title: { absolute: 'Service Auto Rapid Clinceni | Vulcanizare & Reparații Auto' },
  description: 'Service Auto Rapid în Clinceni, Ilfov: vulcanizare, echilibrare și centrare roți, schimb anvelope și mici reparații auto. Sună la +40 750 207 089. Zonă de servicii până la 60 km.',
  keywords: ['service auto Clinceni', 'vulcanizare Clinceni', 'vulcanizare Ilfov', 'service auto București', 'echilibrare roți Clinceni', 'centrare roți Ilfov', 'reparații auto rapide Clinceni'],
  openGraph: {
    title: 'Service Auto Rapid · Clinceni. Roata face figuri? O rezolvăm.',
    description: 'Vulcanizare și mici reparații auto în Clinceni, București și zona de până la 60 km.',
    locale: 'ro_RO',
    type: 'website',
  },
}

export default function Home() {
  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <SiteHeader />

      <section className="hero">
        <Image className="hero-photo" src="/garage-hero.png" alt="Mecanic pregătind o roată la Service Auto Rapid" fill priority sizes="100vw" />
        <div className="hero-shade" />
        <div className="hero-grain" />
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-line" /> SERVICE AUTO RAPID · CLINCENI</p>
          <WordReveal text="Roata face figuri?" className="hero-title" />
          <WordReveal text="Noi îi venim de hac." className="hero-title hero-title-accent" eyebrow />
          <Reveal delay={0.48}><p className="hero-lede">Vulcanizare, roți și mici reparații auto. Tu suni. Noi găsim loc. Tu-ți vezi de drum.</p></Reveal>
          <Reveal delay={0.62} className="hero-actions"><a className="button button-orange" href={`tel:${BUSINESS.phoneLink}`}><Phone aria-hidden="true" size={17} /> Sună: +40 750 207 089</a><a className="button button-ghost" href="#servicii">Vezi ce reparăm <ArrowDown aria-hidden="true" size={16} /></a></Reveal>
          <Reveal delay={0.76} className="hero-proof"><span><Check aria-hidden="true" size={14} /> Te primim și fără programare</span><span><Check aria-hidden="true" size={14} /> Clinceni · până la 60 km</span></Reveal>
        </div>
        <div className="hero-stamp" aria-label="Service rapid în Clinceni"><span>FĂRĂ VORBE<br />GOALE</span><Disc3 aria-hidden="true" size={24} /></div>
        <div className="hero-caption">ÎNTÂI VERIFICĂM. APOI REPARĂM.</div>
      </section>

      <div className="service-ticker" aria-label="Vulcanizare · Echilibrare roți · Reparații auto"><div className="ticker-track"><span>VULCANIZARE <Disc3 aria-hidden="true" /></span><span>ECHILIBRARE ROȚI <CircleDot aria-hidden="true" /></span><span>REPARAȚII AUTO <Wrench aria-hidden="true" /></span><span>CLINCENI, ILFOV <MapPin aria-hidden="true" /></span><span aria-hidden="true">VULCANIZARE <Disc3 /></span><span aria-hidden="true">ECHILIBRARE ROȚI <CircleDot /></span><span aria-hidden="true">REPARAȚII AUTO <Wrench /></span><span aria-hidden="true">CLINCENI, ILFOV <MapPin /></span></div></div>

      <section className="quick-strip" aria-label="De ce Service Auto Rapid"><Reveal className="quick-item"><span className="quick-icon"><Disc3 aria-hidden="true" /></span><span><b>Fără bla-bla</b><small>Îți spunem pe șleau</small></span></Reveal><Reveal className="quick-item" delay={0.08}><span className="quick-icon"><MapPin aria-hidden="true" /></span><span><b>Clinceni și împrejurimi</b><small>Zonă de servicii până la 60 km</small></span></Reveal><Reveal className="quick-item" delay={0.16}><span className="quick-icon"><ShieldCheck aria-hidden="true" /></span><span><b>Cu cap și cu grijă</b><small>Siguranța nu-i loc de ghicit</small></span></Reveal></section>

      <section className="services-section" id="servicii">
        <div className="section-heading"><Reveal><p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> ATELIERUL NOSTRU DE TREABĂ</p><h2>Ce face <em>mașina?</em><br />Noi ne prindem.</h2></Reveal><Reveal delay={0.14}><p>De la pană la vibrații și mici reparații. Spui ce-a pățit mașina, noi ne uităm sub capotă — fără basme și fără reparații inventate.</p></Reveal></div>
        <div className="service-grid">{services.map(({ slug, icon: Icon, title, text }, index) => <Reveal className="service-card-wrap" delay={index * 0.055} key={slug}><Link className="service-card" href={`/servicii/${slug}`}><div className="service-card-top"><span className="service-icon"><Icon aria-hidden="true" size={22} /></span><span className="service-number">0{index + 1}</span></div><h3>{title}</h3><p>{text}</p><span className="card-link">Află cum o rezolvăm <ArrowUpRight aria-hidden="true" size={16} /></span></Link></Reveal>)}</div>
        <Reveal className="services-bottom"><span>Nu știi ce-i stricat? Nici nu trebuie să știi.</span><a href={`tel:${BUSINESS.phoneLink}`}>Sună. Ne uităm noi. <ArrowRight aria-hidden="true" size={16} /></a></Reveal>
      </section>

      <section className="promise" id="de-ce-noi"><div className="promise-visual"><div className="promise-image" /><div className="promise-stamp"><span>REPEDE<br />ȘI CORECT</span><Disc3 aria-hidden="true" size={22} /></div><div className="promise-note">GARAGE TALK? NU.<br /><b>REZOLVARE, DA.</b></div></div><div className="promise-copy"><Reveal><p className="eyebrow"><span className="eyebrow-line" /> MEȘTEREȘTE CU CAP</p><h2>Mică belea?<br /><em>Nu-i capăt de lume.</em></h2><p>Service Auto Rapid e atelierul din Clinceni pentru vulcanizare, roți și reparații punctuale. Ne mișcăm iute, vorbim drept și nu-ți vindem povești cu balauri.</p><ul><li><Check aria-hidden="true" size={17} /> Îți explicăm ce-am găsit</li><li><Check aria-hidden="true" size={17} /> Confirmi înainte de lucrare</li><li><Check aria-hidden="true" size={17} /> Ne străduim să-ți găsim loc</li></ul><a className="button button-orange" href={`tel:${BUSINESS.phoneLink}`}>Hai, dă-ne un telefon <ArrowRight aria-hidden="true" size={17} /></a></Reveal></div></section>

      <section className="steps"><div className="steps-title"><Reveal><p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> TREI PAȘI. GATA.</p><h2>Tu suni. <em>Noi ne ocupăm.</em></h2></Reveal></div><div className="steps-grid"><Reveal><span>01</span><h3>Spui ce-a pățit</h3><p>Sună-ne. Două vorbe despre belea și-ți spunem dacă te putem prelua.</p></Reveal><Reveal delay={0.1}><span>02</span><h3>Ne uităm de aproape</h3><p>Verificăm, explicăm omenește și-ți spunem ce merită făcut.</p></Reveal><Reveal delay={0.2}><span>03</span><h3>Pleci pe roți</h3><p>Facem lucrarea confirmată și te întorci la treaba ta.</p></Reveal></div></section>

      <section className="coverage-section" id="zona"><Reveal className="coverage-copy"><p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> DIN CLINCENI, PE O RAZĂ DE PÂNĂ LA 60 KM</p><h2>De prin zonă?<br /><em>Te-ajutăm noi.</em></h2><p>Service Auto Rapid este în Clinceni, lângă București. Deservim Clinceni, localitățile din Ilfov, București și zona din jur — până la 60 km, în funcție de lucrare și disponibilitate.</p><p className="coverage-honesty">Nu ghicim dacă putem ajunge la tine. Sună-ne, spune-ne unde ești și confirmăm înainte.</p><a className="button button-dark" href={`tel:${BUSINESS.phoneLink}`}><Phone aria-hidden="true" size={17} /> Sună pentru zona ta <ArrowRight aria-hidden="true" size={17} /></a></Reveal><Reveal className="coverage-visual" delay={0.15}><div className="range-orbit range-orbit-outer" /><div className="range-orbit range-orbit-middle" /><div className="range-orbit range-orbit-inner" /><div className="range-center"><MapPin aria-hidden="true" size={26} /><b>CLINCENI</b><span>BAZA NOASTRĂ</span></div><div className="range-tag range-tag-north">ILFOV</div><div className="range-tag range-tag-east">BUCUREȘTI</div><div className="range-tag range-tag-south">PÂNĂ LA 60 KM</div></Reveal></section>

      <section className="contact-band" id="contact"><Reveal><p className="eyebrow"><span className="eyebrow-line" /> AI O BELEA CU MAȘINA?</p><h2>Nu sta ca<br /><em>bolovanul.</em></h2></Reveal><Reveal className="contact-action" delay={0.16}><p>Sună la Service Auto Rapid. Îți răspundem omenește și vedem cum îți găsim loc.</p><a className="button button-orange" href={`tel:${BUSINESS.phoneLink}`}><Phone aria-hidden="true" size={17} /> +40 750 207 089</a><span><MapPin aria-hidden="true" size={14} /> Clinceni, Ilfov · București și zonă până la 60 km</span></Reveal><div className="contact-decoration" aria-hidden="true">RAPID<br />SERVICE</div></section>
      <SiteFooter />
      <MobileCall />
    </main>
  )
}
