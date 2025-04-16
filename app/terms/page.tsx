'use client'
import PageBanner from '../components/PageBanner'
import { motion } from 'framer-motion'

const sections = [
  {
    title: 'Introduction',
    content: `By accessing this website, you agree to abide by these Terms and Conditions. Should you disagree, kindly refrain from using our site.

Chef Irina Restaurant LLC offers Russian cuisine in Dubai. Our website allows customers to view menus, place orders, & pay for delivery or collection services.`
  },
  {
    title: 'Website Usage Criteria',
    content: `• Must be 18 years or older
• OR have parental/guardian consent for purchases
• Maintain account confidentiality
• Keep information up-to-date`
  },
  {
    title: 'Pricing',
    content: `Prices shown are for sale only & subject to change without notice. Unless specified otherwise, prices are in AED, including taxes. Our menu & pricing may be altered without prior notification.`
  },
  {
    title: 'Ordering Process',
    content: `Orders can be placed for delivery or pickup via the website. An email or SMS will confirm your order. Please review all details before submission. Chef Irina Restaurant LLC will not be liable for user-caused errors in order placement.`
  },
  {
    title: 'Payment',
    content: `Credit/debit cards & other payment gateways are accepted. Orders must be paid in full for processing.`
  },
  {
    title: 'Delivery & Pickup',
    content: `Delivery is available in Dubai. Times may vary based on location, order size, & traffic. Chef Irina cannot guarantee immediate delivery despite estimated times. For pickup orders, customers must arrive at the designated time. Chef Irina Restaurant LLC is not responsible for quality issues due to late pickups.`
  },
  {
    title: 'Cancellation & Refund Policy',
    content: `Orders can be cancelled within 5 minutes of placement by contacting customer service. Cancellation cannot be guaranteed thereafter. Refunds are issued for valid reasons (e.g., incorrect or incomplete delivery). Refund processing typically takes 7 days via the original payment method.`
  },
  {
    title: 'Refund Policy',
    content: `Refunds will be done on the original mode of payment used.`
  },
  {
    title: 'Food Allergies & Dietary Requirements',
    content: `Chef Irina Restaurant LLC uses premium ingredients. Please notify us of any allergies or dietary restrictions during ordering. We will not liable for food-related issues if not notified of allergies.`
  },
  {
    title: 'Website Usage',
    content: `Users must not employ the website for illegal or unauthorised purposes. Commercial use, copying, or downloading of website material is prohibited. Violation may result in restricted access or termination.`
  },
  {
    title: 'Copyright',
    content: `All website content (text, images, logos, designs) is copyright protected. Unauthorised reproduction is forbidden.`
  },
  {
    title: 'Liability',
    content: `Chef Irina Restaurant LLC assumes no liability for damages (direct, indirect, incidental, punitive, or consequential) resulting from website or service usage.`
  },
  {
    title: 'Governing Law',
    content: `These Terms & Conditions are subject to Dubai, UAE laws. Any disputes will be presided over by Dubai courts.

Any purchase, dispute or claim arising out of or in connection with this website shall be governed and construed in accordance with the laws of the UAE.`
  },
  {
    title: 'Sanctions Compliance',
    content: `Will not provide any services or products to any Office of Foreign Assets Control (OFAC) sanctioned countries in accordance with UAE law.`
  },
  {
    title: 'Privacy Policy',
    content: `Credit/debit card details and personally identifiable information will not be stored, sold, shared or rented to any third parties.`
  },
  {
    title: 'Modifications',
    content: `Chef Irina Restaurant LLC may update these Terms & Conditions without prior notice. Continued website use after changes implies acceptance of new terms.`
  },
  {
    title: 'Contact Information',
    content: `For inquiries, please contact us at info@chefirinaue.com. Our phone number is +971 58 551 9590.

Your use of our website indicates acceptance of these Terms and Conditions. We appreciate your interest in Chef Irina Restaurant LLC.`
  }
]

export default function Terms() {
  return (
    <main>
      <PageBanner
        title="Terms & Conditions"
        image="/images/food/02_Crapes_With_Beef_Tounge&creamy_Mushroom_3pcs.JPG"
        hideOverlay={false}
        hideText={false}
      />

      <section className="py-20 bg-white">
        <div className="container-custom max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl font-bold text-primary">Chef Irina Restaurant LLC Terms & Conditions</h1>
              <p className="text-xl text-gray-600 mt-4">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </motion.div>

            {sections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="mb-12 bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <h2 className="text-2xl font-bold text-primary mb-4">{section.title}</h2>
                <div className="text-gray-600 whitespace-pre-line leading-relaxed">{section.content}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </main>
  )
} 