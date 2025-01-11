'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'
import { FaUtensils, FaUsers, FaTruck, FaChartLine } from 'react-icons/fa'
import Image from 'next/image'

const positions = [
  {
    title: 'Chef de Partie',
    department: 'Kitchen',
    type: 'Full-time',
    location: 'Dubai',
    description: 'Join our culinary team and help create authentic Slavic, Russian, and Mediterranean dishes.',
    requirements: [
      'Minimum 3 years experience in similar cuisine',
      'Strong knowledge of food safety and hygiene',
      'Ability to work in a fast-paced environment',
      'Experience in high-volume restaurant operations'
    ],
    icon: FaUtensils
  },
  {
    title: 'Restaurant Manager',
    department: 'Operations',
    type: 'Full-time',
    location: 'Dubai',
    description: 'Lead our front-of-house team and ensure exceptional guest experiences.',
    requirements: [
      'Minimum 5 years restaurant management experience',
      'Strong leadership and communication skills',
      'Experience in staff training and development',
      'Knowledge of restaurant operations and systems'
    ],
    icon: FaUsers
  },
  {
    title: 'Delivery Driver',
    department: 'Logistics',
    type: 'Full-time',
    location: 'Dubai',
    description: 'Join our delivery team and help bring our delicious food to customers.',
    requirements: [
      'Valid UAE driving license',
      'Knowledge of Dubai roads and areas',
      'Customer service oriented',
      'Reliable and punctual'
    ],
    icon: FaTruck
  },
  {
    title: 'Marketing Coordinator',
    department: 'Marketing',
    type: 'Full-time',
    location: 'Dubai',
    description: 'Help promote our brand and engage with our community.',
    requirements: [
      'Experience in restaurant or hospitality marketing',
      'Strong social media management skills',
      'Content creation abilities',
      'Understanding of digital marketing trends'
    ],
    icon: FaChartLine
  }
]

const benefits = [
  'Competitive salary and benefits package',
  'Health insurance',
  'Professional development opportunities',
  'Staff meals',
  'Performance bonuses',
  'Career growth potential'
]

export default function Career() {
  return (
    <main>
      <PageBanner
        title="Join Our Team"
        image="/images/about/about-4.png"
        subtitle="Build Your Career with Chef Irina Restaurant"
        hideOverlay={false}
        hideText={false}
      />

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold text-primary mb-4">Grow With Us</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join Chef Irina Restaurant and be part of a team that's passionate about delivering 
              exceptional culinary experiences. We offer exciting opportunities for growth and 
              development in a dynamic, multicultural environment.
            </p>
          </motion.div>

          {/* Current Openings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {positions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 hover:border-primary/20"
              >
                <div className="flex items-start gap-4">
                  <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                    <position.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-primary mb-2">{position.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-4 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 font-medium">
                        {position.department}
                      </span>
                      <span className="px-4 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 font-medium">
                        {position.type}
                      </span>
                      <span className="px-4 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 font-medium">
                        {position.location}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">{position.description}</p>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900">Requirements:</h4>
                      <ul className="space-y-2">
                        {position.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-600">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Benefits Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-3xl font-bold text-primary mb-8">Benefits & Perks</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 bg-gray-50 rounded-xl hover:bg-gray-100/80 transition-colors"
                >
                  <p className="text-gray-600 font-medium">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Application CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16 bg-gray-50 p-8 rounded-2xl"
          >
            <h4 className="text-2xl font-bold text-primary mb-4">Ready to Join Our Team?</h4>
            <p className="text-xl text-gray-600 mb-6">
              Send your CV to:
              <br />
              <a href="mailto:careers@chefirinauae.com" className="text-primary hover:underline font-medium">
                careers@chefirinauae.com
              </a>
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  )
} 