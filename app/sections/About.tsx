'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { TbLeaf, TbChefHat } from 'react-icons/tb'

export default function About() {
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
    <section id="about" className="py-20 bg-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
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
            <h2 className="text-5xl font-bold text-primary">
              Every Flavor<br />
              Tells a Story
            </h2>
            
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

            {/* Additional features or highlights can be added here */}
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

                    {/* Hover effect */}
                    <motion.div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 
                                transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at center, ${feature.color}05 0%, transparent 70%)`
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Add View Menu Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.a
                href="#menu"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px -15px rgba(30, 30, 75, 0.25)"
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative inline-flex items-center gap-3 bg-primary text-white px-8 py-4 rounded-full 
                          transition-all cursor-pointer select-none"
              >
                {/* Button content */}
                <div className="relative z-10 flex items-center gap-3">
                  <span className="font-semibold text-lg">View our menu</span>
                  
                  {/* Arrow icon */}
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <svg 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      xmlns="http://www.w3.org/2000/svg"
                      className="transform group-hover:translate-x-1 transition-transform duration-200"
                    >
                      <path 
                        d="M5 12H19M19 12L12 5M19 12L12 19" 
                        stroke="currentColor" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.div>
                </div>

                {/* Button effects */}
                <div className="absolute inset-0 overflow-hidden rounded-full z-0">
                  <motion.div
                    className="w-[200%] h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-45 absolute"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      repeatDelay: 0.5
                    }}
                  />
                </div>
                <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 
                              transition-opacity duration-300 bg-gradient-to-r from-white/0 
                              via-white/10 to-white/0 z-0" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
} 