'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useAnimation, AnimatePresence } from 'framer-motion'
import { GiCookingPot, GiBowlOfRice, GiCook, GiKnifeFork, GiCoffeeCup } from 'react-icons/gi'
import { IoRestaurant } from 'react-icons/io5'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

const titles = [
  {
    main: "Slavic & Uzbek",
    sub: "Tradition",
    description: "Experience authentic Slavic and Uzbek cuisine, crafted with passion in Dubai."
  },
  {
    main: "Mediterranean",
    sub: "Excellence",
    description: "Where Mediterranean flavors meet exceptional ingredients and elegant presentation."
  },
  {
    main: "Japanese Cuisine",
    sub: "Mastery",
    description: "Contemporary Japanese dishes creating unforgettable dining experiences."
  }
]

const decorativeElements = [
  { icon: '✦', size: 'text-xl', position: '-top-10 left-20', delay: 0 },
  { icon: '●', size: 'text-sm', position: 'top-20 -left-10', delay: 0.2 },
  { icon: '◆', size: 'text-lg', position: '-bottom-10 left-40', delay: 0.4 },
  { icon: '○', size: 'text-base', position: 'top-40 right-10', delay: 0.6 },
]

// Food particles configuration
const foodParticles = [
  { src: '/images/food/particles/borsh.png', alt: 'Borsh' },
  { src: '/images/food/particles/cheburek.png', alt: 'Cheburek' },
  { src: '/images/food/particles/crepe.png', alt: 'Crepe' },
  // Add more food images
]

const particlePositions = [
  { x: '10%', y: '20%', delay: 0, scale: 0.6 },
  { x: '85%', y: '15%', delay: 0.5, scale: 0.4 },
  { x: '70%', y: '70%', delay: 1, scale: 0.5 },
  { x: '15%', y: '80%', delay: 1.5, scale: 0.3 },
  // Add more positions
]

// Food Icons configuration with react-icons
const foodIcons = [
  { 
    Icon: GiCookingPot,
    position: { x: '15%', y: '20%' },
    size: 32,
    delay: 0,
    rotate: 15
  },
  { 
    Icon: GiBowlOfRice,
    position: { x: '85%', y: '15%' },
    size: 28,
    delay: 0.5,
    rotate: -15
  },
  { 
    Icon: GiKnifeFork,
    position: { x: '75%', y: '75%' },
    size: 30,
    delay: 1,
    rotate: 20
  },
  { 
    Icon: GiCoffeeCup,
    position: { x: '10%', y: '70%' },
    size: 26,
    delay: 1.5,
    rotate: -10
  },
  { 
    Icon: GiCook,
    position: { x: '90%', y: '45%' },
    size: 34,
    delay: 2,
    rotate: 25
  },
  { 
    Icon: IoRestaurant,
    position: { x: '5%', y: '45%' },
    size: 30,
    delay: 2.5,
    rotate: -20
  }
]

export default function Hero() {
  const controls = useAnimation()
  const [currentIndex, setCurrentIndex] = useState(0)
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()
  
  const locations = [
    { name: 'Arjan', delay: 0 },
    { name: 'Business bay', delay: 0.2 },
    { name: 'Silicon Oasis', delay: 0.4 }
  ]

  useEffect(() => {
    controls.start({
      opacity: 1,
      transition: { duration: 2, repeat: Infinity, repeatType: "reverse" }
    })

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % titles.length)
    }, 5000)
    return () => clearInterval(timer)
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
                'radial-gradient(circle at 0% 0%, rgb(59, 130, 246) 0%, transparent 50%)',  // blue-500
                'radial-gradient(circle at 0% 0%, rgb(37, 99, 235) 0%, transparent 50%)',   // blue-600
                'radial-gradient(circle at 0% 0%, rgb(29, 78, 216) 0%, transparent 50%)',   // blue-700
                'radial-gradient(circle at 0% 0%, rgb(37, 99, 235) 0%, transparent 50%)',   // blue-600
                'radial-gradient(circle at 0% 0%, rgb(59, 130, 246) 0%, transparent 50%)',  // blue-500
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
                'radial-gradient(circle at 100% 100%, rgb(96, 165, 250) 0%, transparent 50%)',  // blue-400
                'radial-gradient(circle at 100% 100%, rgb(59, 130, 246) 0%, transparent 50%)',  // blue-500
                'radial-gradient(circle at 100% 100%, rgb(37, 99, 235) 0%, transparent 50%)',   // blue-600
                'radial-gradient(circle at 100% 100%, rgb(59, 130, 246) 0%, transparent 50%)',  // blue-500
                'radial-gradient(circle at 100% 100%, rgb(96, 165, 250) 0%, transparent 50%)',  // blue-400
              ]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "linear",
              delay: 4 // Offset to create alternating effect
            }}
          />
        </div>
      </div>

      {/* Floating Food Icons */}
      {foodIcons.map(({ Icon, position, size, delay, rotate }, index) => (
        <motion.div
          key={index}
          className="absolute text-primary/30 hidden md:block z-[1]"
          style={{
            left: position.x,
            top: position.y,
          }}
          initial={{ opacity: 0, y: 20, rotate: rotate }}
          animate={{ 
            opacity: [0.3, 0.5, 0.3],
            y: [0, -15, 0],
            rotate: [rotate - 5, rotate + 5, rotate - 5]
          }}
          transition={{
            duration: 4,
            delay: delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <Icon size={size} />
        </motion.div>
      ))}

      <div className="container-custom relative z-[2]">
        <div className="flex flex-col md:grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Mobile-first layout with reordered sections */}
          
          {/* Image Section - First on mobile */}
          <div className="relative order-1 md:order-2 w-full">
            <motion.div 
              className="relative aspect-square max-w-[240px] sm:max-w-[280px] md:max-w-none mx-auto md:mx-0"
              whileHover={{ 
                scale: 1.02,
                rotateX: 5,
                rotateY: 5
              }}
              animate={{
                rotateX: [0, 2, 0],
                rotateY: [0, 2, 0],
              }}
              style={{ perspective: 1000 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 30,
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white/90 rounded-full blur-2xl scale-95 -z-10" />
              <Image
                src="/images/chef-irina.png"
                alt="Chef Irina"
                fill
                priority={currentIndex === 0}
                loading={currentIndex === 0 ? "eager" : "lazy"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-contain scale-110 hover:scale-105 transition-transform duration-500"
                quality={75}
              />
            </motion.div>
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
                        Experience Authentic
                      </motion.span>
                    </div>
                    <div className="overflow-hidden">
                      <motion.span 
                        className="block"
                        initial={{ y: 80 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                      >
                        Cuisine in Dubai
                      </motion.span>
                    </div>
                  </motion.h1>

                  <motion.p 
                    className="text-sm sm:text-base md:text-xl text-gray-600 mb-4 sm:mb-6 md:mb-8 leading-relaxed max-w-xl mx-auto md:mx-0"
                  >
                    {["View", "our", "menu", "featuring", "premium", "beef", "dishes", "and", "discover", "authentic", "Slavic,", "Mediterranean,", "Japanese", "&", "Uzbek", "flavors"].map((word, i) => (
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

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 z-[1]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <span className="text-sm text-primary/60">Scroll to explore</span>
        <motion.div
          className="w-1 h-8 rounded-full bg-primary/20 overflow-hidden"
          animate={{
            y: [0, 10, 0],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-full h-1/2 bg-primary rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>

      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </section>
  )
} 