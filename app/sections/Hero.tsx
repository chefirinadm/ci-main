'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useAnimation, AnimatePresence } from 'framer-motion'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

const titles = [
  {
    main: "Slavic Cuisine",
    heading: "Traditional",
    sub: "Heritage",
    description: "Experience authentic Slavic flavors crafted with passion and expertise. Discover traditional recipes that have been perfected through generations."
  },
  {
    main: "Japanese Cuisine",
    heading: "Modern",
    sub: "Excellence",
    description: "Where precision meets innovative culinary artistry in every dish. Savor the harmony of traditional Japanese techniques with contemporary presentation."
  },
  {
    main: "Mediterranean Cuisine",
    heading: "Fresh",
    sub: "Elegance",
    description: "Indulge in the vibrant flavors of Mediterranean cooking with fresh ingredients. Experience the perfect blend of healthy and delicious dining."
  },
  {
    main: "Central Asian Cuisine",
    heading: "Authentic",
    sub: "Tradition",
    description: "Discover the rich heritage of Central Asian cooking with our signature dishes. Each plate tells a story of ancient traditions and bold flavors."
  }
]

// Remove all the icon configurations
const locations = [
  { name: 'Arjan', delay: 0 },
  { name: 'Business bay', delay: 0.2 },
  { name: 'Silicon Oasis', delay: 0.4 }
]

const images = [
  '/images/about/DSC09465.jpg',
  '/images/about/12_Uzbek_Pilaf_Beef.jpg'
]

export default function Hero() {
  const controls = useAnimation()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  useEffect(() => {
    controls.start({
      opacity: 1,
      transition: { duration: 2, repeat: Infinity, repeatType: "reverse" }
    })

    const titleTimer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % titles.length)
    }, 5000)

    const imageTimer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }, 5000)

    return () => {
      clearInterval(titleTimer)
      clearInterval(imageTimer)
    }
  }, [controls])

  return (
    <section id="home" className="relative min-h-[calc(100vh-80px)] flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-30"
        >
          <motion.div 
            className="absolute top-0 left-0 w-full h-full"
            animate={{
              background: [
                'radial-gradient(circle at 0% 0%, rgb(59, 130, 246) 0%, transparent 50%)',
                'radial-gradient(circle at 0% 0%, rgb(37, 99, 235) 0%, transparent 50%)',
                'radial-gradient(circle at 0% 0%, rgb(29, 78, 216) 0%, transparent 50%)',
                'radial-gradient(circle at 0% 0%, rgb(37, 99, 235) 0%, transparent 50%)',
                'radial-gradient(circle at 0% 0%, rgb(59, 130, 246) 0%, transparent 50%)',
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div 
            className="absolute bottom-0 right-0 w-full h-full"
            animate={{
              background: [
                'radial-gradient(circle at 100% 100%, rgb(96, 165, 250) 0%, transparent 50%)',
                'radial-gradient(circle at 100% 100%, rgb(59, 130, 246) 0%, transparent 50%)',
                'radial-gradient(circle at 100% 100%, rgb(37, 99, 235) 0%, transparent 50%)',
                'radial-gradient(circle at 100% 100%, rgb(59, 130, 246) 0%, transparent 50%)',
                'radial-gradient(circle at 100% 100%, rgb(96, 165, 250) 0%, transparent 50%)',
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
              delay: 4
            }}
          />
        </div>
      </div>

      <div className="container-custom relative z-[2]">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Mobile-first layout with reordered sections */}
          
          {/* Image Section - First on mobile */}
          <div className="relative order-1 md:order-2 w-full h-full flex items-center justify-center pt-12 md:pt-16">
            <motion.div 
              className="relative w-[320px] sm:w-[380px] md:w-[440px] h-[300px] sm:h-[400px] md:h-[450px] mx-auto md:mx-0"
              style={{ perspective: 2000 }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white/90 rounded-3xl blur-2xl scale-95 -z-10" />
              
              {/* Stack of cards */}
              <div className="relative w-full h-full">
                {images.map((image, index) => {
                  const isActive = index === currentImageIndex;
                  const isNext = index === (currentImageIndex + 1) % images.length;
                  return (
                    <motion.div
                      key={image}
                      className="absolute inset-0 rounded-3xl overflow-hidden"
                      style={{
                        zIndex: isActive ? 20 : 10,
                        translateY: isNext ? -16 : 0,
                        translateX: isNext ? -8 : 0,
                        opacity: isActive ? 1 : (isNext ? 0.9 : 0),
                      }}
                      initial={{ 
                        scale: isNext ? 0.97 : 1,
                      }}
                      animate={{
                        scale: isActive ? 1 : (isNext ? 0.97 : 0.95),
                        opacity: isActive ? 1 : (isNext ? 0.9 : 0),
                        transition: {
                          duration: 0.5,
                          ease: "easeOut"
                        }
                      }}
                      whileHover={{ 
                        scale: 1,
                        translateY: isNext ? -20 : 0,
                        opacity: 1,
                        transition: { duration: 0.3 }
                      }}
                    >
                      <div className="relative w-full h-full shadow-lg">
                        <Image
                          src={image}
                          alt={`Gallery image ${index + 1}`}
                          fill
                          priority={index === 0}
                          loading={index === 0 ? "eager" : "lazy"}
                          sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 440px"
                          className="object-cover"
                          quality={90}
                        />
                        {/* Card overlay gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                        {/* Card border shine */}
                        <div className="absolute inset-0 border border-white/10 rounded-3xl" />
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* Card shadows */}
              <motion.div
                className="absolute -bottom-6 left-1/2 w-[95%] h-[8px] bg-black/10 blur-lg rounded-full -z-10"
                style={{
                  translateX: '-50%',
                  translateY: 0,
                }}
              />
              <motion.div
                className="absolute -bottom-6 left-1/2 w-[95%] h-[8px] bg-black/10 blur-lg rounded-full -z-10"
                style={{
                  translateX: '-50%',
                  translateY: 4,
                  opacity: 0.7,
                }}
              />
            </motion.div>

            {/* Image Navigation dots */}
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex justify-center gap-2 mb-4">
              {images.map((_, index) => (
                <motion.button
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentImageIndex ? 'bg-primary' : 'bg-primary/20'
                  }`}
                  onClick={() => setCurrentImageIndex(index)}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>

          {/* Content Section */}
          <div className="max-w-2xl w-full order-2 md:order-1 px-4 md:px-0 flex flex-col items-center md:items-start">
            {/* Location Badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 md:px-6 py-2 md:py-3 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 mb-6 md:mb-8 shadow-sm hover:shadow-md transition-all relative group text-xs sm:text-sm md:text-base"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-xl group-hover:blur-2xl transition-all"
              />
              
              <Image 
                src="/images/location.svg" 
                alt="Location" 
                width={20} 
                height={20}
                className="relative"
              />
              
              <div className="flex items-center gap-2 relative">
                {locations.map((location, index) => (
                  <motion.div
                    key={location.name}
                    className="flex items-center gap-2"
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: location.delay, duration: 0.5 }}
                  >
                    {index > 0 && (
                      <motion.span 
                        className="w-1.5 h-1.5 bg-primary/20 rounded-full"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative group cursor-pointer"
                    >
                      <span className="relative z-10">{location.name}</span>
                      <motion.div
                        className="absolute inset-0 bg-primary/5 rounded-full -z-10"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileHover={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Title Section */}
            <div className="mb-4 relative h-[180px] sm:h-[200px] md:h-[240px] w-full text-center md:text-left">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.5 }}
                  className="absolute w-full"
                >
                  <motion.h1 
                    className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight text-primary mb-3 sm:mb-4 md:mb-6"
                  >
                    <div className="overflow-hidden">
                      <motion.span 
                        className="block"
                        initial={{ y: 80 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                      >
                        {titles[currentIndex].heading}
                      </motion.span>
                    </div>
                    <div className="overflow-hidden">
                      <motion.span 
                        className="block"
                        initial={{ y: 80 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                      >
                        {titles[currentIndex].main}
                      </motion.span>
                    </div>
                  </motion.h1>

                  <motion.p 
                    className="text-sm sm:text-base md:text-xl text-gray-600 mb-4 sm:mb-6 md:mb-8 leading-relaxed max-w-xl mx-auto md:mx-0"
                  >
                    {titles[currentIndex].description.split(' ').map((word, i) => (
                      <motion.span
                        key={i}
                        className="inline-block mr-1"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ 
                          delay: 0.4 + (i * 0.03),
                          duration: 0.5,
                          ease: "easeOut"
                        }}
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.p>

                  {/* Navigation dots */}
                  <div className="flex justify-center md:justify-start gap-1 sm:gap-1.5 md:gap-2 mb-4 sm:mb-6 md:mb-8">
                    {titles.map((_, index) => (
                      <motion.div
                        key={index}
                        className="h-1 rounded-full bg-primary/20 overflow-hidden"
                        style={{ width: 24 }}
                      >
                        <motion.div
                          className="h-full bg-primary"
                          initial={{ scaleX: 0 }}
                          animate={{ 
                            scaleX: index === currentIndex ? 1 : 0,
                            transition: index === currentIndex ? {
                              duration: 5,
                              ease: "linear"
                            } : { duration: 0.3 }
                          }}
                          style={{ originX: 0 }}
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* View Menu Button */}
                  <div className="flex justify-center md:justify-start">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    >
                      <motion.a
                        href="https://arjan.chef-irina.com/"
                        onClick={handleMenuClick}
                        whileHover={{ 
                          scale: 1.05,
                          boxShadow: "0 20px 40px -15px rgba(30, 30, 75, 0.25)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative inline-flex items-center gap-1.5 sm:gap-2 md:gap-3 bg-primary text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full 
                                  transition-all cursor-pointer select-none text-sm sm:text-base md:text-lg"
                      >
                        {/* Button content */}
                        <div className="relative z-10 flex items-center gap-3">
                          <span className="font-semibold text-lg">View menu</span>
                          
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
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </section>
  )
} 