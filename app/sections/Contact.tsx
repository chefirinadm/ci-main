import Image from 'next/image'
import { useState } from 'react'

type SubmitStatusType = 'idle' | 'success' | 'error'

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<SubmitStatusType>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    const formData = new FormData(e.currentTarget)
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: 'Contact Form Submission',
      message: formData.get('message'),
    }

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()
      const status: SubmitStatusType = result.success ? 'success' : 'error';
      setSubmitStatus(status);
      
      if (result.success) {
        // Reset form
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error(result.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <span className="text-orange-500 font-semibold">Contact Us</span>
            <h2 className="text-4xl font-bold text-[#1E1E4B]">
              Get in Touch with Us
            </h2>
            <p className="text-gray-600">
              Have questions about our menu, catering services, or would like to make a reservation? 
              We'd love to hear from you.
            </p>

            {/* Contact Info */}
            <div className="space-y-4 mt-8">
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Image
                    src="/images/phone.svg"
                    alt="Phone"
                    width={24}
                    height={24}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1E1E4B]">Phone Number</h3>
                  <a 
                    href="tel:+971501163782" 
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                  >
                    +971 50 116 3782
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Image
                    src="/images/email.svg"
                    alt="Email"
                    width={24}
                    height={24}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1E1E4B]">Email Address</h3>
                  <a 
                    href="mailto:info@chefirinauae.com" 
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                  >
                    info@chefirinauae.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Image
                    src="/images/location.svg"
                    alt="Location"
                    width={24}
                    height={24}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1E1E4B]">Location</h3>
                  <p className="text-gray-600">
                    Chef Irina&apos;s Kitchen, Dubai<br />
                    United Arab Emirates
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form onSubmit={handleSubmit} className="bg-[#F8F8F8] p-8 rounded-3xl space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Your email"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Your message"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#1E1E4B] text-white px-8 py-3 rounded-lg hover:bg-[#2a2a5e] transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {/* Success Message */}
            {submitStatus === 'success' && (
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-600 text-center">
                Message sent successfully! We'll get back to you soon.
              </div>
            )}

            {/* Error Message */}
            {submitStatus === 'error' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-center">
                Failed to send message. Please try again later.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
} 