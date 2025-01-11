import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us - Chef Irina Restaurant Dubai',
  description: 'Get in touch with Chef Irina Restaurant. Visit our locations in Al Barsha, Business Bay, and JLT, Dubai. Contact us for reservations, catering inquiries, or feedback.',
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
    title: 'Contact Us - Chef Irina Restaurant Dubai',
    description: 'Get in touch with Chef Irina Restaurant. Visit our locations in Al Barsha, Business Bay, and JLT, Dubai.',
    url: 'https://www.chefirinauae.com/contact',
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/contact'
  }
} 