import Link from 'next/link'
import { BUSINESS, telLink, whatsappLink } from '@/lib/site'
import { services } from '@/content/services'
import { ArrowUpRight, PhoneIcon, WhatsAppIcon } from './icons'
import { MobileMenu } from './mobile-menu'

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Wheels Auto Service, pagina principală">
      {/* Two artwork variants: outlines tuned for dark vs light page palettes; CSS shows one. */}
      <span className="brand-logo" aria-hidden="true">
        <img className="brand-logo-dark" src="/brand/was-logo-dark.svg" alt="" width={1140} height={520} />
        <img className="brand-logo-light" src="/brand/was-logo-light.svg" alt="" width={1140} height={520} />
      </span>
      <span className="brand-text">
        <small>Clinceni · Autorizat R.A.R.</small>
      </span>
    </Link>
  )
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <Brand />
      <nav className="site-nav" aria-label="Navigare principală">
        <Link href="/#servicii">Servicii</Link>
        <Link href="/#rar">Autorizare R.A.R.</Link>
        <Link href="/#atelier">Atelier</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
      <div className="header-actions">
        <a className="header-call" href={telLink}>
          <PhoneIcon />
          <span>{BUSINESS.phone}</span>
        </a>
        <MobileMenu />
      </div>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer" data-palette="carbon">
      <div className="footer-top">
        <Brand />
        <div className="footer-cols">
          <div>
            <p className="label">Servicii</p>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicii/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Atelier</p>
            <ul>
              <li>{BUSINESS.street}</li>
              <li>
                {BUSINESS.locality}, {BUSINESS.region}
              </li>
              <li>Autorizație R.A.R. {BUSINESS.rarNumber}</li>
              {BUSINESS.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Contact</p>
            <ul>
              <li>
                <a href={telLink}>{BUSINESS.phone}</a>
              </li>
              <li>
                <a href={whatsappLink()} target="_blank" rel="noopener">
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener">
                  Deschide în Maps <ArrowUpRight className="icon icon-sm" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <p className="footer-giant" aria-hidden="true">
        WHEELS
      </p>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {BUSINESS.name}</span>
        <span>Service auto autorizat R.A.R. · Clinceni, Ilfov</span>
      </div>
    </footer>
  )
}

/** WhatsApp bubble, visible on every page at all times. Pulses gently to invite a tap. */
export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={whatsappLink()} target="_blank" rel="noopener" aria-label="Scrie-ne pe WhatsApp">
      <WhatsAppIcon />
      <span className="wa-float-label">Scrie-ne pe WhatsApp</span>
    </a>
  )
}

/** Phone bar on small screens. The WhatsApp bubble sits above it. */
export function MobileCall() {
  return (
    <div className="mobile-call">
      <a href={telLink}>
        <PhoneIcon /> Sună acum · {BUSINESS.phone}
      </a>
    </div>
  )
}
