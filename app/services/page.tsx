'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { GiPartyPopper, GiCook, GiMeal } from 'react-icons/gi'
import { FaTruck } from 'react-icons/fa'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

const services = [
  {
    icon: GiPartyPopper,
    title: 'Event Catering',
    description: 'From intimate gatherings to grand celebrations, we provide full-service catering with authentic Slavic, Russian, and Mediterranean cuisine.',
    image: '/images/services/private-events/private-3.webp',
    slug: '/services/event-catering',
    delay: 0.1
  },
  {
    icon: GiCook,
    title: 'Private Chef',
    description: 'Experience personalized culinary excellence with our private chef service, bringing restaurant-quality dishes to your home.',
    image: '/images/services/personal-chef/private-chef.jpg',
    slug: '/services/private-chef',
    delay: 0.2
  },
  {
    icon: FaTruck,
    title: 'Food Delivery',
    description: 'Enjoy our delicious meals in the comfort of your home with our reliable delivery service across Dubai.',
    image: '/images/services/food-delivery/deliveroo.jpg',
    slug: '/services/food-delivery',
    delay: 0.3
  },
  {
    icon: GiMeal,
    title: 'Corporate Catering',
    description: 'Elevate your corporate events with our professional catering services, featuring diverse menu options and impeccable presentation.',
    image: '/images/services/corporate-catering/catering-4.png',
    slug: '/services/corporate-catering',
    delay: 0.4
  }
]

export default function Services() {
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  return (
    <main>
      <PageBanner
        title="Our Services"
        image="/images/services/chef-irina-dso.jpg"
        hideOverlay={false}
        hideText={false}
        imagePosition="50% 70%"
        imageScale={1.2}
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
            <h2 className="text-5xl font-bold text-primary mb-4">Experience Our Premium Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              View our menu and read customer reviews about our authentic Slavic, Mediterranean, Japanese & Central Asian cuisine, including our premium beef dishes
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
                <div className="mt-5">
                  <Link
                    href={service.slug}
                    className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary/80 transition-colors"
                  >
                    Read more
                    <span className="text-base leading-none">→</span>
                  </Link>
                </div>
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
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.a
                href="https://order.chefirina.kitchen/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white rounded-full
                  hover:bg-primary/90 transition-all duration-300 text-lg font-medium group w-full sm:w-auto"
              >
                <span>Order Now</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </motion.a>

              <motion.a
                href="https://wa.me/971501163782"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary rounded-full
                  border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300
                  text-lg font-medium w-full sm:w-auto"
              >
                <span>Book Catering</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </motion.a>
            </div>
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