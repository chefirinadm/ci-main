'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

const bestSellers = [
  {
    title: "Borsh Soup",
    description: "Traditional Russian beetroot soup with tender beef, served with fresh sour cream and herbs",
    image: "/images/food/best-sellers/01_Borsh_soup.jpg",
    category: "Soups",
    price: "38 AED"
  },
  {
    title: "Beef Stroganoff with Mashed Potatoes",
    description: "Tender strips of beef in a rich mushroom cream sauce, served with creamy mashed potatoes",
    image: "/images/food/best-sellers/02_Beef_Stroganoff_with_mashed_potatoes.jpg",
    category: "Main Course",
    price: "45 AED"
  },
  {
    title: "Beef Tongue",
    description: "Delicate beef tongue with creamy mushroom sauce, served with roasted potatoes",
    image: "/images/food/best-sellers/03_Beef_Tongue.jpg",
    category: "Specialties",
    price: "46 AED"
  },
  {
    title: "Chicken Kiev",
    description: "Classic breaded chicken cutlet filled with herb butter, served with roasted vegetables",
    image: "/images/food/best-sellers/04_Chicken_Kiev.jpg",
    category: "Main Course",
    price: "42 AED"
  }
]

export default function BestSellers() {
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  return (
    <>
      <section className="w-full py-20 bg-white">
        {/* Title Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="container-custom mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Best-Selling Dishes
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From premium beef dishes to authentic specialties, discover our most loved creations
          </p>
        </motion.div>

        {/* Updated Food Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
          {bestSellers.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative h-[500px] group cursor-pointer overflow-hidden"
              onClick={handleMenuClick}
            >
              {/* Large Number Indicator */}
              <div className="absolute top-0 right-0 p-8 z-20">
                <span className="font-bold text-[120px] text-white opacity-5">
                  #{index + 1}
                </span>
              </div>

              {/* Image Container */}
              <div className="absolute inset-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>

              {/* Updated Gradient Overlay - Darker by default */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/90 
                             opacity-80 transition-all duration-300 group-hover:opacity-95" />

              {/* Content Container - Updated to show description by default */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">
                <div className="transform transition-all duration-300 group-hover:translate-y-[-10px]">
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block px-4 py-1 bg-black/50 backdrop-blur-sm 
                      border border-white/10 rounded-full text-sm mb-4
                      transition-all duration-300 group-hover:bg-black/70"
                  >
                    {item.category}
                  </motion.span>

                  <h3 className="text-2xl font-bold mb-3 transform transition-all duration-300 
                    group-hover:translate-x-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-200 mb-4 transition-all duration-300
                    group-hover:translate-x-2">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold group-hover:translate-x-2 
                      transition-all duration-300">
                      {item.price}
                    </span>
                    <div className="inline-flex items-center gap-2 text-white transform 
                      transition-all duration-300 group-hover:translate-x-2">
                      <span className="text-sm font-medium">Order Now</span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        →
                      </motion.span>
                    </div>
                  </div>
                </div>

                {/* Animated Line */}
                <div className="absolute bottom-0 left-0 w-full h-[2px] overflow-hidden">
                  <div className="h-full bg-white w-0 group-hover:w-full transition-all duration-300" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </>
  )
} 