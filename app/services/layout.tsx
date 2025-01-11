import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Services - Catering & Private Events by Chef Irina Dubai',
  description: 'Explore Chef Irina Restaurant\'s premium services including event catering, food delivery, private chef services, and corporate catering in Dubai.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/services',
  },
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 