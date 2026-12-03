export const ease = {
  out: 'expo.out',
  inOut: 'power3.inOut',
  soft: 'power2.out',
} as const

export const dur = { s: 0.45, m: 0.7, l: 0.95, xl: 1.3 } as const

export const REDUCED = '(prefers-reduced-motion: reduce)'
export const MOTION_OK = '(prefers-reduced-motion: no-preference)'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(REDUCED).matches

/** Section palettes. The PaletteDirector tweens these onto <html> as sections arrive. */
export const palettes = {
  carbon: { bg: '#0c0c0b', fg: '#efebe3', muted: '#9a968c', line: 'rgba(239,235,227,0.14)', card: '#161614' },
  bone: { bg: '#ebe7de', fg: '#121211', muted: '#6b675e', line: 'rgba(18,18,17,0.14)', card: '#e1dcd1' },
  signal: { bg: '#ff5a1f', fg: '#120c08', muted: '#4a2414', line: 'rgba(18,12,8,0.2)', card: '#ff6d38' },
} as const

export type PaletteKey = keyof typeof palettes

export const paletteVars = (key: PaletteKey) => {
  const p = palettes[key]
  return { '--bg': p.bg, '--fg': p.fg, '--muted': p.muted, '--line': p.line, '--card': p.card }
}
