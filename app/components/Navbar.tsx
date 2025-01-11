'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { AnimatePresence } from 'framer-motion'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from './RedirectModal'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Menu', href: 'https://arjan.chef-irina.com/' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' }
]

const languages = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [currentLang, setCurrentLang] = useState('en')
  const [isLangOpen, setIsLangOpen] = useState(false)
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header className="fixed w-full top-0 z-50 bg-white shadow-md">
        <div className="container-custom">
          <nav className="flex items-center justify-between py-4">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/images/logo-ci.png"
                alt="Chef Irina Logo"
                width={200}
                height={66}
                className="h-16 w-auto"
              />
            </Link>

            {/* Phone Number - New positioning */}
            <a 
              href="tel:+971585519990"
              className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-primary/5 rounded-full hover:bg-primary/10 transition-colors"
            >
              <Image 
                src="/images/phone.svg" 
                alt="Phone" 
                width={20} 
                height={20} 
                className="w-5 h-5"
              />
              <span className="font-medium text-primary whitespace-nowrap">+971 58 551 9990</span>
            </a>

            {/* Navigation Links and Language Selector */}
            <div className="hidden md:flex items-center gap-8">
              {/* Navigation Links - Updated styling */}
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={item.name === 'Menu' ? handleMenuClick : undefined}
                  className="text-[18px] font-medium text-primary hover:text-primary relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}

              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-2 text-[18px] font-medium text-primary hover:text-primary/80 transition-colors px-3 py-1 rounded-full hover:bg-primary/5"
                >
                  {currentLang.toUpperCase()}
                  <motion.svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    animate={{ rotate: isLangOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <path
                      d="M2.5 4.5L6 8L9.5 4.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </motion.svg>
                </button>

                {/* Language Dropdown */}
                <AnimatePresence>
                  {isLangOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 bg-white rounded-lg shadow-lg py-2 min-w-[120px]"
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => {
                            setCurrentLang(lang.code)
                            setIsLangOpen(false)
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-primary/5 transition-colors ${
                            currentLang === lang.code ? 'text-primary font-medium' : 'text-gray-600'
                          }`}
                        >
                          {lang.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2">
              <span className="sr-only">Open menu</span>
              {/* Add your menu icon here */}
            </button>
          </nav>
        </div>
      </header>
      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </>
  )
} 