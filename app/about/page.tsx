'use client'
import PageBanner from '../components/PageBanner'
import InPageSection from '../components/InPageSection'
import PlatformReviews from '../sections/PlatformReviews'
import Image from 'next/image'
import { motion } from 'framer-motion'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Chef Irina - Our Story & Culinary Journey in Dubai',
  description: 'Learn about Chef Irina Restaurant\'s journey in bringing authentic Slavic, Japanese & Mediterranean cuisine to Dubai. Discover our story, values, and culinary expertise.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/about',
  },
}

const ResponsiveSquareImage = ({ src, alt }: { src: string; alt: string }) => {
  return (
    <motion.div 
      className="relative w-[500px] h-[350px] md:w-[550px] md:h-[400px] lg:w-[600px] lg:h-[450px] overflow-hidden rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.5 }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        priority
      />
    </motion.div>
  )
}

export default function About() {
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  return (
    <main>
      <PageBanner
        title="About Us"
        image="/images/07_MixGrill.JPG"
        hideOverlay={true}
        hideText={true}
      />

      {/* Unleash Section - Centered */}
      <InPageSection
        title="Unleash your taste adventure at chef irina restaurant"
        description={[
          "Prepare for an unforgettable exploration of global cuisine at Chef Irina Restaurant LLC. Positioned at the pulsating core of Al Barsha South 3, Dubai, we are committed to transporting our patrons on an exciting and diverse culinary journey that bridges continents right from their tables."
        ]}
        button={{
          text: "View our menu",
          href: "https://arjan.chef-irina.com/",
          onClick: handleMenuClick
        }}
        className="text-center"
        fullWidth={true}
      />

      {/* First Section - Image Right */}
      <section className="w-full h-[800px] flex items-center">
        <div className="container mx-auto px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2 items-center">
            <motion.div className="text-right max-w-[540px] ml-auto">
              <h2 className="text-5xl font-bold text-primary mb-4">Venture beyond the ordinary</h2>
              <p className="text-gray-600 text-lg mb-6">
                Step inside the gastronomic universe of Chef Irina Restaurant, where each dish is a carefully crafted narrative of flavours, harmoniously blending the world's diverse culinary traditions. Our epicurean haven is not just a restaurant but a gateway into an intricate dance of tastes from various corners of the globe.
              </p>
              <div className="flex justify-end">
                <motion.button
                  onClick={handleMenuClick}
                  className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View our menu
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
            <motion.div className="flex justify-end w-fit">
              <ResponsiveSquareImage
                src="/images/food/01_Borsh.JPG"
                alt="Venture beyond the ordinary"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Second Section - Image Left */}
      <section className="w-full h-[800px] flex items-center justify-center bg-gray-50">
        <div className="max-w-[1280px] w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 items-center">
            <motion.div className="flex justify-start">
              <ResponsiveSquareImage
                src="/images/food/05_Fried_Pelmeni.jpeg"
                alt="Slavic Comforts"
              />
            </motion.div>
            <motion.div className="text-left max-w-[540px]">
              <h2 className="text-5xl font-bold text-primary mb-4">Slavic Comforts:<br />Homely Embrace</h2>
              <p className="text-gray-600 text-lg mb-6">
                Feel the homely embrace of Slavic comfort food as we guide you through the endearing hearths of Slavic homes. The star here is our delicious pierogi, with each dough pocket enveloping a delightful story of heritage and tradition. Allow our comforting Slavic flavors to transport you back in time, evoking a sense of nostalgia with each mouthful.
              </p>
              <div className="flex justify-start">
                <motion.button
                  onClick={handleMenuClick}
                  className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View our menu
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Third Section - Image Right */}
      <section className="w-full h-[800px] flex items-center justify-center">
        <div className="max-w-[1280px] w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 items-center">
            <motion.div className="text-right max-w-[540px] ml-auto">
              <h2 className="text-5xl font-bold text-primary mb-4">The subtlety of japan:<br />Sushi spectacle</h2>
              <p className="text-gray-600 text-lg mb-6">
                Discover the nuanced artistry of Japan's culinary heritage with our finely crafted sushi. Each roll is a symphony of balance and perfection, combining fresh ingredients in an elegant showcase of taste and visual delight. Allow our sushi to guide you through Japan's rich gastronomic tapestry, each piece an embodiment of the profound respect for ingredients and technique.
              </p>
              <div className="flex justify-end">
                <motion.button
                  onClick={handleMenuClick}
                  className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View our menu
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
            <motion.div className="flex justify-end">
              <ResponsiveSquareImage
                src="/images/food/02_Crapes_With_Beef_Tounge&creamy_Mushroom_3pcs.JPG"
                alt="The subtlety of japan"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fourth Section - Image Left */}
      <section className="w-full h-[800px] flex items-center justify-center bg-gray-50">
        <div className="max-w-[1280px] w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 items-center">
            <motion.div className="flex justify-start">
              <ResponsiveSquareImage
                src="/images/food/09_UzbekPilaf.JPG"
                alt="Central Asian Flavours"
              />
            </motion.div>
            <motion.div className="text-left max-w-[540px]">
              <h2 className="text-5xl font-bold text-primary mb-4">A serenade of<br />central Asian flavours</h2>
              <p className="text-gray-600 text-lg mb-6">
                We invite you to journey through the fabled Silk Road with our Central Asian specialties. Experience a sensory adventure with our succulent lamb skewers, their robust flavours narrating the captivating tales of ancient spice routes. Each mouthful is a delightful exploration of the vivid flavours and cultural richness that has traversed this historic trade route.
              </p>
              <div className="flex justify-start">
                <motion.button
                  onClick={handleMenuClick}
                  className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View our menu
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fifth Section - Image Right */}
      <section className="w-full h-[800px] flex items-center justify-center">
        <div className="max-w-[1280px] w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 items-center">
            <motion.div className="text-right max-w-[540px] ml-auto">
              <h2 className="text-5xl font-bold text-primary mb-4">Celebratory cuisine:<br />Your event, our culinary canvas</h2>
              <p className="text-gray-600 text-lg mb-6">
                At Chef Irina Restaurant, we are passionate about turning your special occasions into unforgettable culinary spectacles. Be it a joyous birthday, a romantic wedding, intellectual corporate gatherings or intimate family dinners, we promise to create a bespoke gastronomic adventure that delights and impresses. Each of our carefully curated dishes is a testament to our passion for food and our dedication to making your events memorable.
              </p>
              <div className="flex justify-end">
                <motion.button
                  onClick={handleMenuClick}
                  className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View our menu
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
            <motion.div className="flex justify-end">
              <ResponsiveSquareImage
                src="/images/food/04_ChickenKiev.JPG"
                alt="Celebratory cuisine"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Platform Reviews Section */}
      <PlatformReviews />
      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </main>
  )
} 