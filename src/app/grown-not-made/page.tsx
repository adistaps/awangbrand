import type { Metadata } from 'next'
import { ContactClient } from './ContactClient'

export const metadata: Metadata = {
  title: 'Grown Not Made - AwangBrand',
  description:
    'Discover how AWANG Brand crafts authentic Malay pastes from fresh supplier-selected chillies, shallots, and spices—blended, slow-cooked, packed, and frozen fresh.',
  keywords: [
    'AWANG Brand grown not made',
    'fresh Malaysian cooking paste',
    'pes masakan bahan segar Malaysia',
    'pes masakan Halal JAKIM',
  ],
  openGraph: {
    title: 'Grown Not Made | AWANG Brand Malaysia',
    description: 'From fresh raw spices to frozen heritage paste—discover AWANG Brand’s fresh craft.',
    url: 'https://awangbrand.com/grown-not-made',
    images: [{ url: '/og-image.webp', width: 1200, height: 630, alt: 'AWANG Brand Grown Not Made' }],
  },
  alternates: { canonical: 'https://awangbrand.com/grown-not-made' },
}

export default function Page() {
  return <ContactClient />
}
