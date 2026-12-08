import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/motion/reveal'
import { MobileCall, SiteFooter, SiteHeader } from '@/components/site/chrome'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckIcon, PhoneIcon, WhatsAppIcon } from '@/components/site/icons'
import { ImgSlot } from '@/components/site/img-slot'
import { RarSeal } from '@/components/site/rar-seal'
import { getService, services } from '@/content/services'
import { BUSINESS, postalAddress, telLink, whatsappLink } from '@/lib/site'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const s = getService(slug)
  if (!s) return {}
  return {
    title: s.title,
    description: s.metaDescription,
    keywords: s.keywords,
    openGraph: { title: `${s.title} | Wheels Auto Service`, description: s.metaDescription, locale: 'ro_RO', type: 'website' },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()

  const index = services.findIndex((x) => x.slug === slug)
  const next = services[(index + 1) % services.length]
  const waMsg = `Bună ziua! Aș dori o programare pentru: ${s.name}.`

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.title,
    serviceType: s.name,
    description: s.metaDescription,
    provider: {
      '@type': 'AutoRepair',
      name: BUSINESS.name,
      telephone: BUSINESS.phone,
      address: postalAddress,
    },
    areaServed: ['Clinceni', 'Bragadiru', 'Cornetu', 'Domnești', 'Ilfov', 'București'],
  }

  return (
    <main id="continut">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />

      <Reveal className="svc-hero" data-palette="carbon">
        <div className="container">
          <Link href="/#servicii" className="back-link" data-fade="load">
            <ArrowLeft /> Toate serviciile
          </Link>
          <p className="label" data-fade="load" data-delay="0.1">
            <span className="label-line" /> {String(index + 1).padStart(2, '0')} · Service autorizat R.A.R.
          </p>
          <h1 className="svc-title" data-split="load" data-delay="0.15">
            {s.h1}
          </h1>
          <div className="svc-hero-bottom">
            <p className="svc-intro" data-fade="load" data-delay="0.45">
              {s.intro}
            </p>
            <div className="hero-actions" data-fade="load" data-delay="0.55">
              <a className="btn btn-signal" href={telLink}>
                <PhoneIcon /> {BUSINESS.phone}
              </a>
              <a className="btn btn-glass" href={whatsappLink(waMsg)} target="_blank" rel="noopener">
                <WhatsAppIcon /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="svc-body container" data-palette="bone">
        <div className="svc-media">
          <ImgSlot name={s.image} priority />
          {/* Second machine, only where the service uses one (rim straightener on tire change). */}
          {s.extraImage ? <ImgSlot name={s.extraImage} className="svc-media-extra" /> : null}
        </div>
        <article className="svc-article">
          <h2 className="display display-sm" data-split>
            {s.heading}
          </h2>
          {s.paragraphs.map((p, i) => (
            <p key={i} className="svc-p" data-fade data-delay={String(i * 0.08)}>
              {p}
            </p>
          ))}

          <h3 className="svc-sub" data-fade>
            Ce include
          </h3>
          <ul className="checks checks-grid" data-stagger>
            {s.includes.map((x) => (
              <li key={x}>
                <CheckIcon /> {x}
              </li>
            ))}
          </ul>

          <h3 className="svc-sub" data-fade>
            Când e momentul să vii
          </h3>
          <ol className="signs" data-stagger>
            {s.signs.map((x, i) => (
              <li key={x}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {x}
              </li>
            ))}
          </ol>
        </article>
      </Reveal>

      <Reveal className="svc-rar" data-palette="carbon">
        <div className="container svc-rar-inner">
          <RarSeal />
          <p className="svc-rar-text" data-fill>
            Lucrare făcută într-un service <span className="accent">autorizat R.A.R.</span> din Clinceni, pentru Clinceni și Bragadiru. Îți spunem prețul înainte și lucrăm doar după ce confirmi.
          </p>
        </div>
      </Reveal>

      <Reveal as="section" className="next-svc" data-palette="bone">
        <Link className="container next-svc-link" href={`/servicii/${next.slug}`}>
          <span className="label">
            <span className="label-line" /> Următorul serviciu
          </span>
          <span className="next-svc-name" data-split>
            {next.name}
          </span>
          <span className="next-svc-go">
            <ArrowUpRight />
          </span>
        </Link>
        <div className="container other-svcs" data-stagger>
          {services
            .filter((x) => x.slug !== slug && x.slug !== next.slug)
            .map((x) => (
              <Link key={x.slug} href={`/servicii/${x.slug}`}>
                {x.name} <ArrowRight />
              </Link>
            ))}
        </div>
      </Reveal>

      <SiteFooter />
      <MobileCall />
    </main>
  )
}
