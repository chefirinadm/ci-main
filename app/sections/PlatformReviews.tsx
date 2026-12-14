'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { FaStar, FaStarHalf } from 'react-icons/fa'
import { TbX } from 'react-icons/tb'
import { useState, useEffect } from 'react'
import RestaurantGuruBadge from '../components/RestaurantGuruBadge'

const screenshotReviews = [
  {
    src: '/images/reviews/review1.jpeg',
    alt: 'Customer review screenshot 1',
  },
  {
    src: '/images/reviews/review2.jpeg',
    alt: 'Customer review screenshot 2',
  },
  {
    src: '/images/reviews/review3.jpeg',
    alt: 'Customer review screenshot 3',
  },
] as const

const platforms = [
  {
    name: "Google Reviews",
    logo: "/images/google-reviews.png",
    rating: 4.3,
    reviews: 80,
    stars: 4.3,
    color: "66, 133, 244",
    gradient: "from-[#4285F4] to-[#34A853]",
    url: "https://maps.app.goo.gl/hzLXBfjVk73F9nMb6"
  },
  {
    name: "Deliveroo",
    logo: "/images/deliveroo-cl.png",
    rating: 4.8,
    reviews: 1989,
    stars: 4.8,
    color: "0, 204, 188",
    gradient: "from-[#00CCB9] to-[#00E6D2]",
    url: "https://deliveroo.ae/menu/Dubai/south-barsha-arjan/chef-irina"
  },
  {
    name: "Noon Food",
    logo: "/images/noon-food-cl.png",
    rating: 4.4,
    reviews: 1003,
    stars: 4.4,
    color: "255, 35, 103",
    gradient: "from-[#FF2367] to-[#FF4081]",
    url: "https://food.noon.com/outlet/CHFRNRZRN9-Chef%20Irina/"
  },
  {
    name: "Talabat",
    logo: "/images/talabat-cl.png",
    rating: 4.5,
    reviews: 2034,
    stars: 4.5,
    color: "255, 89, 0",
    gradient: "from-[#FF5900] to-[#FF7A00]",
    url: "https://www.talabat.com/uae/restaurant/709289/SPRINGS?&aid=1348"
  },
  {
    name: "Careem",
    logo: "/images/careem-cl.png",
    rating: 4.8,
    reviews: 1790,
    stars: 4.8,
    color: "0, 86, 69",
    gradient: "from-[#005645] to-[#007d66]",
    url: "https://www.careem.com/restaurants/chef-irina"
  }
]

// Enhanced star animation variants
const starAnimationVariants = {
  initial: { scale: 0, rotate: -180 },
  animate: (index: number) => ({
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
      delay: 0.1 * index
    }
  }),
  hover: {
    scale: 1.2,
    rotate: [0, 15, -15, 0],
    transition: {
      rotate: {
        repeat: Infinity,
        duration: 1.5,
        ease: "linear"
      }
    }
  }
}

const RatingStars = ({ rating, isHovered }: { rating: number, isHovered: boolean }) => {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, index) => {
        if (index < fullStars) {
          return (
            <motion.div
              key={index}
              variants={starAnimationVariants}
              initial="initial"
              animate={isHovered ? "hover" : "animate"}
              custom={index}
            >
              <FaStar className="text-orange-400 w-5 h-5" />
            </motion.div>
          )
        } else if (index === fullStars && hasHalfStar) {
          return (
            <motion.div
              key={index}
              variants={starAnimationVariants}
              initial="initial"
              animate={isHovered ? "hover" : "animate"}
              custom={index}
            >
              <FaStarHalf className="text-orange-400 w-5 h-5" />
            </motion.div>
          )
        }
        return (
          <motion.div
            key={index}
            variants={starAnimationVariants}
            initial="initial"
            animate={isHovered ? "hover" : "animate"}
            custom={index}
          >
            <FaStar className="text-gray-200 w-5 h-5" />
          </motion.div>
        )
      })}
    </div>
  )
}

const PlatformCard = ({ platform, index }: { platform: any, index: number }) => {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.a
      href={platform.url || '#'}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="w-full block"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="bg-white rounded-xl p-6 transition-all duration-300
        hover:shadow-[0_0_0_2px_rgba(var(--color),0.3)] relative"
        style={{ '--color': platform.color } as any}
      >
        {/* Top Section with Logo and Rating */}
        <div className="flex items-center justify-between mb-6">
          {/* Logo */}
          <div className="h-7 w-[90px] relative">
            <Image
              src={platform.logo}
              alt={platform.name}
              fill
              className="object-contain object-left"
              priority={index < 3}
            />
          </div>
          
          {/* Rating Number */}
          <motion.span 
            className="text-3xl font-bold"
            style={{ color: `rgb(${platform.color})` }}
            animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
          >
            {platform.rating}
          </motion.span>
        </div>

        {/* Stars */}
        <motion.div className="mb-4">
          <RatingStars rating={platform.stars} isHovered={isHovered} />
        </motion.div>

        {/* Reviews Count */}
        <div className="flex items-center gap-2">
          <motion.span 
            className="text-sm font-medium"
            style={{ color: `rgb(${platform.color})` }}
            animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
          >
            {platform.reviews.toLocaleString()}
          </motion.span>
          <span className="text-sm text-gray-500">verified reviews</span>
        </div>

        {/* Corner Accent */}
        <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-xl">
          <motion.div 
            className="absolute top-0 right-0 w-[120%] h-[120%] opacity-[0.03]"
            style={{ 
              background: `rgb(${platform.color})`,
              clipPath: 'polygon(100% 0, 0 0, 100% 100%)'
            }}
            animate={isHovered ? { opacity: 0.06 } : { opacity: 0.03 }}
          />
        </div>
      </div>
    </motion.a>
  )
}

function ScreenshotReviewCards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  useEffect(() => {
    if (openIndex === null) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [openIndex])

  const openItem = openIndex !== null ? screenshotReviews[openIndex] : null

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-16 mb-10"
      >
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
          What customers are saying
        </h3>
        <p className="text-sm sm:text-base text-gray-600 text-center max-w-2xl mx-auto">
          What they said about us.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {screenshotReviews.map((item, index) => (
          <motion.button
            key={item.src}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            onClick={() => setOpenIndex(index)}
            className="group relative block w-full overflow-hidden rounded-xl shadow-md ring-1 ring-black/5 hover:shadow-lg hover:ring-primary/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-all"
          >
            <div className="relative aspect-[4/3] w-full bg-gray-100">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                sizes="(max-width: 640px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-3 left-3 right-3 text-white text-sm font-medium drop-shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                View full image
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {openItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Full review image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpenIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="relative max-w-[min(100%,56rem)] max-h-[min(90vh,100%)] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                className="absolute -top-2 -right-2 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-800 shadow-lg hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label="Close"
              >
                <TbX className="h-5 w-5" />
              </button>
              <div className="relative w-full rounded-lg overflow-hidden bg-black/20 shadow-2xl">
                <Image
                  src={openItem.src}
                  alt={openItem.alt}
                  width={1200}
                  height={1600}
                  className="w-full h-auto max-h-[85vh] object-contain"
                  sizes="(max-width: 896px) 100vw, 896px"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default function PlatformReviews() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-custom">
        {/* Title Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
            Customer Reviews & Ratings
          </h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm sm:text-base text-gray-600 text-center max-w-2xl mx-auto mb-12"
          >
            Read what our valued customers have shared about their dining experience
          </motion.p>
        </motion.div>

        {/* First Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {platforms.slice(0, 3).map((platform, index) => (
            <PlatformCard key={index} platform={platform} index={index} />
          ))}
        </div>
        
        {/* Second Row - Centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[800px] mx-auto mt-6">
          {platforms.slice(3).map((platform, index) => (
            <PlatformCard key={index + 3} platform={platform} index={index + 3} />
          ))}
        </div>

        <RestaurantGuruBadge />

        <ScreenshotReviewCards />
      </div>
    </section>
  )
} 