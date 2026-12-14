'use client'
import PageBanner from '../components/PageBanner'
import InPageSection from '../components/InPageSection'
import PlatformReviews from '../sections/PlatformReviews'
import Image from 'next/image'
import { motion } from 'framer-motion'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

const ResponsiveSquareImage = ({ src, alt }: { src: string; alt: string }) => {
  return (
    <motion.div 
      className="relative w-full h-[300px] sm:h-[350px] md:w-full md:h-[400px] lg:w-full lg:h-[450px] overflow-hidden rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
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
        image="/images/about/about.jpg"
        hideOverlay={true}
        hideText={true}
        imagePosition="50% 80%"
        imageScale={0.9}
      />

      {/* Unleash Section - Centered */}
      <InPageSection
        title="Unleash your taste adventure at chef irina restaurant"
        description={[
          "Prepare for an unforgettable exploration of global cuisine at Chef Irina Restaurant LLC. Positioned at the pulsating core of Al Barsha South 3, Dubai, we are committed to transporting our patrons on an exciting and diverse culinary journey that bridges continents right from their tables."
        ]}
        button={{
          text: "Order Now",
          href: "https://order.chefirina.kitchen/",
        }}
        className="text-center"
        fullWidth={true}
      />

      {/* First Section - Image Right */}
      <section className="w-full py-16 md:py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div className="order-2 md:order-1 text-center md:text-right">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">Venture beyond the ordinary</h2>
              <p className="text-gray-600 text-base sm:text-lg mb-6">
                Step inside the gastronomic universe of Chef Irina Restaurant, where each dish is a carefully crafted narrative of flavours, harmoniously blending the world's diverse culinary traditions. Our epicurean haven is not just a restaurant but a gateway into an intricate dance of tastes from various corners of the globe.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-end gap-3">
                <motion.a
                  href="https://order.chefirina.kitchen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Order Now</span>
                  <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
                <motion.a
                  href="https://wa.me/971501163782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-white text-primary rounded-full border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Book Catering</span>
                </motion.a>
              </div>
            </motion.div>
            <motion.div className="order-1 md:order-2 px-4 sm:px-8 md:px-0">
              <ResponsiveSquareImage
                src="/images/food/about-section/01_Borsh_soup.jpg"
                alt="Venture beyond the ordinary"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Second Section - Image Left */}
      <section className="w-full py-16 md:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div className="px-4 sm:px-8 md:px-0">
              <ResponsiveSquareImage
                src="/images/about/Fried_Pelmeni.jpeg"
                alt="Slavic Comforts"
              />
            </motion.div>
            <motion.div className="text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">Slavic Comforts:<br className="hidden sm:block" />Homely Embrace</h2>
              <p className="text-gray-600 text-base sm:text-lg mb-6">
                Feel the homely embrace of Slavic comfort food as we guide you through the endearing hearths of Slavic homes. The star here is our delicious pierogi, with each dough pocket enveloping a delightful story of heritage and tradition. Allow our comforting Slavic flavors to transport you back in time, evoking a sense of nostalgia with each mouthful.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3">
                <motion.a
                  href="https://order.chefirina.kitchen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Order Now</span>
                  <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
                <motion.a
                  href="https://wa.me/971501163782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-white text-primary rounded-full border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Book Catering</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Third Section - Image Right */}
      <section className="w-full py-16 md:py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div className="order-2 md:order-1 text-center md:text-right">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">The subtlety of japan:<br className="hidden sm:block" />Sushi spectacle</h2>
              <p className="text-gray-600 text-base sm:text-lg mb-6">
                Discover the nuanced artistry of Japan's culinary heritage with our finely crafted sushi. Each roll is a symphony of balance and perfection, combining fresh ingredients in an elegant showcase of taste and visual delight. Allow our sushi to guide you through Japan's rich gastronomic tapestry, each piece an embodiment of the profound respect for ingredients and technique.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-end gap-3">
                <motion.a
                  href="https://order.chefirina.kitchen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Order Now</span>
                  <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
                <motion.a
                  href="https://wa.me/971501163782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-white text-primary rounded-full border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Book Catering</span>
                </motion.a>
              </div>
            </motion.div>
            <motion.div className="order-1 md:order-2 px-4 sm:px-8 md:px-0">
              <ResponsiveSquareImage
                src="/images/food/about-section/04_King_Prawns_Roll.jpg"
                alt="The subtlety of japan"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fourth Section - Image Left */}
      <section className="w-full py-16 md:py-20 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div className="px-4 sm:px-8 md:px-0">
              <ResponsiveSquareImage
                src="/images/food/09_UzbekPilaf.JPG"
                alt="Central Asian Flavours"
              />
            </motion.div>
            <motion.div className="text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">A serenade of<br className="hidden sm:block" />central Asian flavours</h2>
              <p className="text-gray-600 text-base sm:text-lg mb-6">
                We invite you to journey through the fabled Silk Road with our Central Asian specialties. Experience a sensory adventure with our succulent lamb skewers, their robust flavours narrating the captivating tales of ancient spice routes. Each mouthful is a delightful exploration of the vivid flavours and cultural richness that has traversed this historic trade route.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-3">
                <motion.a
                  href="https://order.chefirina.kitchen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Order Now</span>
                  <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
                <motion.a
                  href="https://wa.me/971501163782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-white text-primary rounded-full border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Book Catering</span>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fifth Section - Image Right */}
      <section className="w-full py-16 md:py-20 lg:py-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div className="order-2 md:order-1 text-center md:text-right">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">Celebratory cuisine:<br className="hidden sm:block" />Your event, our culinary canvas</h2>
              <p className="text-gray-600 text-base sm:text-lg mb-6">
                At Chef Irina Restaurant, we are passionate about turning your special occasions into unforgettable culinary spectacles. Be it a joyous birthday, a romantic wedding, intellectual corporate gatherings or intimate family dinners, we promise to create a bespoke gastronomic adventure that delights and impresses. Each of our carefully curated dishes is a testament to our passion for food and our dedication to making your events memorable.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-end gap-3">
                <motion.a
                  href="https://order.chefirina.kitchen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Order Now</span>
                  <svg className="ml-2 w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.a>
                <motion.a
                  href="https://wa.me/971501163782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 sm:px-6 py-2 sm:py-3 bg-white text-primary rounded-full border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm sm:text-base">Book Catering</span>
                </motion.a>
              </div>
            </motion.div>
            <motion.div className="order-1 md:order-2 px-4 sm:px-8 md:px-0">
              <ResponsiveSquareImage
                src="/images/services/private-events/private-3.webp"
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