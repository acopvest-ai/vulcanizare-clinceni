'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { services } from '@/content/services'
import { ArrowUpRight } from './icons'

/** Burger + full-height panel for screens where the desktop nav is hidden. */
export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.documentElement.classList.add('menu-open')
    document.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('menu-open')
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Închide meniul' : 'Deschide meniul'}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
      <nav id="mobile-menu" className="mobile-menu" data-open={open} aria-label="Meniu mobil" hidden={!open}>
        <p className="label">Servicii</p>
        <ul className="mobile-menu-services">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/servicii/${s.slug}`} onClick={close} aria-current={pathname === `/servicii/${s.slug}` ? 'page' : undefined}>
                <span>{s.name}</span>
                <ArrowUpRight />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mobile-menu-links">
          <li>
            <Link href="/#rar" onClick={close}>
              Autorizare R.A.R.
            </Link>
          </li>
          <li>
            <Link href="/#atelier" onClick={close}>
              Atelier
            </Link>
          </li>
          <li>
            <Link href="/#contact" onClick={close}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </>
  )
}
