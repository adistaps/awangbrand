import type { Metadata } from 'next'
import { PrivacyPolicyClient } from './PrivacyPolicyClient'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how AWANG Brand Malaysia collects, uses, stores, and protects your personal information and cookie preferences.',
  alternates: { canonical: 'https://awangbrand.com/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />
}
