'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface PageBannerProps {
  title: string
  image: string
  subtitle?: string
  hideOverlay?: boolean
  hideText?: boolean
  imagePosition?: string
  imageScale?: number
  disableMotion?: boolean
}

export default function PageBanner({ 
  title, 
  image, 
  subtitle,
  hideOverlay = false,
  hideText = false,
  imagePosition = '50% 50%',
  imageScale = 1,
  disableMotion = false
}: PageBannerProps) {
  return (
    <section className="relative h-[30vh] md:h-[40vh] overflow-hidden mt-[80px]">
      {/* Background Image with Parallax Effect */}
      {disableMotion ? (
        <div className="absolute inset-0">
          <Image
            src={image}
            alt={title}
            fill
            className={`object-cover object-center ${imageScale !== 1 ? `scale-${imageScale * 100}` : ''}`}
            style={{ objectPosition: imagePosition }}
            priority
          />
        </div>
      ) : (
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
        <Image
          src={image}
          alt={title}
          fill
          className={`object-cover object-center ${imageScale !== 1 ? `scale-${imageScale * 100}` : ''}`}
          style={{ objectPosition: imagePosition }}
          priority
        />
        </motion.div>
      )}

      {/* Gradient Overlay - Only show if hideOverlay is false */}
      {!hideOverlay && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      )}

      {/* Left Side Accent */}
      {disableMotion ? (
        <div className="absolute left-0 top-0 w-1 md:w-2 bg-[#FF4242] h-full" />
      ) : (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: '100%' }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute left-0 top-0 w-1 md:w-2 bg-[#FF4242]"
        />
      )}

      {/* Content - Only show if hideText is false */}
      {!hideText && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container-custom text-center">
            {disableMotion ? (
              <div className="space-y-4">
                <h1 className="text-4xl md:text-6xl font-bold text-white">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
                    {subtitle}
                  </p>
                )}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-4"
              >
                <h1 className="text-4xl md:text-6xl font-bold text-white">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
                    {subtitle}
                  </p>
                )}
              </motion.div>
            )}
          </div>
        </div>
      )}
    </section>
  )
} 