'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { FaUtensils, FaUsers, FaTruck, FaChartLine, FaUserTie, FaCalculator, FaArrowRight, FaBriefcase, FaMapMarkerAlt, FaRegClock, FaSearch, FaMoneyBillWave, FaHeartbeat, FaGraduationCap, FaGift, FaBars, FaTimes } from 'react-icons/fa'
import JobApplicationSidebar from '../components/JobApplicationSidebar'
import JobDetailSidebar from '../components/JobDetailSidebar'
import { CartIcon, IMG, NavItems, ORDER_LINK, SiteFooter, fontVars } from '../home/SiteChrome'
import '../home/home.css'
import './career.css'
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

// card photo for each position, from the site's own pictures
const photos: Record<string, string> = {
  'Rider': '/images/services/food-delivery/deliveroo.jpg',
  'Driver': '/images/services/food-delivery/deliveroo.jpg',
  'Digital Marketing Specialist (Russian Speaker)': '/images/about/about.jpg',
  'Steward': '/images/about/chef1.jpg',
  'Sushi Chef': '/images/food/about-section/04_King_Prawns_Roll.jpg',
  'Dispatcher': '/images/services/personal-chef/private-chef.jpg',
  'Accounts Executive': '/images/services/chef-irina-dso.jpg',
  'HR Specialist': '/images/about/career.jpeg',
}

// where to crop the wide pictures so the person stays in view
const focus: Record<string, string> = { 'Rider': '30% 50%', 'Driver': '30% 50%', 'Digital Marketing Specialist (Russian Speaker)': '90% 30%' }

// same order as the benefits list
const benefitIcons = [FaMoneyBillWave, FaHeartbeat, FaGraduationCap, FaUtensils, FaGift, FaChartLine]

const departments = Array.from(new Set(sortedPositions.map((p) => p.department)))
const locations = Array.from(new Set(sortedPositions.map((p) => p.location)))

export default function Career() {
  const [selectedPosition, setSelectedPosition] = useState('')
  const [showApplicationSidebar, setShowApplicationSidebar] = useState(false)
  const [selectedJobDetail, setSelectedJobDetail] = useState<typeof positions[0] | null>(null)
  const [showJobDetail, setShowJobDetail] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [department, setDepartment] = useState('')
  const [location, setLocation] = useState('')
  const [search, setSearch] = useState('')

  const handleApply = (position: string) => {
    setSelectedPosition(position)
    setShowApplicationSidebar(true)
    setShowJobDetail(false)
  }

  const handleViewJobDetail = (position: typeof positions[0]) => {
    setSelectedJobDetail(position)
    setShowJobDetail(true)
  }

  const shown = sortedPositions.filter((p) =>
    (!department || p.department === department) &&
    (!location || p.location === location) &&
    p.title.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <main>
      {/* the side panels stay outside this wrapper so the page styles do not touch them */}
      <div className={`ci-home career ${fontVars}`}>
        <header className="hero" id="top">
          <div className="hero-photo" aria-hidden="true" />
          <nav className={navOpen ? 'nav open' : 'nav'}>
            <Link className="logo" href="/" aria-label="Chef Irina home"><img src={`${IMG}/logo.png`} alt="Chef Irina – Feed Everyone, Est. 2023" /></Link>
            <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>{navOpen ? <FaTimes /> : <FaBars />}</button>
            <ul className="nav-links" onClick={() => setNavOpen(false)}><NavItems page="career" /></ul>
            <a className="btn btn-solid nav-cta" {...ORDER_LINK}><CartIcon />Order Online</a>
          </nav>

          <div className="hero-copy">
            <h1>Join Our Team</h1>
            <p>Build Your Career with Chef Irina Restaurant</p>
            <a className="btn btn-solid" href="#openings">Explore Career Opportunities <span aria-hidden="true">→</span></a>
          </div>
        </header>

        <section className="openings" id="openings">
          <h2 className="title"><span>Current Openings</span></h2>
          <p className="lead">Join our team and be part of creating exceptional dining experiences. Check out our current job openings below.</p>

          <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
            <select aria-label="Department" value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All Departments</option>
              {departments.map((d) => <option key={d}>{d}</option>)}
            </select>
            <select aria-label="Location" value={location} onChange={(e) => setLocation(e.target.value)}>
              <option value="">All Locations</option>
              {locations.map((l) => <option key={l}>{l}</option>)}
            </select>
            <label className="search">
              <FaSearch aria-hidden="true" />
              <input type="search" aria-label="Search positions" placeholder="Search positions..." value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <button type="submit" className="btn btn-solid">Search</button>
          </form>

          <div className="columns">
            <ul className="jobs">
              {shown.map((position) => (
                <li className="job" key={position.title}>
                  <div className="job-photo"><Image src={photos[position.title]} alt="" fill sizes="(max-width: 760px) 100vw, 320px" style={{ objectPosition: focus[position.title] }} /></div>
                  <div className="job-info">
                    <h3>{position.title}</h3>
                    <div className="meta">
                      <span><FaBriefcase aria-hidden="true" />{position.department}</span>
                      <span><FaMapMarkerAlt aria-hidden="true" />{position.location}</span>
                      <span><FaRegClock aria-hidden="true" />{position.type}</span>
                      <span className={position.status === 'Open' ? 'status open' : 'status closed'}>{position.status}</span>
                    </div>
                    <h4>Job Description</h4>
                    <p>{getFirstParagraph(position.description)}</p>
                    <button type="button" className="more" onClick={() => handleViewJobDetail(position)}>Read Full Description <FaArrowRight aria-hidden="true" /></button>
                    <h4>Requirements</h4>
                    <ul className="reqs">
                      {getLimitedRequirements(position.requirements).map((req) => <li key={req}>{req}</li>)}
                    </ul>
                  </div>
                  <button type="button" className="btn btn-solid apply" disabled={position.status === 'Closed'} onClick={() => handleApply(position.title)}>
                    {position.status === 'Open' ? <>Apply Now <span aria-hidden="true">→</span></> : 'Applications Closed'}
                  </button>
                </li>
              ))}
              {shown.length === 0 && <li className="none">No positions match your search.</li>}
            </ul>

            <aside className="perks">
              <h2>Benefits &amp; Perks</h2>
              <ul>
                {benefits.map((benefit, i) => {
                  const Icon = benefitIcons[i]
                  return <li key={benefit}><i><Icon aria-hidden="true" /></i>{benefit}</li>
                })}
              </ul>
            </aside>
          </div>
        </section>

        <SiteFooter page="career" />
      </div>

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
