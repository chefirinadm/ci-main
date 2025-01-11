'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'
import { FaUtensils, FaUsers, FaTruck, FaChartLine } from 'react-icons/fa'
import Image from 'next/image'
import JobApplicationModal from '../components/JobApplicationModal'
import { useState } from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Careers at Chef Irina - Join Our Culinary Team in Dubai',
  description: 'Join our team at Chef Irina Restaurant in Dubai. Explore exciting job opportunities in our Al Barsha, Business Bay, and JLT locations.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://www.chefirinauae.com/career',
  },
}

const positions = [
  {
    title: 'Dispatcher',
    department: 'Operations',
    type: 'Full-time',
    location: 'Dubai',
    description: 'Join our operations team to coordinate and manage delivery orders efficiently, ensuring timely delivery and customer satisfaction.',
    requirements: [
      'Previous experience as a dispatcher in food delivery',
      'Excellent communication and coordination skills',
      'Proficiency in English and Arabic',
      'Strong knowledge of Dubai roads and areas'
    ],
    icon: FaUsers,
    status: 'Closed'
  },
  {
    title: 'Sushi Chef',
    department: 'Kitchen',
    type: 'Full-time',
    location: 'Dubai',
    description: 'Join our culinary team to create authentic Japanese sushi and contribute to our diverse menu offerings.',
    requirements: [
      'Minimum 3 years experience as a Sushi Chef',
      'Strong knowledge of Japanese cuisine and sushi preparation',
      'Food safety and hygiene certification',
      'Ability to work in a fast-paced environment'
    ],
    icon: FaUtensils,
    status: 'Closed'
  },
  {
    title: 'Driver',
    department: 'Logistics',
    type: 'Full-time',
    location: 'Dubai',
    description: 'Be part of our delivery team, ensuring our customers receive their orders promptly and in perfect condition.',
    requirements: [
      'Valid UAE driving license',
      'Clean driving record',
      'Knowledge of Dubai roads and areas',
      'Customer service oriented'
    ],
    icon: FaTruck,
    status: 'Closed'
  },
  {
    title: 'Rider',
    department: 'Logistics',
    type: 'Full-time',
    location: 'Dubai',
    description: 'Join our motorcycle delivery team to provide fast and efficient delivery service to our customers.',
    requirements: [
      'Valid UAE motorcycle license',
      'Previous experience in food delivery',
      'Knowledge of Dubai streets and neighborhoods',
      'Excellent time management skills'
    ],
    icon: FaTruck,
    status: 'Closed'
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
  const [selectedPosition, setSelectedPosition] = useState('')
  const [showModal, setShowModal] = useState(false)

  const handleApply = (position: string) => {
    setSelectedPosition(position)
    setShowModal(true)
  }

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
            <h2 className="text-5xl font-bold text-primary mb-4">Current Openings</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join our team and be part of creating exceptional dining experiences. 
              Check out our current job openings below.
            </p>
          </motion.div>

          {/* Current Openings */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
            {positions.map((position, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-4 sm:p-6 md:p-8 border border-gray-100 hover:border-primary/20"
              >
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="p-3 sm:p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors">
                    <position.icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <div className="flex-1 w-full">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-primary">{position.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium 
                        ${position.status === 'Open' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {position.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600 font-medium">
                        {position.department}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600 font-medium">
                        {position.type}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600 font-medium">
                        {position.location}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed text-sm sm:text-base">{position.description}</p>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900">Requirements:</h4>
                      <ul className="space-y-2">
                        {position.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm sm:text-base">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-6">
                      <button
                        onClick={() => handleApply(position.title)}
                        disabled={position.status === 'Closed'}
                        className={`w-full sm:w-auto px-6 py-2 rounded-lg font-medium transition-colors ${
                          position.status === 'Open'
                            ? 'bg-primary text-white hover:bg-primary/90'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {position.status === 'Open' ? 'Apply Now' : 'Applications Closed'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Benefits Section - Updated for better mobile display */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-8">Benefits & Perks</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 sm:p-6 bg-gray-50 rounded-xl hover:bg-gray-100/80 transition-colors"
                >
                  <p className="text-gray-600 font-medium text-sm sm:text-base">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <JobApplicationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        position={selectedPosition}
      />
    </main>
  )
} 