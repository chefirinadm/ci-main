import type { Metadata } from 'next'
import { Titillium_Web } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Script from 'next/script'

const titilliumWeb = Titillium_Web({
  weight: ['200', '300', '400', '600', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Chef Irina Restaurant - Authentic Slavic, Russian & Mediterranean Cuisine in Dubai',
  description: 'Experience authentic Slavic, Russian, Uzbek, and Mediterranean cuisine at Chef Irina Restaurant in Dubai. Enjoy traditional dishes, catering services, and a warm dining atmosphere.',
  keywords: 'Chef Irina Restaurant, Dubai restaurant, Slavic food, Russian cuisine, Uzbek dishes, Mediterranean food, Dubai dining, authentic cuisine, catering services',
  openGraph: {
    title: 'Chef Irina Restaurant - Authentic Slavic, Russian & Mediterranean Cuisine in Dubai',
    description: 'Experience authentic Slavic, Russian, Uzbek, and Mediterranean cuisine at Chef Irina Restaurant in Dubai.',
    url: 'https://chefirinauae.com',
    siteName: 'Chef Irina Restaurant',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  verification: {
    google: 'your-google-site-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-D712LNPGMC"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-D712LNPGMC');
          `}
        </Script>
      </head>
      <body className={titilliumWeb.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
