import Link from 'next/link'
import { BUSINESS, telLink, whatsappLink } from '@/lib/site'
import { services } from '@/content/services'
import { ArrowUpRight, PhoneIcon, WhatsAppIcon } from './icons'

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Wheels Auto Service, pagina principală">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="3" />
          <circle cx="20" cy="20" r="7" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M20 3v10M20 27v10M3 20h10M27 20h10" stroke="currentColor" strokeWidth="3" />
        </svg>
      </span>
      <span className="brand-text">
        <b>Wheels Auto Service</b>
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
      <a className="header-call" href={telLink}>
        <PhoneIcon />
        <span>{BUSINESS.phone}</span>
      </a>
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
