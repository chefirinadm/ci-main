import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers at Chef Irina - Join Our Culinary Team in Dubai',
  description: 'Join our team at Chef Irina Restaurant in Dubai. Explore exciting job opportunities in our Al Barsha, Business Bay, and JLT locations.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/career',
  },
}

export default function CareerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
} 