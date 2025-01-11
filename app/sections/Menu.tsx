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
      name: "Classic Borsch",
      description: "Traditional Russian soup with tender beef, beets, and fresh vegetables",
      category: "Soups",
      image: "/images/food/01_Borsh.JPG"
    },
    {
      name: "Cheburek",
      description: "Crispy fried turnover with seasoned meat filling",
      category: "Main Course",
      image: "/images/food/01_Cheburek.JPG"
    },
    {
      name: "Chicken Kiev",
      description: "Breaded chicken cutlet stuffed with herb butter",
      category: "Main Course",
      image: "/images/food/04_ChickenKiev.JPG"
    },
    {
      name: "Beetroot Salad",
      description: "Fresh beetroot salad with herbs and special dressing",
      category: "Salads",
      image: "/images/food/04_Beetroot_Salad.JPG"
    }
  ],
  [
    {
      name: "Crapes With Beef",
      description: "Delicate crepes filled with tender beef and creamy mushroom sauce",
      category: "Main Course",
      image: "/images/food/02_Crapes_With_Beef_Tounge&creamy_Mushroom_3pcs.JPG"
    },
    {
      name: "Meatballs Soup",
      description: "Hearty soup with tender meatballs and fresh vegetables",
      category: "Soups",
      image: "/images/food/04_MeatBalls_Soup.jpg"
    },
    {
      name: "Fried Pelmeni",
      description: "Traditional Russian dumplings, pan-fried to perfection",
      category: "Main Course",
      image: "/images/food/05_Fried_Pelmeni.jpeg"
    },
    {
      name: "Crab Salad",
      description: "Fresh crab meat salad with special dressing",
      category: "Salads",
      image: "/images/food/06_Crab_Salad.JPG"
    }
  ]
]

// Add a floating food icon background
const floatingIcons = [
  { icon: '🥘', position: 'top-10 left-20', rotation: 15 },
  { icon: '🍲', position: 'bottom-20 right-10', rotation: -10 },
  { icon: '🥗', position: 'top-40 right-20', rotation: 20 },
  // Add more food emojis
]

export default function Menu() {
  // Move all state declarations inside the component
  const [currentPage, setCurrentPage] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  // Timer effect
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
        {/* Floating Food Icons */}
        {floatingIcons.map((icon, index) => (
          <motion.div
            key={index}
            className={`absolute ${icon.position} text-4xl opacity-10`}
            animate={{
              y: [0, -10, 0],
              rotate: [0, icon.rotation, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: index * 0.3,
            }}
          >
            {icon.icon}
          </motion.div>
        ))}

        <div className="container-custom">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.span 
              className="text-primary font-semibold"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Our Menu
            </motion.span>
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Discover Our Culinary Journey
            </motion.h2>
            <motion.p 
              className="text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Experience a fusion of flavors from around the world, crafted with passion 
              and served with elegance.
            </motion.p>
          </div>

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

              {/* Updated Explore Full Menu Button */}
              <motion.button
                onClick={handleMenuClick}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px -15px rgba(30, 30, 75, 0.25)"
                }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-primary text-white rounded-full font-semibold"
              >
                Explore Full Menu
              </motion.button>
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