import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions - Chef Irina Restaurant Dubai',
  description: 'Read our terms and conditions for dining, delivery, and catering services at Chef Irina Restaurant Dubai. Learn about our policies and customer agreements.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/terms',
  },
}

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 