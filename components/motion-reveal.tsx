'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export function Reveal({ children, className, delay = 0, y = 28 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : y, filter: reduceMotion ? 'none' : 'blur(5px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reduceMotion ? 0 : 0.72, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function WordReveal({ text, className, eyebrow = false }: { text: string; className?: string; eyebrow?: boolean }) {
  const reduceMotion = useReducedMotion()
  const Tag = eyebrow ? motion.p : motion.h1
  const words = text.split(' ')

  return (
    <Tag
      aria-label={text}
      className={className}
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.075, delayChildren: reduceMotion ? 0 : 0.18 } } }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, index) => (
        <motion.span
          aria-hidden="true"
          className="word-reveal-word"
          key={`${word}-${index}`}
          variants={{
            hidden: { opacity: 0, y: reduceMotion ? 0 : 38, rotate: reduceMotion ? 0 : 2 },
            visible: { opacity: 1, y: 0, rotate: 0, transition: { duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  )
}
