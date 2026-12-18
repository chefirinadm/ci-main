import type { Metadata } from 'next'
import { Titillium_Web } from 'next/font/google'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppBubble from './components/WhatsAppBubble'
import HideOnHome from './components/HideOnHome'
import Script from 'next/script'

const titilliumWeb = Titillium_Web({
  weight: ['300', '400', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'arial'],
  adjustFontFallback: true,
})

/** GA4 measurement ID — override via NEXT_PUBLIC_GA_MEASUREMENT_ID if needed */
const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? 'G-D712LNPGMC'

/** Google Tag Manager container — other tags (e.g. Ads, Meta) live here */
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-T7L4D6J6'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.chefirinauae.com'),
  title: 'Authentic Slavic Cuisine in Dubai - Chef Irina | Uzbek & Japanese',
  description: 'Experience authentic Slavic, Uzbek, Japanese & Mediterranean cuisine in Dubai. Three locations: Al Barsha, Business Bay & Silicon Oasis.',
  keywords: 'Russian cuisine Dubai, Russian food Dubai, Uzbek cuisine, Japanese cuisine Dubai, Mediterranean cuisine Dubai, Chef Irina Dubai',
  openGraph: {
    title: 'Authentic Slavic Cuisine in Dubai - Chef Irina | Uzbek & Japanese',
    description: 'Experience authentic Slavic, Uzbek, Japanese & Mediterranean cuisine in Dubai. Three locations: Al Barsha, Business Bay & Silicon Oasis.',
    url: 'https://www.chefirinauae.com',
    siteName: 'Chef Irina Dubai',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Authentic Slavic Cuisine in Dubai - Chef Irina',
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
    title: 'Authentic Slavic Cuisine in Dubai - Chef Irina',
    description: 'Experience authentic Slavic, Uzbek, Japanese & Mediterranean cuisine in Dubai.',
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
        <meta name="google-site-verification" content="Qg_xeyClTs-lSChazM8DjjMMxLsVyHZFjEswJU85rlQ" />
        {/* Google Tag Manager — container for tags (avoid duplicating this GA4 ID inside GTM or pageviews may double-count) */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* Google Analytics (GA4) — direct gtag install */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              "name": "Chef Irina Dubai",
              "image": "https://chefirinauae.com/images/logo-ci.png",
              "description": "Authentic Slavic, Uzbek, Japanese & Mediterranean cuisine in Dubai",
              "priceRange": "$$",
              "servesCuisine": [
                "Slavic",
                "Uzbek",
                "Japanese",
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
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>
        <HideOnHome also={['/career', '/about', '/contact']}><Navbar /></HideOnHome>
        {children}
        <HideOnHome also={['/career', '/about', '/contact']}><Footer /></HideOnHome>
        <HideOnHome><WhatsAppBubble /></HideOnHome>
      </body>
    </html>
  )
}
