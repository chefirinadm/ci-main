'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { TbLeaf, TbChefHat } from 'react-icons/tb'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

export default function About() {
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  const features = [
    {
      icon: <TbLeaf className="w-8 h-8" />,
      title: "Fresh Ingredients",
      description: "Only the finest, carefully selected ingredients",
      color: "text-green-500",
      delay: 0.2
    },
    {
      icon: <TbChefHat className="w-8 h-8" />,
      title: "Expert Chefs",
      description: "Professionally trained culinary artists",
      color: "text-blue-500",
      delay: 0.3
    }
  ]

  return (
    <>
      <section id="about" className="py-20 bg-white">
        <div className="container-custom">
          {/* Mobile-first layout */}
          <div className="flex flex-col md:hidden gap-8 mb-12">
            {/* Title first */}
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl font-bold text-primary text-center px-4"
            >
              Every Flavor<br />
              Tells a Story
            </motion.h2>

            {/* Image second */}
            <motion.div 
              className="relative px-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                <Image
                  src="/images/food/01_Borsh.JPG"
                  alt="Signature Dish"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Stats Card */}
              <motion.div 
                className="absolute -bottom-8 right-4 bg-white p-6 rounded-2xl shadow-xl w-56"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <h4 className="text-3xl font-bold text-primary">10+</h4>
                    <p className="text-gray-600 text-sm">Years Experience</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-3xl font-bold text-primary">98+</h4>
                    <p className="text-gray-600 text-sm">Special Dishes</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Content third */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6 px-4 mt-8"
            >
              <div className="space-y-4 text-gray-600">
                <p>
                  Welcome to chef Irina's kitchen where we bring the best of culinary 
                  experiences right to your doorstep. Our mission is to simply provide 
                  our customers with exceptional food and service that exceeds their 
                  expectations every time.
                </p>
                
                <p>
                  Our highly trained professional chefs aim to make every experience 
                  delicious and heavenly by curating dishes with utmost care.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid gap-6 mt-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: feature.delay }}
                    className="group"
                  >
                    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300">
                      <motion.div
                        className={`p-3 rounded-full ${feature.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        {feature.icon}
                      </motion.div>
                      
                      <div className="space-y-1">
                        <motion.h4 
                          className={`text-lg font-semibold ${feature.color}`}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          {feature.title}
                        </motion.h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* View Menu Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="flex justify-center"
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
            </motion.div>
          </div>

          {/* Desktop layout - unchanged */}
          <div className="hidden md:grid md:grid-cols-2 gap-12 items-center">
            {/* Left Image with Animation */}
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                <Image
                  src="/images/food/01_Borsh.JPG"
                  alt="Signature Dish"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Stats Card */}
              <motion.div 
                className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl md:w-64"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <h4 className="text-3xl font-bold text-primary">10+</h4>
                    <p className="text-gray-600 text-sm">Years Experience</p>
                  </div>
                  <div className="text-center">
                    <h4 className="text-3xl font-bold text-primary">98+</h4>
                    <p className="text-gray-600 text-sm">Special Dishes</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <h2 className="text-5xl font-bold text-primary mb-4">
                Experience Our Culinary Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                View our authentic menu featuring premium beef dishes and read our customer reviews
              </p>
              
              <div className="space-y-4 text-gray-600">
                <p>
                  Welcome to chef Irina's kitchen where we bring the best of culinary 
                  experiences right to your doorstep. Our mission is to simply provide 
                  our customers with exceptional food and service that exceeds their 
                  expectations every time.
                </p>
                
                <p>
                  Our highly trained professional chefs aim to make every experience 
                  delicious and heavenly by curating dishes with utmost care.
                </p>
              </div>

              {/* Features Grid */}
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: feature.delay }}
                    className="group"
                  >
                    <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-all duration-300">
                      <motion.div
                        className={`p-3 rounded-full ${feature.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        {feature.icon}
                      </motion.div>
                      
                      <div className="space-y-1">
                        <motion.h4 
                          className={`text-lg font-semibold ${feature.color}`}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                        >
                          {feature.title}
                        </motion.h4>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* View Menu Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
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