import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans } from 'next/font/google'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { LoadingScreen } from '@/components/LoadingScreen'
import { CookieConsent } from '@/components/CookieConsent'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://awangbrand.com'),
  title: {
    default: 'AWANG Brand Malaysia — Authentic Asian Culinary Pastes & Products',
    template: '%s | AWANG Brand Malaysia',
  },
  description:
    'AWANG Brand Malaysia — Leading Malaysian paste manufacturer specializing in authentic Malay heritage cuisine. Ready-to-cook cooking pastes, sauces, 100% natural ingredients, certified HALAL by JAKIM.',
  keywords: [
    'AWANG Brand',
    'AWANG Brand Malaysia',
    'Malaysian cooking paste',
    'pes masakan Malaysia',
    'perencah masakan Melayu',
    'HALAL JAKIM certified',
    '100% natural ingredients',
    'Malay heritage cuisine',
    'Asian culinary paste',
    'sambal paste',
    'rendang paste',
    'curry paste Malaysia',
  ],
  authors: [{ name: 'AWANG Brand', url: 'https://awangbrand.com' }],
  creator: 'AWANG Brand',
  publisher: 'AWANG Brand',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://awangbrand.com',
    siteName: 'AWANG Brand',
    title: 'AWANG Brand — Authentic Asian Culinary Pastes & Products',
    description:
      'Authentic Asian cooking pastes, sauces, 100% natural ingredients, certified HALAL products, and easy home recipes.',
    images: [
      {
        url: '/og-image.webp',
        width: 1200,
        height: 630,
        alt: 'AWANG Brand — Authentic Asian Pastes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AWANG Brand — Authentic Asian Culinary Pastes & Products',
    description:
      'Authentic Asian cooking pastes, sauces, 100% natural ingredients, certified HALAL products, and easy home recipes.',
    images: ['/og-image.webp'],
  },
  icons: {
    icon: '/brand/icon.webp',
    apple: '/brand/icon.webp',
    shortcut: '/brand/icon.webp',
  },
  alternates: {
    canonical: 'https://awangbrand.com',
    languages: { 'en-US': 'https://awangbrand.com' },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id" className={`bg-background ${dmSans.variable}`}>
      <body className="antialiased">
        <LoadingScreen />
        <Navbar />
        {children}
        <Footer />
        <CookieConsent />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}