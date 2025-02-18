'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { HiArrowRight } from 'react-icons/hi'

// Menu data - Split into pages
const services = [
  {
    id: 1,
    icon: '🚚',
    title: 'Food Delivery',
    description: 'Enjoy the convenience of our food delivery services, bringing the flavors of Chef Irina Restaurant right to your doorstep. Our carefully crafted menus ensure a delightful experience, whether you\'re in the office or at home.',
    images: [
      '/images/services/food-delivery/talabat.jpg',
      '/images/services/food-delivery/deliveroo.jpg',
      '/images/services/food-delivery/careem.webp',
      '/images/services/food-delivery/noon-Food.jpg',
    ]
  },
  {
    id: 2,
    icon: '🍽️',
    title: 'Private Events',
    description: 'Let us cater your special occasions with our exceptional service and delectable menu options. Perfect for corporate events, private parties, and celebrations.',
    images: [
      '/images/services/private-events/private-1.jpg',
      '/images/services/private-events/private-2.webp',
      '/images/services/private-events/private-3.webp',
      '/images/services/private-events/private-4.jpg',
    ]
  },
  {
    id: 3,
    icon: '👨‍🍳',
    title: 'Personal Chef',
    description: 'Experience the luxury of having a personal chef prepare exquisite meals in your home. Perfect for intimate dinners and special occasions.',
    images: [
      '/images/services/personal-chef/chef-at-the-pass.webp',
      '/images/services/personal-chef/chef-services.webp',
      '/images/services/personal-chef/hotel-chef.webp',
      '/images/services/personal-chef/platting-4282016_1280.webp',
    ]
  },
  {
    id: 4,
    icon: '🏢',
    title: 'Corporate Catering',
    description: 'Elevate your business meetings and events with our professional catering services. We ensure quality and punctuality for all corporate functions.',
    images: [
      '/images/services/corporate-catering/catering-1.webp',
      '/images/services/corporate-catering/catering-2.webp',
      '/images/services/corporate-catering/catering-3.webp',
      '/images/services/corporate-catering/catering-4.png',
    ]
  }
]

// Add this helper function to get next service name
const getNextServiceName = (currentIndex: number, services: any[]) => {
  const nextIndex = (currentIndex + 1) % services.length
  return services[nextIndex].title
}

export default function Services() {
  const [activeService, setActiveService] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Auto-advance timer
  useEffect(() => {
    if (isPaused) return

    const timer = setInterval(() => {
      setActiveService((prev) => (prev + 1) % services.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [isPaused])

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden">
      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content - Single Service Card with Title Above */}
          <div className="relative">
            {/* Title Section - Moved here */}
            <div className="mb-12 text-center">
              <motion.h2 
                className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4 mx-auto"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Our Services
              </motion.h2>
              <motion.p 
                className="text-gray-600 text-lg"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                Reach out to us for your every need
              </motion.p>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={services[activeService].id}
                initial={{ 
                  opacity: 0,
                  rotateX: 45,
                  y: 50
                }}
                animate={{ 
                  opacity: 1,
                  rotateX: 0,
                  y: 0
                }}
                exit={{ 
                  opacity: 0,
                  rotateX: -45,
                  y: -50
                }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                  mass: 1
                }}
                style={{
                  perspective: 1000
                }}
              >
                <motion.div 
                  className="p-6 rounded-2xl cursor-pointer transition-all duration-300 relative bg-gray-50 backdrop-blur-sm"
                  whileHover={{ y: -5 }}
                  onHoverStart={() => setIsPaused(true)}
                  onHoverEnd={() => setIsPaused(false)}
                >
                  {/* Add a subtle gradient overlay */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
                              transition-opacity duration-300 bg-gradient-to-r from-primary/5 
                              via-transparent to-primary/5"
                  />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-4">
                      <motion.span 
                        className="text-3xl"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        {services[activeService].icon}
                      </motion.span>
                      <h3 className="text-xl font-bold text-primary">
                        {services[activeService].title}
                      </h3>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {services[activeService].description}
                    </p>
                    <motion.button
                      className="inline-flex items-center gap-2 text-primary font-semibold"
                      whileHover={{ x: 5 }}
                    >
                      Contact us 
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <HiArrowRight className="text-xl" />
                      </motion.span>
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between mt-8">
              {/* Navigation Dots - Left aligned */}
              <div className="flex gap-2">
                {services.map((_, index) => (
                  <motion.div
                    key={index}
                    className="h-1 rounded-full bg-primary/20 overflow-hidden cursor-pointer"
                    style={{ width: 24 }}
                    onClick={() => {
                      setActiveService(index)
                      setIsPaused(true)
                    }}
                  >
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ scaleX: 0 }}
                      animate={{ 
                        scaleX: index === activeService ? 1 : 0,
                        transition: index === activeService ? {
                          duration: 5,
                          ease: "linear"
                        } : { duration: 0.3 }
                      }}
                      style={{ originX: 0 }}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Next Service Name */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 text-gray-500"
              >
                <span className="text-sm">Next:</span>
                <motion.span
                  key={activeService}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="font-medium text-primary"
                >
                  {getNextServiceName(activeService, services)}
                </motion.span>
              </motion.div>
            </div>
          </div>

          {/* Right Content - Image Grid */}
          <div className="relative grid grid-cols-2 gap-2 h-[500px]">
            {services[activeService].images.map((image, index) => (
              <motion.div
                key={`${activeService}-${index}`}
                className="relative rounded-xl overflow-hidden"
                initial={{ 
                  opacity: 0,
                  y: 20,
                  scale: 0.95
                }}
                animate={{ 
                  opacity: 1,
                  y: 0,
                  scale: index === activeService % 4 ? 1 : 0.92,
                  boxShadow: index === activeService % 4 
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' 
                    : 'none'
                }}
                transition={{ 
                  duration: 0.6,
                  ease: [0.43, 0.13, 0.23, 0.96],
                  delay: index * 0.1
                }}
              >
                <Image
                  src={image}
                  alt={`Service image ${index + 1}`}
                  fill
                  className={`object-cover transition-all duration-700 ease-out ${
                    index === activeService % 4 ? 'scale-105' : 'scale-100'
                  }`}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  priority={index === 0}
                />

                {/* Darker overlay for inactive images */}
                <motion.div
                  className="absolute inset-0 bg-black"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: index === activeService % 4 ? 0 : 0.4
                  }}
                  transition={{ 
                    duration: 0.8,
                    ease: "easeInOut"
                  }}
                />

                {/* Enhanced active image effect */}
                {index === activeService % 4 && (
                  <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{
                      background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 100%)'
                    }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
} 