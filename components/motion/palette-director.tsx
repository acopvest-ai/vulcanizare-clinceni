'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { palettes, paletteVars, prefersReducedMotion, type PaletteKey } from '@/lib/motion'

let current: PaletteKey | null = null

const apply = (key: PaletteKey, instant = false) => {
  if (key === current && !instant) return
  current = key
  const root = document.documentElement
  root.dataset.palette = key
  const vars = paletteVars(key)
  if (instant || prefersReducedMotion()) {
    gsap.killTweensOf(root)
    gsap.set(root, vars)
  } else {
    gsap.to(root, { ...vars, duration: 0.8, ease: 'power2.inOut', overwrite: 'auto' })
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', palettes[key].bg)
}

/**
 * Section-to-section colour hand-over: each [data-palette] section tweens the page
 * colours on <html> when it crosses the middle of the viewport.
 */
export function PaletteDirector() {
  const pathname = usePathname()

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-palette]'))
    if (!sections.length) return
    apply(sections[0].dataset.palette as PaletteKey, true)

    const triggers = sections.map((el) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        onEnter: () => apply(el.dataset.palette as PaletteKey),
        onEnterBack: () => apply(el.dataset.palette as PaletteKey),
      }),
    )
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      cancelAnimationFrame(id)
      triggers.forEach((t) => t.kill())
    }
  }, [pathname])

  return null
}
