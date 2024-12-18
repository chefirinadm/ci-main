'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'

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

export default function CarouselSection({ title, description, button }: CarouselSectionProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-[450px] overflow-hidden">
      {/* Background Images Carousel */}
      {carouselImages.map((image, index) => (
        <motion.div
          key={image}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: currentImageIndex === index ? 1 : 0,
            scale: currentImageIndex === index ? 1.1 : 1
          }}
          transition={{ 
            opacity: { duration: 1 },
            scale: { duration: 8 }
          }}
        >
          <Image
            src={image}
            alt="Carousel Image"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 container-custom h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center space-y-8"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            {title}
          </h2>
          <p className="text-xl md:text-2xl text-gray-200 font-light">
            {description}
          </p>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            From traditional recipes to modern interpretations, each dish tells a story of Russian culinary excellence
          </p>
          
          {button && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-12"
            >
              <a
                href={button.href}
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1E1E4B] rounded-full
                  hover:bg-white/90 transition-colors duration-300 text-lg font-medium"
              >
                {button.text}
                <span className="text-xl">→</span>
              </a>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
} 