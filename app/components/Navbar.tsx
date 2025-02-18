'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from './RedirectModal'
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri'
import { FaPhone } from 'react-icons/fa'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()
  const pathname = usePathname()

  const menuItems = [
    { href: '/', text: 'Home' },
    { href: '/about', text: 'About' },
    { href: '/services', text: 'Services' },
    { href: 'https://arjan.chef-irina.com/', text: 'Menu', onClick: handleMenuClick },
    { href: '/career', text: 'Career' },
    { href: '/contact', text: 'Contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-lg z-50 shadow-sm">
      <div className="container-custom h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo and Title Section */}
          <div className="flex items-center gap-4">
            <Link href="/" className="relative">
              <Image
                src="/images/logo-ci.png"
                alt="Chef Irina"
                width={140}
                height={48}
                className="w-auto h-12"
              />
            </Link>
            <div className="hidden sm:flex flex-col">
              <h1 className="text-xl font-semibold text-gray-800">Chef Irina</h1>
              <p className="text-sm text-gray-600">FEED EVERYONE - EST 2023</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="text-primary font-medium flex items-center gap-2 mr-6 group">
              <div className="flex items-center gap-2 hover:scale-105 transition-transform">
                <FaPhone className="text-lg group-hover:rotate-12 transition-transform" />
                <a href="tel:+971585519590" className="hover:text-primary/80 transition-colors relative">
                  +971 58 551 9590
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              </div>
            </div>
            {menuItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.text}
                  href={item.href}
                  onClick={item.onClick}
                  className={`relative group py-2 transition-colors ${
                    isActive 
                      ? 'text-primary font-bold' 
                      : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {item.text}
                  <span 
                    className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                      isActive 
                        ? 'w-full' 
                        : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              )
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-gray-600 hover:text-primary transition-colors md:hidden"
          >
            {isOpen ? (
              <RiCloseLine size={28} />
            ) : (
              <RiMenu3Line size={28} />
            )}
          </button>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/50 z-40 md:hidden"
                onClick={() => setIsOpen(false)}
              />
            )}
          </AnimatePresence>

          {/* Mobile Menu Panel */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed top-20 right-0 bottom-0 w-64 bg-white shadow-xl z-50 md:hidden"
                style={{ backgroundColor: 'white' }}
              >
                <div className="flex flex-col py-6 bg-white h-full">
                  {menuItems.map((item) => (
                    <Link
                      key={item.text}
                      href={item.href}
                      onClick={(e) => {
                        setIsOpen(false)
                        item.onClick?.(e)
                      }}
                      className="px-6 py-3 text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors bg-white"
                    >
                      {item.text}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </nav>
  )
} 