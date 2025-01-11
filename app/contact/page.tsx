'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import ContactSection from '../components/ContactSection'

const contactInfo = [
  {
    icon: FaPhone,
    title: 'Phone Number',
    details: ['+971 58 551 9990'],
    color: 'text-blue-500',
    delay: 0.1
  },
  {
    icon: FaEnvelope,
    title: 'Email Address',
    details: ['info@chefirinauae.com'],
    color: 'text-green-500',
    delay: 0.2
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Location',
    details: ['Al Barsha South 3', 'Dubai, UAE'],
    color: 'text-red-500',
    delay: 0.3
  },
  {
    icon: FaClock,
    title: 'Working Hours',
    details: ['Mon - Sun: 11:00 AM - 11:00 PM'],
    color: 'text-purple-500',
    delay: 0.4
  }
]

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
            <h2 className="text-5xl font-bold text-primary mb-4">Get in Touch</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We'd love to hear from you. Whether you have a question about our menu, 
              catering services, or anything else, our team is ready to assist you.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay }}
                className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className={`w-12 h-12 ${item.color} bg-opacity-10 rounded-full flex items-center justify-center mb-4 mx-auto`}>
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{item.title}</h3>
                {item.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600">{detail}</p>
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