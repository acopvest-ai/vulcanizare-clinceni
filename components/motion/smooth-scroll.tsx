'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { REDUCED } from '@/lib/motion'

/** Lenis driven by GSAP's ticker. Native touch scroll on phones. Off under reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    ;(window as unknown as { __sarMotion: boolean }).__sarMotion = true
    if (window.matchMedia(REDUCED).matches) {
      document.documentElement.classList.remove('js-motion')
      return
    }

    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, autoRaf: false })
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]')
      if (!a) return
      const url = new URL(a.href)
      if (url.pathname !== window.location.pathname || !url.hash) return
      const el = document.querySelector<HTMLElement>(url.hash)
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: -72 })
    }
    document.addEventListener('click', onClick)
    document.fonts?.ready.then(() => ScrollTrigger.refresh())

    return () => {
      document.removeEventListener('click', onClick)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return null
}
