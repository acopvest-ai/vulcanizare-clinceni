'use client'

import { useRef, type ComponentPropsWithoutRef, type ElementType } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap'
import { MOTION_OK, REDUCED, dur, ease } from '@/lib/motion'

type RevealProps<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>

/**
 * One GSAP context per section. Children opt in with data attributes:
 *  [data-split]         masked line reveal. data-split="load" plays on mount.
 *  [data-fill]          letter-by-letter fill, scrubbed by scroll.
 *  [data-fade]          fade + rise. data-fade="load" plays on mount.
 *  [data-reveal-image]  clip-path wipe up, inner [data-reveal-inner] settles from 1.12 to 1.
 *  [data-parallax]      inner [data-parallax-inner] drifts while scrolling.
 *  [data-drift]         giant words slide sideways ("left" | "right").
 *  [data-line]          rule draws left to right.
 *  [data-stagger]       direct children fade up in sequence.
 *  [data-delay]         seconds, on any of the above.
 */
export function Reveal<T extends ElementType = 'section'>({ as, children, ...rest }: RevealProps<T>) {
  const Tag = (as ?? 'section') as ElementType
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const root = ref.current
      if (!root) return
      const q = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s))
      const delayOf = (el: HTMLElement) => parseFloat(el.dataset.delay || '0')
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        q('[data-split]').forEach((el) => {
          const onLoad = el.dataset.split === 'load'
          SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { visibility: 'visible' })
              return gsap.from(self.lines, {
                yPercent: 110,
                duration: dur.l,
                ease: ease.out,
                stagger: 0.08,
                delay: delayOf(el),
                scrollTrigger: onLoad ? undefined : { trigger: el, start: 'top 86%', once: true },
              })
            },
          })
        })

        q('[data-fill]').forEach((el) => {
          SplitText.create(el, {
            type: 'words,chars',
            charsClass: 'fill-char',
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { visibility: 'visible' })
              return gsap.fromTo(
                self.chars,
                { opacity: 0.12 },
                {
                  opacity: 1,
                  ease: 'none',
                  stagger: 0.04,
                  scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 45%', scrub: 0.4 },
                },
              )
            },
          })
        })

        q('[data-fade]').forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 22 },
            {
              autoAlpha: 1,
              y: 0,
              duration: dur.m,
              ease: ease.out,
              delay: delayOf(el),
              scrollTrigger: el.dataset.fade === 'load' ? undefined : { trigger: el, start: 'top 90%', once: true },
            },
          )
        })

        q('[data-stagger]').forEach((el) => {
          gsap.fromTo(
            el.children,
            { autoAlpha: 0, y: 28 },
            {
              autoAlpha: 1,
              y: 0,
              duration: dur.m,
              ease: ease.out,
              stagger: 0.08,
              delay: delayOf(el),
              scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            },
          )
        })

        q('[data-reveal-image]').forEach((el) => {
          const inner = el.querySelector('[data-reveal-inner]')
          const tl = gsap.timeline({
            delay: delayOf(el),
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          })
          tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: dur.xl, ease: ease.inOut })
          if (inner) tl.fromTo(inner, { scale: 1.12 }, { scale: 1, duration: 1.6, ease: ease.out }, 0)
        })

        q('[data-parallax]').forEach((el) => {
          const inner = el.querySelector('[data-parallax-inner]')
          if (!inner) return
          gsap.fromTo(
            inner,
            { yPercent: -7 },
            { yPercent: 7, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })

        q('[data-drift]').forEach((el) => {
          const dir = el.dataset.drift === 'left' ? -1 : 1
          gsap.fromTo(
            el,
            { xPercent: -8 * dir },
            { xPercent: 8 * dir, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        })

        q('[data-line]').forEach((el) => {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              transformOrigin: 'left center',
              duration: dur.xl,
              ease: ease.inOut,
              delay: delayOf(el),
              scrollTrigger: { trigger: el, start: 'top 92%', once: true },
            },
          )
        })
      })

      mm.add(REDUCED, () => {
        gsap.set(q('[data-split], [data-fill], [data-fade]'), { visibility: 'visible', autoAlpha: 1 })
        gsap.set(q('[data-stagger] > *'), { autoAlpha: 1 })
        gsap.set(q('[data-reveal-image]'), { clipPath: 'none' })
      })

      ScrollTrigger.refresh()
    },
    { scope: ref },
  )

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  )
}
