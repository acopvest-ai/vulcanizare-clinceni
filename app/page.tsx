import fs from 'node:fs'
import path from 'node:path'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Hero } from '@/components/home/hero'
import { Reveal } from '@/components/motion/reveal'
import { MobileCall, SiteFooter, SiteHeader } from '@/components/site/chrome'
import { ArrowRight, ArrowUpRight, CheckIcon, PhoneIcon, PinIcon, WhatsAppIcon } from '@/components/site/icons'
import { ImgSlot } from '@/components/site/img-slot'
import { RarSeal } from '@/components/site/rar-seal'
import { images, type ImageKey } from '@/content/images'
import { services } from '@/content/services'
import { addressLine, BUSINESS, postalAddress, telLink, whatsappLink } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Wheels Auto Service Clinceni Bragadiru | Service autorizat R.A.R. · Vulcanizare, Geometrie, Revizii, A/C' },
  description:
    'Service vulcanizare autorizat R.A.R. în Clinceni și Bragadiru, Ilfov: geometrie roți, schimb anvelope, echilibrare, revizii cu schimb ulei și filtre, încărcare aer condiționat. Sună: +40 750 207 089.',
  keywords: [
    'service auto Clinceni',
    'service autorizat RAR Clinceni',
    'vulcanizare Clinceni',
    'vulcanizare Bragadiru',
    'service vulcanizare Clinceni Bragadiru',
    'geometrie auto Clinceni',
    'schimb ulei Clinceni',
    'încărcare freon Clinceni',
    'service auto Ilfov',
    'service auto Bragadiru',
  ],
  openGraph: {
    title: 'Wheels Auto Service · Clinceni și Bragadiru. Service autorizat R.A.R.',
    description: 'Service vulcanizare, geometrie roți, revizii, schimb ulei și filtre, încărcare A/C. Atelier autorizat R.A.R. pentru Clinceni și Bragadiru.',
    locale: 'ro_RO',
    type: 'website',
  },
}

const heroImage = fs.existsSync(path.join(process.cwd(), 'public', images.heroWide.src)) ? images.heroWide : images.hero

const schema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: BUSINESS.name,
  telephone: BUSINESS.phone,
  address: postalAddress,
  areaServed: ['Clinceni', 'Bragadiru', 'Cornetu', 'Domnești', 'Ilfov', 'București'],
  knowsLanguage: 'ro',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicii auto',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name } })),
  },
}

const ticker = ['Vulcanizare', 'Geometrie', 'Revizii', 'Schimb ulei', 'Filtre', 'Aer condiționat', 'Echilibrare', 'Autorizat R.A.R.']

const steps = [
  { n: '01', t: 'Suni sau scrii', d: 'Spui ce are mașina. Îți spunem pe loc dacă și când te putem primi.' },
  { n: '02', t: 'Verificăm', d: 'Ne uităm, îți explicăm ce am găsit și îți spunem prețul înainte.' },
  { n: '03', t: 'Confirmi, lucrăm', d: 'Facem doar ce ai aprobat. Pleci cu mașina și cu explicațiile.' },
]

/** Real machines from the workshop. Each card links to the service that uses it. */
const machines: { image: ImageKey; name: string; line: string; href: string }[] = [
  { image: 'schimb-anvelope', name: 'Corghi 321', line: 'Montaj și demontaj, janta pe platou.', href: '/servicii/schimb-anvelope' },
  { image: 'echilibrare-roti', name: 'Mașină de echilibrat', line: 'Computerul arată unde lipsește greutatea.', href: '/servicii/echilibrare-roti' },
  { image: 'aer-conditionat', name: 'CTR Kheos Plus', line: 'Vid și încărcare la cantitatea de pe mașină.', href: '/servicii/aer-conditionat' },
  { image: 'indreptat-jante', name: 'Îndreptat jante', line: 'Janta lovită se îndreaptă înainte de montaj.', href: '/servicii/schimb-anvelope' },
]

export default function Home() {
  return (
    <main id="continut">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />
      <Hero image={heroImage} />

      {/* Ticker */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i}>
              {t}
              <i />
            </span>
          ))}
        </div>
      </div>

      {/* Manifesto: letter fill on scroll */}
      <Reveal className="manifesto container" data-palette="carbon" aria-label="Despre noi">
        <p className="label" data-fade>
          <span className="label-line" /> Atelierul
        </p>
        <p className="manifesto-text" data-fill>
          Un atelier mic pentru Clinceni și Bragadiru, <span className="accent">autorizat R.A.R.</span>, care face puține lucruri și le face bine. Roți, geometrie, revizii, aer condiționat. Îți spunem ce am găsit <em>înainte</em> să punem mâna pe cheie.
        </p>
      </Reveal>

      {/* Services */}
      <Reveal className="services container" id="servicii" data-palette="bone">
        <div className="section-head">
          <p className="label" data-fade>
            <span className="label-line" /> Servicii · 0{services.length}
          </p>
          <h2 className="display" data-split>
            Ce facem <em>în atelier.</em>
          </h2>
          <p className="section-lede" data-fade data-delay="0.15">
            Fără liste nesfârșite. Doar lucrările pe care le facem zilnic și le putem garanta.
          </p>
        </div>
        <ol className="service-rows">
          {services.map((s, i) => (
            <li key={s.slug} data-fade>
              <Link className="service-row" href={`/servicii/${s.slug}`}>
                <span className="service-row-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="service-row-name">{s.name}</span>
                <span className="service-row-short">{s.short}</span>
                <span className="service-row-go">
                  <ArrowUpRight />
                </span>
              </Link>
              <span className="service-row-rule" data-line />
            </li>
          ))}
        </ol>
      </Reveal>

      {/* Workshop machines: the proof behind the service list */}
      <Reveal className="utilaje container" id="utilaje" data-palette="bone">
        <div className="section-head">
          <p className="label" data-fade>
            <span className="label-line" /> Utilaje
          </p>
          <h2 className="display" data-split>
            Utilajele <em>din atelier.</em>
          </h2>
          <p className="section-lede" data-fade data-delay="0.15">
            Montajul, echilibrarea, freonul și jantele se fac pe mașinile astea, în Clinceni. Nu improvizăm pe jos.
          </p>
        </div>
        <ul className="utilaje-grid" data-stagger>
          {machines.map((m) => (
            <li key={m.image}>
              <Link className="machine-card" href={m.href}>
                <ImgSlot name={m.image} sizes="(min-width: 1100px) 22vw, (min-width: 640px) 45vw, 100vw" />
                <span className="machine-copy">
                  <span className="machine-name">{m.name}</span>
                  <span className="machine-line">{m.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* RAR */}
      <Reveal className="rar" id="rar" data-palette="carbon">
        <p className="rar-giant" data-drift="left" aria-hidden="true">
          R.A.R. R.A.R.
        </p>
        <div className="rar-grid container">
          <ImgSlot name="rar" className="rar-img" />
          <div className="rar-copy">
            <p className="label" data-fade>
              <span className="label-line" /> Autorizare
            </p>
            <h2 className="display" data-split>
              Autorizat <em>R.A.R.</em>
            </h2>
            <p className="rar-text" data-fill>
              Suntem service autorizat de Registrul Auto Român. Asta înseamnă dotări verificate, proceduri respectate și răspundere pentru fiecare lucrare.
            </p>
            <ul className="checks" data-stagger>
              <li>
                <CheckIcon /> Autorizație R.A.R. {BUSINESS.rarNumber}
              </li>
              <li>
                <CheckIcon /> Lucrări documentate, cu deviz și factură
              </li>
              <li>
                <CheckIcon /> Piese și consumabile conform specificației
              </li>
            </ul>
            <div className="rar-seal-wrap" data-fade data-delay="0.2">
              <RarSeal />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Process */}
      <Reveal className="process container" id="atelier" data-palette="bone">
        <div className="process-head">
          <p className="label" data-fade>
            <span className="label-line" /> Cum lucrăm
          </p>
          <h2 className="display" data-split>
            Trei pași. <em>Zero surprize.</em>
          </h2>
        </div>
        <div className="process-grid">
          <ImgSlot name="atelier" className="process-img" />
          <ol className="steps" data-stagger>
            {steps.map((s) => (
              <li key={s.n}>
                <span className="step-n">{s.n}</span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* Location: we don't travel, you come to us */}
      <Reveal className="location" id="contact" data-palette="carbon">
        <div className="container location-grid">
          <div className="location-copy">
            <p className="label" data-fade>
              <span className="label-line" /> Unde ne găsești
            </p>
            <h2 className="display" data-split>
              Vii la noi. <em>Clinceni și Bragadiru.</em>
            </h2>
            <p className="location-text" data-fade data-delay="0.1">
              Lucrăm doar în atelier, unde stau utilajele, pe Șoseaua Clinceni. Service vulcanizare pentru șoferii din Clinceni și Bragadiru. În poză e fațada de la stradă.
            </p>
            <dl className="info" data-stagger>
              <div>
                <dt>Adresă</dt>
                <dd>
                  {addressLine}, {BUSINESS.region}
                </dd>
              </div>
              <div>
                <dt>Program</dt>
                <dd>
                  {BUSINESS.hours.map((h) => (
                    <span key={h.days}>
                      {h.days} <b>{h.time}</b>
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a href={telLink}>{BUSINESS.phone}</a>
                </dd>
              </div>
            </dl>
            <a className="btn btn-outline" href={BUSINESS.mapsUrl} target="_blank" rel="noopener" data-fade>
              <PinIcon /> Deschide în Google Maps <ArrowUpRight />
            </a>
          </div>
          <ImgSlot name="location" className="location-img" />
        </div>
      </Reveal>

      {/* Final CTA */}
      <Reveal className="cta" data-palette="signal">
        <div className="container">
          <p className="label" data-fade>
            <span className="label-line" /> Programări
          </p>
          <h2 className="cta-title" data-fill>
            Sună. Sau scrie-ne pe WhatsApp.
          </h2>
          <div className="cta-actions" data-fade data-delay="0.1">
            <a className="btn btn-dark" href={telLink}>
              <PhoneIcon /> {BUSINESS.phone}
            </a>
            <a className="btn btn-outline-dark" href={whatsappLink()} target="_blank" rel="noopener">
              <WhatsAppIcon /> Scrie pe WhatsApp <ArrowRight />
            </a>
          </div>
        </div>
      </Reveal>

      <SiteFooter />
      <MobileCall />
    </main>
  )
}
