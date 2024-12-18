import type { Metadata } from 'next'
import { Titillium_Web } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const titilliumWeb = Titillium_Web({
  subsets: ['latin'],
  weight: ['200', '300', '400', '600', '700', '900'],
  variable: '--font-titillium-web',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Chef Rina - Authentic Russian Cuisine in Dubai',
  description: 'Experience authentic Russian cuisine in Dubai with Chef Rina. Traditional dishes, catering services, and unforgettable dining experiences.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${titilliumWeb.variable} scroll-smooth`}>
      <body className="relative min-h-screen">
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
