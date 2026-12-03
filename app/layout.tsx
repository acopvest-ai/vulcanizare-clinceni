import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, Instrument_Serif } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'
import { PaletteDirector } from '@/components/motion/palette-director'
import { SmoothScroll } from '@/components/motion/smooth-scroll'
import { WhatsAppFloat } from '@/components/site/chrome'

const archivo = Archivo({
  variable: '--font-sans',
  subsets: ['latin', 'latin-ext'],
  axes: ['wdth'],
  display: 'swap',
})

const serif = Instrument_Serif({
  variable: '--font-serif',
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Wheels Auto Service Clinceni | Service autorizat R.A.R.',
    template: '%s | Wheels Auto Service',
  },
  description:
    'Service auto autorizat R.A.R. în Clinceni, Ilfov: vulcanizare, revizii cu schimb ulei și filtre, încărcare aer condiționat, mici reparații. Sună: +40 750 207 089.',
  applicationName: 'Wheels Auto Service',
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#0c0c0b',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

/* Hide reveal targets before first paint only when motion is allowed; unhide after 4s if JS never booted. */
const motionBoot = `(function(){try{var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!window.__sarMotion)d.classList.remove('js-motion')},4000)}}catch(e){}})();`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro" className={`${archivo.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body>
        <a href="#continut" className="skip-link">
          Sari la conținut
        </a>
        {children}
        <WhatsAppFloat />
        <SmoothScroll />
        <Suspense fallback={null}>
          <PaletteDirector />
        </Suspense>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
