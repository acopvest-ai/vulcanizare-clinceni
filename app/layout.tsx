import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Service Auto Rapid Clinceni | Vulcanizare & Reparații Auto',
    template: '%s | Service Auto Rapid',
  },
  description: 'Service Auto Rapid în Clinceni, Ilfov: vulcanizare, schimb și echilibrare roți, mici reparații auto. București și zonă de până la 60 km. Sună +40 750 207 089.',
  applicationName: 'Service Auto Rapid',
  openGraph: {
    title: 'Service Auto Rapid · Clinceni, Ilfov',
    description: 'Vulcanizare, roți și mici reparații auto în Clinceni, lângă București. Sună și găsim loc.',
    type: 'website',
    locale: 'ro_RO',
  },
  robots: { index: true, follow: true },
  generator: 'v0.app',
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
  colorScheme: 'light',
  themeColor: '#f4f2ed',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ro">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
