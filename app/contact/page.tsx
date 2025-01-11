'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import ContactSection from '../components/ContactSection'
import type { Metadata } from 'next'

const contactInfo = [
  {
    icon: FaPhone,
    title: 'Phone Number',
    details: ['+971 58 551 9990'],
    color: 'text-[#4285F4]',
    bgColor: 'bg-[#4285F4]',
    cardBg: 'bg-blue-50',
    borderColor: 'border-blue-200',
    shadowColor: 'shadow-blue-200',
    delay: 0.1
  },
  {
    icon: FaEnvelope,
    title: 'Email Address',
    details: ['info@chefirinauae.com'],
    color: 'text-[#34A853]',
    bgColor: 'bg-[#34A853]',
    cardBg: 'bg-green-50',
    borderColor: 'border-green-200',
    shadowColor: 'shadow-green-200',
    delay: 0.2
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Location',
    details: ['Al Barsha South 3', 'Dubai, UAE'],
    color: 'text-[#EA4335]',
    bgColor: 'bg-[#EA4335]',
    cardBg: 'bg-red-50',
    borderColor: 'border-red-200',
    shadowColor: 'shadow-red-200',
    delay: 0.3
  },
  {
    icon: FaClock,
    title: 'Working Hours',
    details: ['Mon - Sun: 11:00 AM - 11:00 PM'],
    color: 'text-[#8957FF]',
    bgColor: 'bg-[#8957FF]',
    cardBg: 'bg-purple-50',
    borderColor: 'border-purple-200',
    shadowColor: 'shadow-purple-200',
    delay: 0.4
  }
]

export const metadata: Metadata = {
  title: 'Contact Chef Irina - Locations & Reservations in Dubai',
  description: 'Get in touch with Chef Irina Restaurant. Visit our locations in Al Barsha, Business Bay, and JLT, Dubai. Contact us for reservations, catering inquiries, or feedback.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/contact',
  },
}

export default function Contact() {
  return (
    <main>
      <PageBanner
        title="Contact Us"
        image="/images/food/01_Borsh.JPG"
        hideOverlay={false}
        hideText={false}
      />

      {/* Contact Info Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-[2.75rem] leading-[3.25rem] font-bold text-[#1E1E4B] mb-4">Get in Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We'd love to hear from you. Whether you have a question about our menu, 
              catering services, or anything else, our team is ready to assist you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay }}
                className={`group relative ${item.cardBg} rounded-2xl p-8 border-2 ${item.borderColor}
                  transition-all duration-500 hover:-translate-y-2 hover:${item.shadowColor} hover:shadow-lg`}
              >
                {/* Icon Container */}
                <div className={`w-14 h-14 ${item.bgColor} rounded-2xl flex items-center justify-center mb-6
                  transition-all duration-500 group-hover:scale-110 group-hover:rotate-[360deg]`}>
                  <item.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-[#1E1E4B] mb-3 transition-all duration-500
                  group-hover:translate-x-1">
                  {item.title}
                </h3>
                {item.details.map((detail, idx) => (
                  <p 
                    key={idx} 
                    className={`text-gray-600 transition-all duration-500
                      ${item.icon === FaPhone || item.icon === FaEnvelope
                        ? `hover:${item.color} cursor-pointer group-hover:translate-x-1`
                        : 'group-hover:translate-x-1'
                      }`}
                  >
                    {detail}
                  </p>
                ))}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <ContactSection showHeader={false} hideMap={false} />
    </main>
  )
} 