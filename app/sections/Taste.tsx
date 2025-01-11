'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

const galleryItems = [
  {
    src: '/images/food/01_Borsh.JPG',
    alt: 'Borsh',
    className: 'col-span-2 row-span-2 h-[300px]'
  },
  {
    src: '/images/food/01_Cheburek.JPG',
    alt: 'Cheburek',
    className: 'col-span-1 row-span-1 h-[145px]'
  },
  {
    src: '/images/food/02_Crapes_With_Beef_Tounge&creamy_Mushroom_3pcs.JPG',
    alt: 'Crapes',
    className: 'col-span-1 row-span-1 h-[145px]'
  },
  {
    src: '/images/food/04_ChickenKiev.JPG',
    alt: 'Chicken Kiev',
    className: 'col-span-1 row-span-1 h-[145px]'
  },
  {
    src: '/images/food/04_Beetroot_Salad.JPG',
    alt: 'Beetroot Salad',
    className: 'col-span-1 row-span-1 h-[145px]'
  }
]

export default function Taste() {
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  return (
    <>
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="container-custom max-w-5xl">
          <div className="relative">
            {/* Title Section */}
            <div className="text-center mb-16">
              <motion.h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                A different taste
              </motion.h2>
              <motion.p
                className="text-xl text-gray-600"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                You will love the taste. Give a try!
              </motion.p>
            </div>

            {/* Gallery Grid */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              {galleryItems.map((item, index) => (
                <motion.div
                  key={index}
                  className={`relative rounded-xl overflow-hidden ${item.className} cursor-pointer`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  onClick={handleMenuClick}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 flex items-end justify-center pb-6"
                    whileHover={{ opacity: 1 }}
                  >
                    <span className="text-white font-medium">View Menu</span>
                  </motion.div>
                </motion.div>
              ))}
            </motion.div>

            {/* View Full Menu Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center mt-12"
            >
              <motion.button
                onClick={handleMenuClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full
                  hover:bg-primary/90 transition-all duration-300 text-lg font-medium group"
              >
                <span>Explore Full Menu</span>
                <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
              </motion.button>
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