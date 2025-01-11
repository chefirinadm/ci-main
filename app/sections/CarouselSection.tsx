'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min
}

const carouselImages = [
  "/images/food/05_Fried_Pelmeni.jpeg",
  "/images/food/01_Borsh.JPG",
  "/images/food/04_ChickenKiev.JPG"
]

interface CarouselSectionProps {
  title: string
  description: string
  button?: {
    text: string
    href: string
  }
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0
  })
}

export default function CarouselSection({ title, description, button }: CarouselSectionProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [[page, direction], setPage] = useState([0, 0])
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  const imageIndex = wrap(0, carouselImages.length, page)

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection])
  }

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1)
    }, 5000)
    return () => clearInterval(timer)
  }, [page])

  return (
    <>
      <section className="relative h-[400px] overflow-hidden bg-[#1E1E4B]">
        <div className="absolute inset-0 w-full h-full">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="absolute inset-0"
            >
              <Image
                src={carouselImages[imageIndex]}
                alt="Carousel Image"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1E1E4B]/80 to-transparent" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Content */}
        <div className="relative z-10 container-custom h-full flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl space-y-6"
          >
            <motion.h2
              className="text-5xl md:text-6xl font-bold text-white leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {title}
            </motion.h2>
            <motion.p
              className="text-xl text-gray-200 font-light"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {description}
            </motion.p>
            
            {button && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <a
                  href={button.href}
                  onClick={handleMenuClick}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1E1E4B] rounded-full
                    hover:bg-white/90 transition-all duration-300 text-lg font-medium group"
                >
                  <span>{button.text}</span>
                  <span className="transform transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </>
  )
} 