import PageBanner from '../../components/PageBanner'
import Image from 'next/image'
import ContactSection from '../../components/ContactSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Event Catering in Dubai | Chef Irina',
  description:
    'Premium event catering in Dubai for birthdays, weddings, celebrations, and corporate gatherings. Custom menus, professional presentation, and reliable service.',
  keywords: [
    'event catering dubai',
    'catering service dubai',
    'party catering dubai',
    'wedding catering dubai',
    'Chef Irina catering',
  ],
  alternates: {
    canonical: '/services/event-catering',
  },
}

export default function EventCatering() {
  const steps = [
    'Tell us your event date, guest count, and preferences.',
    'We recommend menus and package options that match your budget.',
    'Confirm details (dietary needs, timings, delivery/pickup).',
    'We prepare and serve your event with impeccable presentation.',
  ]

  const included = [
    {
      title: 'Signature Packages',
      bullets: ['Custom menus', 'Professional presentation', 'Dietary accommodations'],
    },
    {
      title: 'Full-Service Options',
      bullets: ['Delivery and setup support', 'Flexible portioning', 'On-time event coordination'],
    },
    {
      title: 'Premium Add-ons',
      bullets: ['Dessert selection', 'Additional beverages', 'Special requests for your theme'],
    },
  ]

  const menuExamples = [
    { src: '/images/food/menu-section/01_Borsh_soup.jpg', label: 'Borsh Soup' },
    { src: '/images/food/menu-section/12_Uzbek_Pilaf_Beef.jpg', label: 'Uzbek Pilaf (Beef)' },
    { src: '/images/food/menu-section/13_Vanilla_&_cherry_cake.jpg', label: 'Vanilla & Cherry Cake' },
  ]

  const faqNote = {
    minOrder: 'Minimums depend on guest count and menu selection.',
    areas: 'We serve across Dubai (availability confirmed by location).',
    leadTimes: 'Book at least 3–5 days ahead for best availability.',
  }

  return (
    <main>
      <PageBanner
        title="Event Catering"
        image="/images/services/private-events/private-3.webp"
        hideOverlay={false}
        hideText={false}
        imagePosition="50% 60%"
      />

      <section className="py-16 bg-white">
        <div className="container-custom max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-4">What we do</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Premium catering for birthdays, weddings, celebrations, and corporate gatherings—crafted with authentic Slavic, Russian, and Mediterranean flavors.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                Perfect for: families, event hosts, and businesses looking for reliable, beautifully presented service.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#form" className="inline-flex items-center gap-2 bg-[#1E1E4B] text-white px-6 py-3 rounded-full hover:bg-[#2a2a5e] transition-colors">
                  Get a quote
                </a>
              </div>
            </div>

            <div>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <h3 className="text-2xl font-bold text-primary mb-4">How it works</h3>
                <ol className="space-y-3">
                  {steps.map((s, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-1 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-semibold">
                        {idx + 1}
                      </span>
                      <span className="text-gray-700 leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <div className="mt-14">
            <h3 className="text-3xl font-bold text-primary mb-6">What&apos;s included</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {included.map((block) => (
                <div key={block.title} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                  <h4 className="text-xl font-bold text-[#1E1E4B] mb-4">{block.title}</h4>
                  <ul className="space-y-2 text-gray-700">
                    {block.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <h3 className="text-3xl font-bold text-primary mb-6">Menu / set examples</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {menuExamples.map((item) => (
                <div key={item.label} className="rounded-2xl overflow-hidden border border-gray-100 bg-white">
                  <div className="relative h-56">
                    <Image src={item.src} alt={item.label} fill className="object-cover" priority={false} />
                  </div>
                  <div className="p-4">
                    <p className="font-semibold text-gray-800">{item.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <blockquote className="mt-14 bg-gray-50 border-l-4 border-primary p-6 rounded-2xl">
            <p className="font-semibold text-[#1E1E4B] mb-2">Quick answers</p>
            <p className="text-gray-700 leading-relaxed">
              <strong>Min order:</strong> {faqNote.minOrder} <br />
              <strong>Areas:</strong> {faqNote.areas} <br />
              <strong>Lead time:</strong> {faqNote.leadTimes}
            </p>
          </blockquote>
        </div>
      </section>
      <div className="mt-12">
        <ContactSection showHeader={false} hideMap={true} prefillSubject="Event Catering" />
      </div>
    </main>
  )
}

