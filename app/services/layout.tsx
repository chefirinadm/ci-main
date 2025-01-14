import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chef Irina Dubai - Catering & Event Services',
  description: 'Professional catering services featuring authentic Slavic, Mediterranean, Japanese & Uzbek cuisine for events and corporate functions in Dubai.',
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