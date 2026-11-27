import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Check, MapPin, Phone } from 'lucide-react'
import { Reveal, WordReveal } from '@/components/motion-reveal'
import { BUSINESS, MobileCall, SiteFooter, SiteHeader } from '@/components/site-chrome'
import { services } from '../content'

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) return {}
  return { title: service.title, description: service.metaDescription, keywords: service.keywords, openGraph: { title: `${service.title} | Service Auto Rapid`, description: service.metaDescription, locale: 'ro_RO', type: 'website' } }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.metaDescription,
    provider: { '@type': 'AutoRepair', name: BUSINESS.name, telephone: BUSINESS.phone, address: { '@type': 'PostalAddress', addressLocality: 'Clinceni', addressRegion: 'Ilfov', addressCountry: 'RO' } },
    areaServed: [{ '@type': 'Place', name: 'Clinceni, Ilfov, România' }, { '@type': 'AdministrativeArea', name: 'București și zona metropolitană' }, { '@type': 'Place', name: 'Zona din jurul Clinceni, până la 60 km; confirmă disponibilitatea telefonic' }],
  }

  return (
    <main className="site-shell service-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <SiteHeader />
      <section className="service-hero">
        <div className="service-hero-inner">
          <Link href="/#servicii" className="back-link"><ArrowLeft aria-hidden="true" size={15} /> Toate serviciile</Link>
          <Reveal><p className="eyebrow"><span className="eyebrow-line" /> SERVICE AUTO RAPID · CLINCENI, ILFOV</p></Reveal>
          <WordReveal text={service.h1} className="service-page-title" />
          <Reveal delay={0.22}><p className="service-hero-lede">{service.intro}</p></Reveal>
          <Reveal delay={0.34}><a className="button button-orange" href={`tel:${BUSINESS.phoneLink}`}><Phone aria-hidden="true" size={17} /> Sună: {BUSINESS.phone}</a><p className="service-assurance"><Check aria-hidden="true" size={15} /> Lucrări punctuale · confirmă disponibilitatea înainte</p></Reveal>
        </div>
      </section>

      <section className="service-detail"><article>
        <Reveal><p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> SERVICE AUTO ÎN CLINCENI, ILFOV</p><h2>{service.heading}</h2></Reveal>
        {service.paragraphs.map((paragraph, index) => <Reveal key={paragraph} delay={index * 0.08}><p>{paragraph}</p></Reveal>)}
        <Reveal><h2 className="detail-subhead">Când e vremea să ne suni?</h2><ul className="detail-list">{service.signs.map((sign) => <li key={sign}><Check aria-hidden="true" size={17} />{sign}</li>)}</ul></Reveal>
        <Reveal className="detail-cta"><strong>Ai observat ceva la mașină?</strong><span>Sună-ne. Îți spunem pe șleau dacă te putem ajuta.</span><a href={`tel:${BUSINESS.phoneLink}`}>{BUSINESS.phone} <ArrowRight aria-hidden="true" size={16} /></a></Reveal>
      </article><Reveal className="service-aside"><div className="aside-label">DIN CLINCENI. PE ROȚI.</div><h3>Tu suni.<br />Găsim loc.</h3><p>Atelier în Clinceni, lângă București. Servim Clinceni, Ilfov, București și zona din jur, până la 60 km — după lucrare și disponibilitate.</p><ul><li><Check aria-hidden="true" size={15} /> Vorbești direct cu noi</li><li><Check aria-hidden="true" size={15} /> Confirmăm înainte să pornești</li><li><Check aria-hidden="true" size={15} /> Fără povești și lucrări pe nevăzute</li></ul><a className="button button-orange" href={`tel:${BUSINESS.phoneLink}`}><Phone aria-hidden="true" size={16} /> Sună-ne</a></Reveal></section>

      <section className="local-seo-band"><Reveal><MapPin aria-hidden="true" size={20} /><p className="eyebrow dark-eyebrow">SERVICE AUTO RAPID · ZONĂ LOCALĂ</p><h2>Clinceni, Ilfov.<br /><em>Și zona de lângă București.</em></h2><p>Service auto și vulcanizare în Clinceni. Pentru solicitări din București și localități aflate până la 60 km, sună înainte: confirmăm dacă putem prelua lucrarea și când.</p><a className="button button-dark" href={`tel:${BUSINESS.phoneLink}`}>Verifică disponibilitatea <ArrowRight aria-hidden="true" size={17} /></a></Reveal></section>

      <section className="related-services"><Reveal><p className="eyebrow dark-eyebrow"><span className="eyebrow-line" /> ALTE TREBURI DE ROȚI</p><h2>Mai ai o <em>belea?</em></h2></Reveal><div className="related-grid">{services.filter((item) => item.slug !== slug).slice(0, 3).map((item, index) => <Reveal key={item.slug} delay={index * 0.07}><Link href={`/servicii/${item.slug}`}><span>{item.title}</span><ArrowRight aria-hidden="true" size={17} /></Link></Reveal>)}</div></section>
      <SiteFooter />
      <MobileCall />
    </main>
  )
}
