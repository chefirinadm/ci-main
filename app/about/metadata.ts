import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us - Chef Irina Restaurant Dubai',
  description: 'Learn about Chef Irina Restaurant\'s journey in bringing authentic Slavic, Japanese & Mediterranean cuisine to Dubai. Discover our story, values, and culinary expertise.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'About Us - Chef Irina Restaurant Dubai',
    description: 'Learn about Chef Irina Restaurant\'s journey in bringing authentic Slavic, Japanese & Mediterranean cuisine to Dubai.',
    url: 'https://www.chefirinauae.com/about',
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/about'
  }
} 