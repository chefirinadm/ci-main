'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from './RedirectModal'
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri'
import { FaPhone, FaMapMarkerAlt, FaEnvelope, FaHome, FaInfoCircle, FaUtensils, FaBook, FaUserTie, FaPhoneAlt, FaFacebookF, FaInstagram, FaTiktok, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'

interface MenuItem {
  href: string;
  text: string;
  icon: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  target?: string;
  rel?: string;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { showRedirectModal, setShowRedirectModal } = useMenuRedirect()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const menuItems: MenuItem[] = [
    { href: '/', text: 'Home', icon: <FaHome className="text-primary text-xl" /> },
    { href: '/about', text: 'About', icon: <FaInfoCircle className="text-primary text-xl" /> },
    { href: '/services', text: 'Services', icon: <FaUtensils className="text-primary text-xl" /> },
    { href: 'https://order.chefirina.kitchen/', text: 'Menu', icon: <FaBook className="text-primary text-xl" />, target: '_blank', rel: 'noopener noreferrer' },
    { href: '/career', text: 'Career', icon: <FaUserTie className="text-primary text-xl" /> },
    { href: '/contact', text: 'Contact', icon: <FaPhoneAlt className="text-primary text-xl" /> },
  ]

  const contactInfo = [
    { icon: <FaPhone className="text-primary" />, text: '+971 50 116 3782', href: 'tel:+971501163782' },
    { icon: <FaWhatsapp className="text-primary" />, text: '+971 50 116 3782', href: 'https://wa.me/971501163782' },
    { icon: <IoLocationSharp className="text-primary" />, text: 'Business Bay, Dubai', href: 'https://maps.app.goo.gl/JjnvLTygQhc7qS7t6' },
    { icon: <FaEnvelope className="text-primary" />, text: 'info@chefirinauae.com', href: 'mailto:info@chefirinauae.com' },
  ]

  const socialLinks = [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/chefirinarestaurantae',
      icon: <FaFacebookF className="text-xl" />,
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/chefirinarestaurant',
      icon: <FaInstagram className="text-xl" />,
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@chefirina',
      icon: <FaTiktok className="text-xl" />,
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/chef-irina-restaurant',
      icon: <FaLinkedin className="text-xl" />,
    },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 h-20 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 shadow-md backdrop-blur-lg' : 'bg-white/80 shadow-sm backdrop-blur-md'
    }`}>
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
            <div className="text-primary font-medium flex items-center gap-4 mr-6">
              <div className="flex items-center gap-2 hover:scale-105 transition-transform group">
                <FaPhone className="text-lg group-hover:rotate-12 transition-transform" />
                <a href="tel:+971501163782" className="hover:text-primary/80 transition-colors relative">
                  Call Us
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                </a>
              </div>
              <div className="flex items-center gap-2 hover:scale-105 transition-transform group">
                <FaWhatsapp className="text-lg group-hover:rotate-12 transition-transform" />
                <a
                  href="https://wa.me/971501163782"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary/80 transition-colors relative"
                >
                  WhatsApp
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
                  target={item.target}
                  rel={item.rel}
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
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <RiCloseLine size={28} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <RiMenu3Line size={28} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 bg-black/60 z-[999] md:hidden backdrop-blur-sm"
                style={{ height: '100dvh' }}
                onClick={() => setIsOpen(false)}
              />
            )}
          </AnimatePresence>

          {/* Mobile Menu Panel */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ x: '100%', opacity: 0.5 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0.5 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="fixed top-0 right-0 h-[100dvh] w-[85%] max-w-[320px] bg-white shadow-2xl z-[1000] md:hidden rounded-l-2xl overflow-hidden"
                style={{ height: '100dvh' }}
              >
                {/* Header with logo */}
                <div className="p-4 bg-gray-50 border-b flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Image
                      src="/images/logo-ci.png"
                      alt="Chef Irina"
                      width={80}
                      height={30}
                      className="w-auto h-10"
                    />
                    <div className="flex flex-col">
                      <h2 className="font-bold text-gray-800">Chef Irina</h2>
                      <p className="text-xs text-gray-500">EST 2023</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-gray-600 hover:text-primary transition-colors"
                    aria-label="Close menu"
                  >
                    <RiCloseLine size={24} />
                  </button>
                </div>
                
                {/* Menu items */}
                <div className="overflow-auto h-[calc(100%-64px)] p-2">
                  <div className="divide-y">
                    {menuItems.map((item, index) => {
                      const isActive = pathname === item.href
                      return (
                        <motion.div
                          key={item.text}
                          initial={{ x: 50, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <Link
                            href={item.href}
                            onClick={(e) => {
                              setIsOpen(false)
                              item.onClick?.(e)
                            }}
                            target={item.target}
                            rel={item.rel}
                            className={`flex items-center gap-3 p-4 rounded-lg my-1 transition-colors ${
                              isActive 
                                ? 'text-primary font-bold bg-primary/5' 
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                          >
                            {item.icon}
                            <span>{item.text}</span>
                            {isActive && (
                              <motion.div
                                layoutId="activeIndicator"
                                className="w-1.5 h-1.5 rounded-full bg-primary ml-auto"
                              />
                            )}
                          </Link>
                        </motion.div>
                      )
                    })}
                  </div>
                  
                  {/* Contact info section */}
                  <div className="mt-6 bg-gray-50 rounded-xl p-4">
                    <h3 className="text-sm uppercase font-semibold text-gray-500 mb-3">Contact Us</h3>
                    <div className="space-y-3">
                      {contactInfo.map((info, index) => (
                        <motion.a
                          key={index}
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 + (index * 0.1) }}
                          className="flex items-center gap-3 text-sm text-gray-600 hover:text-primary"
                        >
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            {info.icon}
                          </div>
                          <span>{info.text}</span>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                  
                  {/* Social media links */}
                  <div className="mt-6 p-4 flex justify-center gap-4">
                    {socialLinks.map((social, index) => (
                      <motion.a 
                        key={social.name}
                        href={social.href} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center hover:bg-primary/20 transition-colors"
                      >
                        {social.icon}
                      </motion.a>
                    ))}
                  </div>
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