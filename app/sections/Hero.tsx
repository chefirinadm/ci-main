'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useAnimation, AnimatePresence } from 'framer-motion'
import { GiCookingPot, GiBowlOfRice, GiCook, GiKnifeFork, GiCoffeeCup } from 'react-icons/gi'
import { IoRestaurant } from 'react-icons/io5'

const titles = [
  {
    main: "Taste of Russian",
    sub: "Tradition",
    description: "Experience authentic Russian and European cuisine, crafted with passion in Dubai."
  },
  {
    main: "Art of Culinary",
    sub: "Fine Dining",
    description: "Where culinary expertise meets exceptional ingredients and elegant presentation."
  },
  {
    main: "Modern European",
    sub: "Heritage",
    description: "Contemporary twists on time-honored recipes, creating unforgettable flavors."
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
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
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

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / 50,
        y: (e.clientY - window.innerHeight / 2) / 50,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,_#4338ca_0%,_transparent_50%)]" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,_#3b82f6_0%,_transparent_50%)]" />
        </div>
      </div>

      {/* Floating Food Icons */}
      {foodIcons.map(({ Icon, position, size, delay, rotate }, index) => (
        <motion.div
          key={index}
          className="absolute text-primary/30"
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

      <div className="container-custom relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            {/* Keep your existing location badge code */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 mb-8 shadow-sm hover:shadow-md transition-all relative group"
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

            {/* Enhanced Title Animation */}
            <div className="mb-4 relative h-[280px] md:h-[340px]">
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
                    className="text-5xl md:text-6xl xl:text-7xl font-bold leading-tight text-primary mb-6"
                  >
                    <div className="overflow-hidden">
                      <motion.span 
                        className="block"
                        initial={{ y: 80 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                      >
                        {titles[currentIndex].main}
                      </motion.span>
                    </div>

                    <div className="overflow-hidden">
                      <motion.span 
                        className="block"
                        initial={{ y: 80 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3 }}
                      >
                        {titles[currentIndex].sub}
                      </motion.span>
                    </div>
                  </motion.h1>

                  <motion.p 
                    className="text-xl text-gray-600 mb-8 leading-relaxed max-w-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                  >
                    {titles[currentIndex].description}
                  </motion.p>

                  <div className="flex items-center gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6, duration: 0.8 }}
                    >
                      <Link href="#menu">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="group relative inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full transition-all"
                        >
                          <span className="relative">View menu</span>
                          <motion.svg 
                            width="20" 
                            height="20" 
                            viewBox="0 0 20 20" 
                            fill="none"
                            className="relative"
                            animate={{ x: [0, 5, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <path 
                              d="M4.16666 10H15.8333" 
                              stroke="currentColor" 
                              strokeWidth="1.5" 
                              strokeLinecap="round" 
                              strokeLinejoin="round"
                            />
                            <path 
                              d="M10.8333 5L15.8333 10L10.8333 15" 
                              stroke="currentColor" 
                              strokeWidth="1.5" 
                              strokeLinecap="round" 
                              strokeLinejoin="round"
                            />
                          </motion.svg>
                        </motion.button>
                      </Link>
                    </motion.div>

                    <div className="flex gap-2">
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
                  </div>
                </motion.div>
              </AnimatePresence>

              <motion.div
                className="absolute -inset-1 bg-primary/5 rounded-lg blur"
                animate={{
                  opacity: [0, 0.1, 0],
                  scale: [0.9, 1, 0.9],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>
          </div>

          {/* Keep your existing right image section */}
          <div className="hidden md:block relative">
            <motion.div 
              className="relative w-full aspect-square animate-float-slow"
              animate={{
                x: mousePosition.x,
                y: mousePosition.y,
              }}
              transition={{ type: "spring", stiffness: 50, damping: 30 }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white/90 rounded-full blur-2xl scale-95 -z-10" />
              <Image
                src="/images/chef-irina.png"
                alt="Chef Irina"
                fill
                className="object-contain scale-110 hover:scale-105 transition-transform duration-500"
                priority
              />
            </motion.div>
          </div>
        </div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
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
    </section>
  )
} 