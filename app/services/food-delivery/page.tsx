import PageBanner from '../../components/PageBanner'
import Image from 'next/image'
import ContactSection from '../../components/ContactSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Food Delivery in Dubai | Chef Irina',
  description:
    'Enjoy Chef Irina food delivery in Dubai for homes and offices. Freshly prepared meals, careful packaging, and reliable delivery across Dubai.',
  keywords: [
    'food delivery dubai',
    'meal delivery dubai',
    'office lunch delivery dubai',
    'Chef Irina delivery',
  ],
  alternates: {
    canonical: '/services/food-delivery',
  },
}

export default function FoodDelivery() {
  const steps = [
    'Choose what you want to deliver and share your area.',
    'Tell us your preferred timing and any dietary notes.',
    'We confirm availability and provide a delivery plan.',
    'Enjoy fresh meals delivered on time with careful handling.',
  ]

  const included = [
    { title: 'Delivery Service', bullets: ['Reliable delivery across Dubai', 'Freshly prepared meals', 'Careful packaging'] },
    { title: 'Group-Friendly Options', bullets: ['Office lunches', 'Family gatherings', 'Flexible portions'] },
    { title: 'Dietary Support', bullets: ['Allergy-aware suggestions', 'Diet preference notes', 'Customizable menus'] },
  ]

  const menuExamples = [
    { src: '/images/food/menu-section/02_Chicken_Tabaka.jpg', label: 'Chicken Tabaka' },
    { src: '/images/food/menu-section/08_Oven_Baked_Fish_&_Veggies.jpg', label: 'Baked Fish & Veggies' },
    { src: '/images/food/menu-section/12_Uzbek_Pilaf_Beef.jpg', label: 'Uzbek Pilaf' },
  ]

  const faqNote = {
    minOrder: 'Minimums may vary by destination and menu.',
    areas: 'We deliver across Dubai (we confirm based on your address).',
    leadTimes: 'Same-day may be available; for best results request 1–2 days ahead.',
  }

  return (
    <main>
      <PageBanner
        title="Food Delivery"
        image="/images/services/food-delivery/deliveroo.jpg"
        hideOverlay={false}
        hideText={false}
        imagePosition="50% 55%"
      />

      <section className="py-16 bg-white">
        <div className="container-custom max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-4xl font-bold text-primary mb-4">What we do</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Enjoy delicious Chef Irina meals delivered to your home or office—ready to serve and packaged to stay fresh.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mt-4">
                Perfect for: office lunches, family dinners, and anyone who wants great food without the trip.
              </p>
              <div className="mt-7">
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
        <ContactSection showHeader={false} hideMap={true} prefillSubject="Food Delivery" />
      </div>
    </main>
  )
}

