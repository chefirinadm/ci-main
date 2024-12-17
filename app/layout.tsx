import type { Metadata } from 'next'
import { Titillium_Web } from 'next/font/google'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import './globals.css'
import AnimatedBackground from './components/ui/AnimatedBackground'

const titilliumWeb = Titillium_Web({
  subsets: ['latin'],
  weight: ['200', '300', '400', '600', '700', '900'],
  variable: '--font-titillium-web',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Chef Irina | Modern Middle Eastern Cuisine',
  description: 'Experience the fusion of cultures through our carefully crafted dishes in Dubai.',
  keywords: 'Dubai restaurant, Middle Eastern cuisine, Chef Irina, fine dining Dubai, fusion cuisine',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${titilliumWeb.variable} scroll-smooth`}>
      <body className="relative min-h-screen">
        <AnimatedBackground />
        <main className="relative z-10">
          <Navbar />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  )
}
