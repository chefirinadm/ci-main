'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const images = [
  '/images/food/01_Borsh.JPG',
  '/images/food/01_Cheburek.JPG',
  '/images/food/02_Crapes_With_Beef_Tounge&creamy_Mushroom_3pcs.JPG',
]

export default function BackgroundSlider() {
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0">
      {images.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentImage ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={image}
            alt="Background"
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
      ))}
    </div>
  )
} 