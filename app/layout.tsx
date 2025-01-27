import type { Metadata } from 'next'
import { Titillium_Web } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Script from 'next/script'

const titilliumWeb = Titillium_Web({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.chefirinauae.com'),
  title: 'Menu & Premium Beef Dishes - Experience Chef Irina Dubai',
  description: 'View our authentic menu featuring premium beef dishes and experience the finest Slavic, Mediterranean, Japanese & Uzbek cuisine at Chef Irina Restaurant Dubai. Visit our locations today.',
  keywords: 'Chef Irina Restaurant, Dubai restaurants, Slavic food Dubai, Japanese cuisine, Uzbek food, Mediterranean restaurant, Dubai catering, Al Barsha restaurants, Business Bay dining, JLT restaurants',
  openGraph: {
    title: 'Experience Our Menu - Premium Beef Dishes at Chef Irina Dubai',
    description: 'View our authentic menu featuring premium beef dishes and experience the finest Slavic, Mediterranean, Japanese & Uzbek cuisine at Chef Irina Restaurant Dubai. Visit our locations today.',
    url: 'https://www.chefirinauae.com',
    siteName: 'Chef Irina Restaurant',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Chef Irina Restaurant Dubai',
      },
    ],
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
  twitter: {
    card: 'summary_large_image',
    title: 'Chef Irina Dubai | Slavic, Japanese & Mediterranean Cuisine',
    description: 'Discover authentic Slavic, Mediterranean, Japanese & Uzbek cuisine at Chef Irina Restaurant Dubai.',
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', sizes: '32x32', type: 'image/png' }
    ],
    apple: { url: '/apple-icon.png' }
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com',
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Chef Irina Restaurant",
              "image": "https://chefirinauae.com/images/logo-ci.png",
              "description": "Authentic Slavic, Japanese, Uzbek, and Mediterranean cuisine in Dubai",
              "priceRange": "$$",
              "servesCuisine": [
                "Slavic",
                "Japanese",
                "Uzbek",
                "Mediterranean"
              ],
              "address": [
                {
                  "@type": "PostalAddress",
                  "streetAddress": "Al Barsha Branch",
                  "addressLocality": "Dubai",
                  "addressRegion": "Dubai",
                  "addressCountry": "AE"
                },
                {
                  "@type": "PostalAddress",
                  "streetAddress": "Business Bay Branch",
                  "addressLocality": "Dubai",
                  "addressRegion": "Dubai",
                  "addressCountry": "AE"
                },
                {
                  "@type": "PostalAddress",
                  "streetAddress": "Dubai Silicon Oasis",
                  "addressLocality": "Dubai",
                  "addressRegion": "Dubai",
                  "addressCountry": "AE"
                }
              ],
              "telephone": "+971-58-543-0016",
              "openingHours": "Mo-Su 10:00-22:00",
              "acceptsReservations": "True",
              "hasMenu": "https://arjan.chef-irina.com/"
            })
          }}
        />
      </head>
      <body className={titilliumWeb.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
