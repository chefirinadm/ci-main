'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

const galleryItems = [
  {
    src: '/images/food/menu-section/13_Meat_Platter.jpg',
    alt: 'Meat Platter',
    category: 'Specialties',
    className: 'col-span-2 row-span-2'
  },
  {
    src: '/images/food/menu-section/02_Chicken_Tabaka.jpg',
    alt: 'Chicken Tabaka',
    category: 'Main Course',
    className: 'col-span-1 row-span-1'
  },
  {
    src: '/images/food/menu-section/07_Khachapuri_Adjarian.jpg',
    alt: 'Khachapuri Adjarian',
    category: 'Georgian Cuisine',
    className: 'col-span-1 row-span-1'
  },
  {
    src: '/images/food/menu-section/01_Borsh_soup.jpg',
    alt: 'Borsh Soup',
    category: 'Soups',
    className: 'col-span-1 row-span-1'
  },
  {
    src: '/images/food/menu-section/12_Uzbek_Pilaf_Beef.jpg',
    alt: 'Uzbek Pilaf',
    category: 'Uzbek Cuisine',
    className: 'col-span-1 row-span-1'
  }
]

export default function Taste() {
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  return (
    <>
      <section className="py-16 bg-white relative overflow-hidden">
        <div className="container-custom">
          <div className="relative">
            {/* Title Section */}
            <div className="text-center mb-12">
              <motion.h2
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Our Signature Dishes
              </motion.h2>
              <motion.p
                className="text-xl text-gray-600 max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Discover our most beloved creations, crafted with passion and expertise
              </motion.p>
            </div>

            {/* Bento Grid Gallery */}
            <motion.div 
              className="grid grid-cols-4 gap-5 w-full mx-auto"
              style={{ aspectRatio: '16/7' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {galleryItems.map((item, index) => (
                <motion.div
                  key={index}
                  className={`relative ${item.className} group cursor-pointer`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.1,
                    duration: 0.5,
                    ease: "easeOut"
                  }}
                  whileHover={{ scale: 1.02 }}
                  onClick={handleMenuClick}
                >
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes={index === 0 
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 50vw, 25vw"
                      }
                      priority={index === 0}
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Content Overlay - Food name and category */}
                  <motion.div
                    className="absolute inset-0 p-6 flex flex-col items-center justify-center"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="space-y-3 text-center"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className={`inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-white
                        ${index === 0 ? 'text-base' : 'text-sm'}`}
                      >
                        {item.category}
                      </span>
                      <h3 className={`text-white font-medium
                        ${index === 0 ? 'text-3xl md:text-4xl' : 'text-lg md:text-xl'}`}
                      >
                        {item.alt}
                      </h3>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.a
                href="https://order.chefirina.kitchen/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px -15px rgba(30, 30, 75, 0.25)"
                }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary text-white rounded-full
                  hover:bg-primary/90 transition-all duration-300 text-lg font-medium group w-full sm:w-auto"
              >
                <span>Order Now</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="transform group-hover:translate-x-1"
                >
                  →
                </motion.span>
              </motion.a>

              <motion.a
                href="https://wa.me/971501163782"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-primary rounded-full
                  border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300
                  text-lg font-medium group w-full sm:w-auto"
              >
                <span>Book Catering</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>
      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </>
  )
} 