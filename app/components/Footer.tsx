'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp, FaPhone, FaEnvelope } from 'react-icons/fa'
import { IoLocationSharp } from 'react-icons/io5'

const quickLinks = [
  { name: 'Home', href: '/' },
  { name: 'About us', href: '/about' },
  { name: 'Catering', href: '/catering' },
  { name: 'Career', href: '/career' },
  { name: 'Contact us', href: '/contact' },
  { name: 'Terms & Conditions', href: '/terms' },
  { name: 'Privacy Policy', href: '/privacy' }
]

const socialLinks = [
  { 
    name: 'Facebook', 
    icon: FaFacebookF, 
    href: 'https://facebook.com/yourpage',
    color: '#1877F2'
  },
  { 
    name: 'Instagram', 
    icon: FaInstagram, 
    href: 'https://instagram.com/yourpage',
    color: '#E4405F'
  },
  { 
    name: 'TikTok', 
    icon: FaTiktok, 
    href: 'https://tiktok.com/@yourpage',
    color: '#000000'
  }
]

const linkVariants = {
  initial: { opacity: 0, y: 20 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 * index,
      duration: 0.5,
      ease: 'easeOut'
    }
  }),
  hover: {
    x: 10,
    transition: {
      duration: 0.3,
      ease: 'easeInOut'
    }
  }
}

export default function Footer() {
  return (
    <footer className="bg-[#1E1E4B] text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-40 h-16 relative flex items-center"
            >
              <Image
                src="/images/logo-ci-white.png"
                alt="Logo"
                fill
                className="object-contain object-left"
                priority
              />
            </motion.div>
            <div className="border-l-4 border-[#FF4242] pl-4">
              <p className="text-gray-300">
                Experience authentic Russian cuisine in the heart of Dubai. 
                Join us for an unforgettable dining experience.
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Important Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <motion.li 
                  key={link.name}
                  custom={index}
                  variants={linkVariants}
                  initial="initial"
                  whileInView="animate"
                  whileHover="hover"
                  viewport={{ once: true }}
                >
                  <Link href={link.href} className="hover:text-gray-300 transition-colors">
                    - {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Our Services</h3>
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                <FaEnvelope className="text-xl" />
                <a href="mailto:info@chefrinauae.com" className="hover:text-gray-300">
                  info@chefrinauae.com
                </a>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-3"
              >
                <FaPhone className="text-xl" />
                <a href="tel:+971585519590" className="hover:text-gray-300">
                  +971 58 551 9590
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <FaWhatsapp className="text-xl" />
                <a href="tel:+971585430016" className="hover:text-gray-300">
                  +971 58 543 0016
                </a>
              </motion.div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.2 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                    hover:bg-white/20 transition-colors"
                >
                  <social.icon className="text-xl" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright with Payment Methods */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400">
              © {new Date().getFullYear()} Chef Rina. All rights reserved.
            </p>
            {/* Payment Methods */}
            <div className="flex items-center gap-4">
              <Image
                src="/images/visa.png"
                alt="Visa"
                width={50}
                height={30}
                className="object-contain"
              />
              <Image
                src="/images/mastercard.png"
                alt="Mastercard"
                width={50}
                height={30}
                className="object-contain"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
} 