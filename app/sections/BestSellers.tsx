'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const bestSellers = [
  {
    name: "Beef Stroganoff",
    description: "Tender strips of beef in a rich mushroom cream sauce",
    image: "/images/food/01_Borsh.JPG",
    category: "Main Course"
  },
  {
    name: "Chicken Kiev",
    description: "Breaded chicken cutlet with herb butter filling",
    image: "/images/food/04_ChickenKiev.JPG",
    category: "Signature Dish"
  },
  {
    name: "Classic Borscht",
    description: "Traditional beetroot soup with tender beef",
    image: "/images/food/01_Borsh.JPG",
    category: "Soups"
  },
  {
    name: "Beef Tongue",
    description: "Delicate beef tongue with creamy mushroom sauce",
    image: "/images/food/02_Crapes_With_Beef_Tounge&creamy_Mushroom_3pcs.JPG",
    category: "Specialties"
  }
]

export default function BestSellers() {
  const [isHovered, setIsHovered] = useState<number | null>(null)

  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h2 
            className="text-5xl md:text-6xl font-bold text-primary mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Our Best Sellers
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Discover our most loved dishes, crafted with passion and tradition
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence>
            {bestSellers.map((item, index) => (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onHoverStart={() => setIsHovered(index)}
                onHoverEnd={() => setIsHovered(null)}
              >
                {/* Image Container */}
                <div className="aspect-[4/5] relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay Gradient */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isHovered === index ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  
                  {/* Category Tag */}
                  <motion.div 
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full"
                    initial={{ x: 100 }}
                    animate={{ x: isHovered === index ? 0 : 100 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-primary text-sm font-medium">{item.category}</span>
                  </motion.div>
                </div>

                {/* Content */}
                <motion.div 
                  className="absolute bottom-0 left-0 right-0 p-6"
                  initial={{ y: '100%' }}
                  animate={{ y: isHovered === index ? 0 : '100%' }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="bg-white/90 backdrop-blur-sm p-6 rounded-xl">
                    <h3 className="text-xl font-bold text-primary mb-2">{item.name}</h3>
                    <p className="text-gray-600">{item.description}</p>
                    
                    {/* View Details Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-4 px-6 py-2 bg-primary/10 hover:bg-primary/20 text-primary 
                        rounded-full text-sm font-medium transition-colors duration-300"
                    >
                      View Details
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
} 