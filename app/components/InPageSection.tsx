'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useEffect, useState } from 'react'

const backgroundImages = [
  "/images/food/05_Fried_Pelmeni.jpeg",
  "/images/food/01_Borsh.JPG",
  "/images/food/04_ChickenKiev.JPG"
]

interface InPageSectionProps {
  title: string
  description: string[]
  image?: string
  imagePosition?: 'left' | 'right'
  className?: string
  button?: {
    text: string
    href: string
  }
  fullWidth?: boolean
  hasBackgroundCarousel?: boolean
}

export default function InPageSection({
  title,
  description,
  image,
  imagePosition = 'right',
  className = '',
  button,
  fullWidth = false,
  hasBackgroundCarousel = false
}: InPageSectionProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    if (hasBackgroundCarousel) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length)
      }, 5000) // Change image every 5 seconds

      return () => clearInterval(interval)
    }
  }, [hasBackgroundCarousel])

  if (hasBackgroundCarousel) {
    return (
      <section className="relative min-h-screen overflow-hidden">
        {/* Background Images Carousel */}
        {backgroundImages.map((bgImage, index) => (
          <motion.div
            key={bgImage}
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
              src={bgImage}
              alt="Background"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Content */}
        <div className="relative z-10 container-custom min-h-screen flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-8 p-8"
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              {title}
            </h2>
            {description.map((paragraph, index) => (
              <p key={index} className="text-xl text-gray-200 leading-relaxed">
                {paragraph}
              </p>
            ))}
            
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
                  <span>→</span>
                </a>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className={`py-20 ${className}`}>
      <div className="container-custom">
        {fullWidth ? (
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1E1E4B] leading-tight">
                {title}
              </h2>
              {description.map((paragraph, index) => (
                <p key={index} className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
                  {paragraph}
                </p>
              ))}
              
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
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#1E1E4B] text-white rounded-full
                      hover:bg-[#1E1E4B]/90 transition-colors duration-300 text-lg"
                  >
                    {button.text}
                    <span>→</span>
                  </a>
                </motion.div>
              )}
            </motion.div>
          </div>
        ) : (
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
            imagePosition === 'left' ? 'md:flex-row-reverse' : ''
          }`}>
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: imagePosition === 'right' ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1E1E4B] leading-tight">
                {title}
              </h2>
              {description.map((paragraph, index) => (
                <p key={index} className="text-lg text-gray-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              
              {button && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="mt-8"
                >
                  <a
                    href={button.href}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#1E1E4B] text-white rounded-full
                      hover:bg-[#1E1E4B]/90 transition-colors duration-300 text-lg"
                  >
                    {button.text}
                    <span>→</span>
                  </a>
                </motion.div>
              )}
            </motion.div>

            {/* Image */}
            {image && (
              <motion.div
                initial={{ opacity: 0, x: imagePosition === 'right' ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative h-[350px] rounded-xl overflow-hidden"
              >
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  )
} 