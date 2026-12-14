'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'
import { FaUtensils, FaUsers, FaTruck, FaChartLine, FaUserTie, FaCalculator, FaArrowRight } from 'react-icons/fa'
import Image from 'next/image'
import JobApplicationSidebar from '../components/JobApplicationSidebar'
import JobDetailSidebar from '../components/JobDetailSidebar'
import { useState } from 'react'

const positions = [
  {
    title: 'HR Specialist',
    department: 'Human Resources',
    type: 'Full-time',
    location: 'Dubai',
    description: `Oversee all aspects of human resources operations including recruitment, employee relations, performance management, and training. You will be responsible for developing and implementing HR strategies and initiatives aligned with the overall business strategy. 

The ideal candidate will manage the recruitment and onboarding process, develop comprehensive training programs, maintain accurate employee records, ensure legal compliance with UAE labor laws, and handle employee relations issues with discretion and professionalism.

Key responsibilities include:
• Developing and implementing HR strategies and initiatives aligned with the overall business strategy
• Managing the recruitment lifecycle from job posting to onboarding
• Creating and maintaining employee handbooks, policies and procedures
• Administering compensation and benefits programs
• Conducting performance reviews and talent management
• Addressing employee concerns and resolving conflicts
• Ensuring compliance with UAE labor laws and regulations
• Maintaining employee records and HR information systems

This role offers an exciting opportunity to shape our company culture and contribute to the growth of our restaurant while working in a dynamic and fast-paced environment.`,
    requirements: [
      'Minimum 3 years experience in HR management in hospitality industry',
      'Strong knowledge of UAE labor laws and regulations',
      'Experience with HRIS systems and HR best practices',
      'Excellent interpersonal and conflict resolution skills'
    ],
    icon: FaUserTie,
    status: 'Closed'
  },
  {
    title: 'Accounts Executive',
    department: 'Finance',
    type: 'Full-time',
    location: 'Dubai',
    description: `Join our finance team to manage accounting operations, financial reporting, and ensure compliance with financial regulations. You will be responsible for maintaining accurate financial records, preparing monthly and quarterly reports, assisting with budget preparation, processing accounts payable and receivable, and supporting audit activities.

As our Accounts Executive, you will play a crucial role in ensuring the financial health and stability of our restaurant operations by:
• Processing daily transactions, including invoices, payments, and receipts
• Managing accounts payable and receivable with attention to detail
• Preparing monthly, quarterly, and annual financial statements
• Conducting regular reconciliations of bank and credit card accounts
• Assisting with budget preparation and monitoring budget variance
• Maintaining organized financial records for audit purposes
• Ensuring compliance with UAE financial regulations and reporting standards
• Identifying cost-saving opportunities and process improvements
• Supporting payroll administration and tax filing requirements
• Implementing financial controls and procedures

The ideal candidate will have strong analytical skills, attention to detail, and a proactive approach to financial management. This position offers a great opportunity to develop your financial expertise in the hospitality industry with a growing restaurant business.`,
    requirements: [
      'Bachelor\'s degree in Accounting or Finance',
      'Minimum 2 years experience in accounting in F&B or hospitality',
      'Proficiency in accounting software and Excel',
      'Knowledge of UAE tax regulations and financial reporting standards'
    ],
    icon: FaCalculator,
    status: 'Closed'
  },
  {
    title: 'Dispatcher',
    department: 'Operations',
    type: 'Full-time',
    location: 'Dubai',
    description: `Join our operations team to coordinate and manage delivery orders efficiently, ensuring timely delivery and customer satisfaction. As a dispatcher, you will be the vital link between our kitchen, delivery personnel, and customers.

Your responsibilities will include:
• Receiving and processing incoming orders from multiple platforms (website, phone, and third-party delivery apps)
• Coordinating with the kitchen to confirm preparation times and order status
• Assigning deliveries to drivers based on location, order priority, and driver availability
• Monitoring delivery status and tracking drivers' locations in real-time
• Communicating with customers regarding order status, delivery times, and any potential delays
• Troubleshooting and resolving delivery issues promptly
• Maintaining accurate records of all transactions and delivery metrics
• Optimizing delivery routes to ensure maximum efficiency
• Managing customer feedback and addressing concerns related to delivery
• Supporting drivers with navigation assistance and order clarification

The ideal candidate will thrive in a fast-paced environment, possess excellent multitasking abilities, and remain calm under pressure. You will be responsible for ensuring that our customers receive their orders accurately and promptly, contributing directly to customer satisfaction and operational excellence.`,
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
    description: 'Join our motorcycle delivery team to provide fast and efficient delivery service to our customers. We currently have 2 open positions available.',
    requirements: [
      'Valid UAE motorcycle license',
      'Previous experience in food delivery',
      'Knowledge of Dubai streets and neighborhoods',
      'Excellent time management skills'
    ],
    icon: FaTruck,
    status: 'Open'
  },
  {
    title: 'Steward',
    department: 'Kitchen',
    type: 'Full-time',
    location: 'Dubai',
    description: `Join our kitchen team as a Steward to maintain cleanliness and organization in our restaurant kitchen. You will play a crucial role in ensuring a hygienic environment for food preparation and service.

Your responsibilities will include:
• Washing, sanitizing, and properly storing all dishes, utensils, and kitchen equipment
• Keeping all kitchen areas, including floors, work surfaces, and storage areas clean and organized
• Assisting with basic food preparation tasks when needed
• Managing waste disposal according to health and safety regulations
• Maintaining inventory of cleaning supplies and reporting shortages
• Supporting kitchen staff during busy periods
• Ensuring compliance with all health, safety, and hygiene standards
• Performing regular deep cleaning of kitchen equipment and facilities
• Receiving and properly storing deliveries
• Maintaining a positive attitude and working efficiently in a fast-paced environment

This position is ideal for someone with strong work ethics, attention to detail, and the ability to work effectively in a team environment.`,
    requirements: [
      'Previous experience as a steward or kitchen porter in a restaurant setting',
      'Knowledge of proper cleaning techniques and sanitation standards',
      'Ability to work in a fast-paced environment',
      'Physical stamina for standing, lifting, and carrying items throughout a shift',
      'Basic understanding of kitchen operations and food safety'
    ],
    icon: FaUtensils,
    status: 'Closed'
  },
  {
    title: 'Digital Marketing Specialist (Russian Speaker)',
    department: 'Marketing',
    type: 'Full-time',
    location: 'Dubai',
    description: `We are looking for an experienced Digital Marketing Specialist (Russian Speaker) to assist in the planning, execution and optimization of our online marketing efforts. The promotion of products and services through digital channels is a complex procedure with great potential which becomes increasingly useful for companies such as ours.

The ideal candidate will have a passion for all things marketing and technology. You will be well-versed in the concepts surrounding digital marketing and how the Internet can become a strong asset to securing growing revenue. You will be tech-savvy and intuitive with great ideas to reinforce our marketing campaign.

Responsibilities include:
• Assist in the formulation of strategies to build a lasting digital connection with consumers
• Plan and monitor the ongoing company presence on social media (Twitter, Facebook etc.)
• Launch optimized online adverts through Google AdWords, Facebook, etc., to increase company and brand awareness
• Be actively involved in SEO efforts (keyword, image optimization etc.)
• Prepare online newsletters and promotional emails and organize their distribution through various channels
• Provide creative ideas for content marketing and update the website
• Collaborate with designers to improve user experience
• Measure performance of digital marketing efforts using a variety of Web analytics tools (Google Analytics, Web Trends etc.)
• Acquire insight in online marketing trends and keep strategies up-to-date
• Maintain partnerships with media agencies and vendors

This role offers an exciting opportunity to grow our brand presence and digital footprint in a competitive market. Fluency in Russian is essential to help us expand into new market segments.`,
    requirements: [
      'Proven experience as Digital Marketing Executive or similar role',
      'Excellent understanding of digital marketing concepts and best practices',
      'Experience with B2C social media, Google Adwords, email campaigns and SEO/SEM',
      'Working knowledge of ad serving tools',
      'Perfect knowledge of web analytics tools',
      'Skills and experience in creative content writing',
      'Analytical mindset and critical thinking',
      'Excellent communication and interpersonal skills',
      'Fluency in Russian and English'
    ],
    icon: FaChartLine,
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

// Helper function to get first paragraph of description
const getFirstParagraph = (description: string) => {
  const firstParagraphEnd = description.indexOf('\n\n');
  if (firstParagraphEnd !== -1) {
    return description.substring(0, firstParagraphEnd);
  }
  return description;
};

// Helper function to limit requirements to 4 items
const getLimitedRequirements = (requirements: string[]) => {
  return requirements.slice(0, 4);
};

// Sort positions: Open first, then by assumed recency (newest positions at top)
const sortedPositions = [...positions].sort((a, b) => {
  // First sort by status (Open positions first)
  if (a.status === 'Open' && b.status !== 'Open') return -1;
  if (a.status !== 'Open' && b.status === 'Open') return 1;
  
  // If both have same status, assume most recent positions are at the end of the array
  // This will make Digital Marketing and Steward appear at the top
  return positions.indexOf(b) - positions.indexOf(a);
});

export default function Career() {
  const [selectedPosition, setSelectedPosition] = useState('')
  const [showApplicationSidebar, setShowApplicationSidebar] = useState(false)
  const [selectedJobDetail, setSelectedJobDetail] = useState<typeof positions[0] | null>(null)
  const [showJobDetail, setShowJobDetail] = useState(false)

  const handleApply = (position: string) => {
    setSelectedPosition(position)
    setShowApplicationSidebar(true)
    setShowJobDetail(false)
  }

  const handleViewJobDetail = (position: typeof positions[0]) => {
    setSelectedJobDetail(position)
    setShowJobDetail(true)
  }

  return (
    <main>
      <PageBanner
        title="Join Our Team"
        image="/images/services/chef-irina-dso.jpg"
        subtitle="Build Your Career with Chef Irina Restaurant"
        hideOverlay={false}
        hideText={false}
        imagePosition="50% 30%"
        imageScale={1.1}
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

          {/* Job Listings - Simple Line Separators */}
          <div className="mb-20">
            <div>
              {sortedPositions.map((position, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ 
                    backgroundColor: "rgba(249, 250, 251, 0.8)",
                    scale: 1.005,
                    transition: { duration: 0.2 }
                  }}
                  className="border-b border-gray-200 last:border-0 py-8 px-4 md:px-8 transition-all duration-300"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    {/* Left side - Position info */}
                    <div className="flex-1">
                      {/* Title */}
                      <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-4">{position.title}</h3>
                      
                      {/* All badges together in one row */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        <span className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium">
                          {position.department}
                        </span>
                        <span className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 font-medium">
                          {position.type}
                        </span>
                        <span className="px-3 py-1.5 bg-gray-100 rounded-full text-sm text-gray-600 font-medium">
                          {position.location}
                        </span>
                        <span className={`px-3 py-1.5 rounded-full text-sm font-medium 
                          ${position.status === 'Open' 
                            ? 'bg-green-100 text-green-700 border border-green-200' 
                            : 'bg-red-100 text-red-700 border border-red-200'
                          }`}
                        >
                          {position.status}
                        </span>
                      </div>
                      
                      {/* First paragraph of description only */}
                      <div className="mb-4">
                        <h4 className="text-lg font-semibold text-gray-800 mb-3">Job Description</h4>
                        <p className="text-gray-600 leading-relaxed">{getFirstParagraph(position.description)}</p>
                      </div>

                      {/* Read Full Description Link - Updated to green */}
                      <button 
                        onClick={() => handleViewJobDetail(position)}
                        className="text-green-600 font-medium flex items-center hover:underline mb-6"
                      >
                        Read Full Description
                        <FaArrowRight className="ml-2 text-xs" />
                      </button>
                    </div>

                    {/* Vertical line separator */}
                    <div className="hidden lg:block w-px bg-gray-200 self-stretch mx-2"></div>

                    {/* Right side - Requirements and apply button */}
                    <div className="lg:w-1/3 xl:w-1/4">
                      {/* Requirements */}
                      <div className="mb-5">
                        <h4 className="font-semibold text-gray-900 flex items-center gap-2 mb-3">
                          <span className="h-1 w-4 bg-primary rounded-full"></span>
                          Requirements
                        </h4>
                        <ul className="space-y-2">
                          {getLimitedRequirements(position.requirements).map((req, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-600 text-sm">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 flex-shrink-0" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Apply button */}
                      <motion.button
                        onClick={() => handleApply(position.title)}
                        disabled={position.status === 'Closed'}
                        whileHover={position.status === 'Open' ? { scale: 1.03 } : {}}
                        whileTap={position.status === 'Open' ? { scale: 0.98 } : {}}
                        className={`w-full px-5 py-2.5 rounded-lg font-medium transition-all ${
                          position.status === 'Open'
                            ? 'bg-primary text-white hover:bg-primary/90'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {position.status === 'Open' ? 'Apply Now' : 'Applications Closed'}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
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
                  className="p-5 sm:p-8 bg-gradient-to-br from-white to-gray-50 rounded-xl hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-primary/20"
                >
                  <p className="text-gray-700 font-medium text-base sm:text-lg">{benefit}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sidebars */}
      <JobApplicationSidebar
        isOpen={showApplicationSidebar}
        onClose={() => setShowApplicationSidebar(false)}
        position={selectedPosition}
      />

      <JobDetailSidebar
        isOpen={showJobDetail}
        onClose={() => setShowJobDetail(false)}
        position={selectedJobDetail}
        onApply={handleApply}
      />
    </main>
  )
} 