import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Chef Irina - Locations & Reservations in Dubai',
  description: 'Get in touch with Chef Irina Restaurant. Visit our locations in Al Barsha, Business Bay, and JLT, Dubai. Contact us for reservations, catering inquiries, or feedback.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/contact',
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 