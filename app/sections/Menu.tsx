'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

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

export default function Menu() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  // Update useEffect to pause on either container hover or card hover
  useEffect(() => {
    if (isPaused || hoveredCard) return

    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % menuPages.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isPaused, hoveredCard])

  return (
    <section id="menu" className="py-20 bg-gray-50">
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
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 w-full"
                  onMouseEnter={() => setHoveredCard(item.name)}
                  onMouseLeave={() => setHoveredCard(null)}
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

          {/* Navigation Dots */}
          <div className="flex justify-center items-center gap-2 mt-12">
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
        </div>
      </div>
    </section>
  )
} 