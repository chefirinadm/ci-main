import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-[#1E1E4B] text-white py-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="space-y-6">
            <Image
              src="/images/logo-white.png"
              alt="Restaurant Logo"
              width={150}
              height={40}
              className="h-10 w-auto"
            />
            <p className="text-gray-300">
              Experience the fusion of cultures through our carefully crafted dishes, 
              bringing you the best flavors from around the world.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-gray-300 hover:text-white transition-colors">
                  Our Menu
                </Link>
              </li>
              <li>
                <Link href="/catering" className="text-gray-300 hover:text-white transition-colors">
                  Catering Services
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-300 hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Image src="/images/phone-white.svg" alt="Phone" width={20} height={20} />
                <a href="tel:+971585519990" className="text-gray-300 hover:text-white transition-colors">
                  +971 58 551 9990
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Image src="/images/email.svg" alt="Email" width={20} height={20} />
                <a href="mailto:info@restaurant.com" className="text-gray-300 hover:text-white transition-colors">
                  info@restaurant.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Image src="/images/location-white.svg" alt="Location" width={20} height={20} />
                <span className="text-gray-300">
                  Business Bay, Dubai<br />
                  United Arab Emirates
                </span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-xl font-semibold mb-6">Opening Hours</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex justify-between">
                <span>Monday - Friday</span>
                <span>9:00 AM - 10:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday - Sunday</span>
                <span>10:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Your Restaurant. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Image src="/images/social/facebook.svg" alt="Facebook" width={24} height={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Image src="/images/social/instagram.svg" alt="Instagram" width={24} height={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Image src="/images/social/twitter.svg" alt="Twitter" width={24} height={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 