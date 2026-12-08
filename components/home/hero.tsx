'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { MOTION_OK } from '@/lib/motion'
import { BUSINESS, telLink, whatsappLink } from '@/lib/site'
import { RarSeal } from '@/components/site/rar-seal'
import { ArrowRight, PhoneIcon, WhatsAppIcon } from '@/components/site/icons'

/**
 * Signature intro: black screen, a hairline seam opens and the workshop floods in,
 * headline lines rise out of their masks, the R.A.R. seal spins into place.
 * On scroll the photo pushes in and the headline lifts away.
 */
export function Hero({ image }: { image: { src: string; alt: string } }) {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
        tl.fromTo('[data-hero-seam]', { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power3.inOut' })
          .fromTo(
            '[data-hero-plate]',
            { clipPath: 'inset(49.7% 0% 49.7% 0%)' },
            { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut' },
            0.55,
          )
          .to('[data-hero-seam]', { autoAlpha: 0, duration: 0.3 }, 0.9)
          .fromTo('[data-hero-img]', { scale: 1.25 }, { scale: 1, duration: 2 }, 0.55)
          .fromTo('[data-hero-line] > span', { yPercent: 110, autoAlpha: 1 }, { yPercent: 0, duration: 1.1, stagger: 0.09 }, 1.05)
          .fromTo('[data-hero-fade]', { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08 }, 1.4)
          .fromTo('[data-hero-seal]', { autoAlpha: 0, scale: 0.6, rotate: -90 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.4 }, 1.3)

        const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true }
        gsap.to('[data-hero-copy]', { yPercent: -18, autoAlpha: 0.2, ease: 'none', scrollTrigger: st })
        gsap.fromTo('[data-hero-drift]', { scale: 1 }, { scale: 1.12, ease: 'none', scrollTrigger: st })
        gsap.to('[data-hero-shade]', { opacity: 1, ease: 'none', scrollTrigger: st })
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="hero" data-palette="carbon" aria-labelledby="hero-title">
      <span className="hero-seam" data-hero-seam aria-hidden="true" />
      <div className="hero-plate" data-hero-plate>
        <div className="hero-drift" data-hero-drift>
          <div className="hero-img" data-hero-img>
            <Image src={image.src} alt={image.alt} fill priority sizes="100vw" />
          </div>
        </div>
        <div className="hero-gradient" aria-hidden="true" />
        <div className="hero-shade" data-hero-shade aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
      </div>

      <div className="hero-copy container" data-hero-copy>
        <p className="hero-badge" data-hero-fade>
          <span className="hero-badge-dot" /> Service autorizat R.A.R. · Clinceni și Bragadiru
        </p>
        <h1 id="hero-title" className="hero-title">
          <span className="sr-only">Wheels Auto Service Clinceni și Bragadiru: service vulcanizare, geometrie auto, revizii și aer condiționat, service autorizat R.A.R.</span>
          <span className="hero-line" data-hero-line aria-hidden="true">
            <span>Roți, revizii</span>
          </span>
          <span className="hero-line" data-hero-line aria-hidden="true">
            <span>& aer rece.</span>
          </span>
          <span className="hero-line hero-line-serif" data-hero-line aria-hidden="true">
            <span>Făcute corect.</span>
          </span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-lede" data-hero-fade>
            Service vulcanizare pentru Clinceni și Bragadiru: geometrie roți, schimb ulei și filtre, încărcare A/C și mici reparații. Într-un atelier autorizat de Registrul Auto Român, la marginea Bucureștiului.
          </p>
          <div className="hero-actions" data-hero-fade>
            <a className="btn btn-signal" href={telLink}>
              <PhoneIcon /> {BUSINESS.phone}
            </a>
            <a className="btn btn-glass" href={whatsappLink()} target="_blank" rel="noopener">
              <WhatsAppIcon /> WhatsApp
            </a>
            <a className="btn-text" href="#servicii">
              Servicii <ArrowRight />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-seal" data-hero-seal>
        <RarSeal />
      </div>
    </section>
  )
}
