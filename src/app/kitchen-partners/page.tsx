import type { Metadata } from 'next'
import { FoodserviceClient } from './FoodserviceClient'

export const metadata: Metadata = {
  title: 'Kitchen Partners - AwangBrand',
  description:
    'Supplying authentic Malaysian cooking pastes in bulk (10kg to 70kg+) for restaurants, hotels, caterers, and central kitchens. Certified HALAL by JAKIM.',
  alternates: { canonical: 'https://awangbrand.com/kitchen-partners' },
}

export default function FoodservicePage() {
  return (
    <main className="bg-white font-sans overflow-hidden">
      <FoodserviceClient />
    </main>
  )
}
