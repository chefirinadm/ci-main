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
  title: 'Chef Irina - Authentic Slavic & Russian Restaurant Dubai',
  description: 'Discover authentic Slavic, Russian & Mediterranean cuisine at Chef Irina Restaurant Dubai. Enjoy traditional dishes and warm dining atmosphere at our Al Barsha, Business Bay & JLT locations.',
  keywords: 'Chef Irina Restaurant, Dubai restaurants, Slavic food Dubai, Russian cuisine, Uzbek food, Mediterranean restaurant, Dubai catering, Al Barsha restaurants, Business Bay dining, JLT restaurants, authentic Russian food, traditional Slavic cuisine, best restaurant Dubai',
  openGraph: {
    title: 'Chef Irina Restaurant - Authentic Slavic, Russian & Mediterranean Cuisine in Dubai',
    description: 'Experience authentic Slavic, Russian, Uzbek, and Mediterranean cuisine at Chef Irina Restaurant in Dubai. Enjoy traditional dishes, catering services, and a warm dining atmosphere.',
    url: 'https://chefirinauae.com',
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
    title: 'Chef Irina Restaurant - Authentic Slavic, Russian & Mediterranean Cuisine in Dubai',
    description: 'Experience authentic Slavic, Russian, Uzbek, and Mediterranean cuisine at Chef Irina Restaurant in Dubai.',
    images: ['/images/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#2B3674'
      }
    ]
  },
  verification: {
    google: 'YOUR_GOOGLE_VERIFICATION_CODE',
  },
  alternates: {
    canonical: 'https://chefirinauae.com',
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
              "description": "Authentic Slavic, Russian, Uzbek, and Mediterranean cuisine in Dubai",
              "priceRange": "$$",
              "servesCuisine": [
                "Slavic",
                "Russian",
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
