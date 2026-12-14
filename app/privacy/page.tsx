'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'

const sections = [
  {
    title: 'Introduction',
    content: `At Chef Irina Restaurant, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website or use our services.`
  },
  {
    title: 'Information We Collect',
    content: `We collect information that you provide directly to us, including:
    • Contact information (name, email, phone number)
    • Delivery address
    • Order history and preferences
    • Payment information (processed securely through our payment providers)
    • Communications with our customer service team`
  },
  {
    title: 'How We Use Your Information',
    content: `We use your information to:
    • Process and deliver your orders
    • Communicate with you about your orders and our services
    • Send you marketing communications (with your consent)
    • Improve our services and website
    • Comply with legal obligations`
  },
  {
    title: 'Information Sharing',
    content: `We do not sell your personal information. We may share your information with:
    • Delivery partners to fulfill your orders
    • Payment processors to handle transactions
    • Service providers who assist our operations
    • Law enforcement when required by law`
  },
  {
    title: 'Data Security',
    content: `We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure.`
  },
  {
    title: 'Your Rights',
    content: `You have the right to:
    • Access your personal information
    • Correct inaccurate information
    • Request deletion of your information
    • Opt-out of marketing communications
    • Contact us with privacy concerns`
  },
  {
    title: 'Contact Us',
    content: `For any privacy-related questions or concerns, please contact us at:
    Email: info@chefirinauae.com
    Phone: +971 50 116 3782
    Address: Chef Irina's Kitchen, Dubai, UAE`
  }
]

export default function Privacy() {
  return (
    <main>
      <PageBanner
        title="Privacy Policy"
        image="/images/07_MixGrill.JPG"
        hideOverlay={true}
        hideText={true}
      />

      <section className="py-20 bg-white">
        <div className="container-custom max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <p className="text-xl text-gray-600 mb-12">
              Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>

            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="mb-12"
              >
                <h2 className="text-3xl font-bold text-primary mb-4">{section.title}</h2>
                <div className="text-gray-600 whitespace-pre-line">{section.content}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
} 