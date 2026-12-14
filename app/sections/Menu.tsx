'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

// Menu data - Split into pages
const menuPages = [
  [
    {
      name: "Borsh Soup",
      description: "Traditional Russian soup with tender beef, beets, and fresh vegetables",
      category: "Soups",
      image: "/images/food/menu-section/01_Borsh_soup.jpg"
    },
    {
      name: "Chicken Tabaka",
      description: "Georgian-style flattened chicken with herbs and spices",
      category: "Main Course",
      image: "/images/food/menu-section/02_Chicken_Tabaka.jpg"
    },
    {
      name: "Crapes With Beef Tounge and Creamy Mushroom",
      description: "Delicate crepes with beef tongue and creamy mushroom sauce",
      category: "Main Course",
      image: "/images/food/menu-section/03_Crapes_With_Beef_Tounge_and_Creamy_Mushroom.jpg"
    },
    {
      name: "Kholodnik",
      description: "Traditional cold soup perfect for summer refreshment",
      category: "Soups",
      image: "/images/food/menu-section/03_Kholodnik.jpg"
    }
  ],
  [
    {
      name: "Uzbek Bread (Lepeshka)",
      description: "Traditional Uzbek bread baked to perfection",
      category: "Bread",
      image: "/images/food/menu-section/03_Uzbek_Bread_(Lepeshka).jpg"
    },
    {
      name: "Lamp Chops",
      description: "Perfectly grilled lamb chops with special seasoning",
      category: "Main Course",
      image: "/images/food/menu-section/06_Lamp_Chops.jpg"
    },
    {
      name: "Khachapuri Adjarian",
      description: "Georgian cheese-filled bread with egg",
      category: "Specialties",
      image: "/images/food/menu-section/07_Khachapuri_Adjarian.jpg"
    },
    {
      name: "Oven Baked Fish & Veggies",
      description: "Oven-baked fish with seasonal vegetables",
      category: "Main Course",
      image: "/images/food/menu-section/08_Oven_Baked_Fish_&_Veggies.jpg"
    }
  ],
  [
    {
      name: "Profiteroles",
      description: "Light and airy pastries filled with cream",
      category: "Desserts",
      image: "/images/food/menu-section/11_Profiteroles.jpg"
    },
    {
      name: "Uzbek Pilaf Beef",
      description: "Traditional Uzbek rice dish with tender beef",
      category: "Main Course",
      image: "/images/food/menu-section/12_Uzbek_Pilaf_Beef.jpg"
    },
    {
      name: "Meat Platter",
      description: "Assortment of perfectly cooked meats",
      category: "Platters",
      image: "/images/food/menu-section/13_Meat_Platter.jpg"
    },
    {
      name: "Vanilla & Cherry Cake",
      description: "Delicate vanilla cake with fresh cherries",
      category: "Desserts",
      image: "/images/food/menu-section/13_Vanilla_&_cherry_cake.jpg"
    }
  ]
]

export default function Menu() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  useEffect(() => {
    if (isPaused || hoveredCard) return

    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % menuPages.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isPaused, hoveredCard])

  return (
    <>
      <section id="menu" className="py-20 bg-white relative overflow-hidden">
        <div className="container-custom">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
              Our Menu Experience
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sm sm:text-base text-gray-600 text-center max-w-2xl mx-auto mb-12"
            >
              View our diverse selection of authentic dishes
            </motion.p>
          </motion.div>

          {/* Menu Grid with AnimatePresence */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-2.5"
              >
                {menuPages[currentPage].map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 w-full cursor-pointer"
                    onMouseEnter={() => setHoveredCard(item.name)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onClick={handleMenuClick}
                  >
                    {/* Image Container */}
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Content */}
                    <div className="p-5 relative">
                      {/* Category Tag */}
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full mb-2">
                        {item.category}
                      </span>

                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>

                      <p className="text-gray-600 text-sm line-clamp-2">
                        {item.description}
                      </p>

                      {/* Hover line effect */}
                      <motion.div 
                        className="absolute bottom-0 left-0 h-0.5 bg-primary"
                        initial={{ width: 0 }}
                        whileHover={{ width: '100%' }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Navigation and Button Container */}
            <div className="flex items-center justify-center gap-8 mt-16">
              {/* Navigation Dots */}
              <div className="flex gap-2">
                {menuPages.map((_, index) => (
                  <motion.div
                    key={index}
                    className="h-1 rounded-full bg-primary/20 overflow-hidden cursor-pointer"
                    style={{ width: 24 }}
                    onClick={() => setCurrentPage(index)}
                  >
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ scaleX: 0 }}
                      animate={{ 
                        scaleX: index === currentPage ? 1 : 0,
                        transition: index === currentPage ? {
                          duration: 5,
                          ease: "linear"
                        } : { duration: 0.3 }
                      }}
                      style={{ originX: 0 }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <motion.a
                  href="https://order.chefirina.kitchen/"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 40px -15px rgba(30, 30, 75, 0.25)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-primary text-white rounded-full font-semibold text-center w-full sm:w-auto"
                >
                  Order Now
                </motion.a>
                <motion.a
                  href="https://wa.me/971501163782"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-white text-primary rounded-full font-semibold text-center w-full sm:w-auto
                    border border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all"
                >
                  Book Catering
                </motion.a>
              </div>
            </div>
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