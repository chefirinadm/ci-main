'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { GiPartyPopper, GiCook, GiMeal } from 'react-icons/gi'
import { FaTruck } from 'react-icons/fa'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'
import type { Metadata } from 'next'

const services = [
  {
    icon: GiPartyPopper,
    title: 'Event Catering',
    description: 'From intimate gatherings to grand celebrations, we provide full-service catering with authentic Slavic, Russian, and Mediterranean cuisine.',
    image: '/images/food/07_MixGrill.JPG',
    delay: 0.1
  },
  {
    icon: GiCook,
    title: 'Private Chef',
    description: 'Experience personalized culinary excellence with our private chef service, bringing restaurant-quality dishes to your home.',
    image: '/images/food/04_ChickenKiev.JPG',
    delay: 0.2
  },
  {
    icon: FaTruck,
    title: 'Food Delivery',
    description: 'Enjoy our delicious meals in the comfort of your home with our reliable delivery service across Dubai.',
    image: '/images/food/01_Borsh.JPG',
    delay: 0.3
  },
  {
    icon: GiMeal,
    title: 'Corporate Catering',
    description: 'Elevate your corporate events with our professional catering services, featuring diverse menu options and impeccable presentation.',
    image: '/images/food/02_Crapes_With_Beef_Tounge&creamy_Mushroom_3pcs.JPG',
    delay: 0.4
  }
]

export const metadata: Metadata = {
  title: 'Services - Catering & Private Events by Chef Irina Dubai',
  description: 'Explore Chef Irina Restaurant\'s premium services including event catering, food delivery, private chef services, and corporate catering in Dubai.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/services',
  },
}

export default function Services() {
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  return (
    <main>
      <PageBanner
        title="Our Services"
        image="/images/food/04_ChickenKiev.JPG"
        hideOverlay={false}
        hideText={false}
      />

      {/* Services Introduction */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-primary mb-4">Exceptional Culinary Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the finest in Slavic, Russian, Uzbek, and Mediterranean cuisine through our comprehensive range of services. 
              From private events to corporate functions, we bring the authentic taste of our kitchen to you.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: service.delay }}
                className="group"
              >
                <div className="relative h-[300px] rounded-2xl overflow-hidden mb-6">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <service.icon className="w-10 h-10 mb-2" />
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-16"
          >
            <motion.button
              onClick={handleMenuClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full
                hover:bg-primary/90 transition-all duration-300 text-lg font-medium group"
            >
              <span>View Our Menu</span>
              <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
            </motion.button>
          </motion.div>
        </div>
      </section>

      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </main>
  )
} 