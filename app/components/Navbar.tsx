'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'About us', href: '#about' },
  { name: 'Catering', href: '#catering' },
  { name: 'Careers', href: '#careers' },
  { name: 'Contact us', href: '#contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <nav className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/images/logo-ci.png"
              alt="Chef Irina Logo"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          </Link>

          {/* Phone Number - Centered */}
          <a 
            href="tel:+971585519990"
            className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full hover:bg-primary/10 transition-colors"
          >
            <Image src="/images/phone.svg" alt="Phone" width={20} height={20} />
            <span className="font-medium text-primary">+971 58 551 9990</span>
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-primary hover:text-primary/80 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2">
            <span className="sr-only">Open menu</span>
            {/* Add your menu icon here */}
          </button>
        </nav>
      </div>
    </header>
  )
} 