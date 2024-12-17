import Image from 'next/image'

export default function Contact() {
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
                    href="tel:+971585519990" 
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                  >
                    +971 58 551 9990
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
                    href="mailto:info@restaurant.com" 
                    className="text-gray-600 hover:text-orange-500 transition-colors"
                  >
                    info@restaurant.com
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
                    Business Bay, Dubai<br />
                    United Arab Emirates
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form className="bg-[#F8F8F8] p-8 rounded-3xl space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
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
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                placeholder="Your message"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#1E1E4B] text-white px-8 py-3 rounded-lg hover:bg-[#2a2a5e] transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
} 