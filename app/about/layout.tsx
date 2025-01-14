import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Chef Irina - Slavic, Mediterranean, Japanese & Uzbek Cuisine in Dubai',
  description: 'Learn about Chef Irina Restaurant\'s journey in bringing authentic Slavic, Mediterranean, Japanese & Uzbek cuisine to Dubai. Discover our story, values, and culinary expertise.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/about',
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 