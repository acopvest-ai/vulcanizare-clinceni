import Link from 'next/link'
import { ArrowUpRight, Disc3, MapPin, Phone } from 'lucide-react'

export const BUSINESS = {
  name: 'Service Auto Rapid',
  phone: '+40 750 207 089',
  phoneLink: '+40750207089',
  place: 'Clinceni, Ilfov',
  area: 'Clinceni, București și localități pe o rază de până la 60 km',
}

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link className={`brand${light ? ' brand-on-dark' : ''}`} href="/" aria-label="Service Auto Rapid — pagina principală">
      <span className="brand-mark"><Disc3 aria-hidden="true" /></span>
      <span className="brand-name">SERVICE<span className="brand-name-accent">AUTO</span><small>RAPID · CLINCENI</small></span>
    </Link>
  )
}

export function SiteHeader() {
  return (
    <>
      <div className="topline"><span className="topline-status"><span className="live-dot" /> VULCANIZARE · SERVICE AUTO RAPID</span><span className="topline-right"><MapPin aria-hidden="true" size={14} /> Clinceni, Ilfov · zonă de până la 60 km</span></div>
      <header className="site-header">
        <Brand />
        <nav className="desktop-nav" aria-label="Navigare principală"><a href="/#servicii">Servicii</a><a href="/#zona">Zona de lucru</a><a href="/#contact">Contact</a></nav>
        <a className="header-call" href={`tel:${BUSINESS.phoneLink}`}><Phone aria-hidden="true" size={16} /><span>+40 750 207 089</span><ArrowUpRight aria-hidden="true" size={15} /></a>
      </header>
    </>
  )
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <Brand light />
      <p>Service Auto Rapid · vulcanizare & reparații auto<br />Clinceni, Ilfov · București și împrejurimi</p>
      <a href={`tel:${BUSINESS.phoneLink}`}>{BUSINESS.phone}</a>
    </footer>
  )
}

export function MobileCall() {
  return <div className="mobile-call"><a href={`tel:${BUSINESS.phoneLink}`}><Phone aria-hidden="true" size={18} /> Sună. Găsim noi un loc.</a></div>
}
