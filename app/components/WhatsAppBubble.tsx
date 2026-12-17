'use client'

import { FaPhoneAlt, FaWhatsapp }from 'react-icons/fa'

const WHATSAPP_URL = 'https://wa.me/971501163782'

export default function WhatsAppBubble() {
  return (
    <>
    {/* Call button above WhatsApp: phones open the dialler, computers their calling app */}
    <a
      href="tel:+971501163782"
      aria-label="Call us on +971 50 116 3782"
      title="Call +971 50 116 3782"
      className="fixed bottom-[88px] right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 md:bottom-[112px] md:right-8 md:h-16 md:w-16"
    >
      <FaPhoneAlt className="h-6 w-6 md:h-7 md:w-7" aria-hidden />
    </a>
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 md:bottom-8 md:right-8 md:h-16 md:w-16"
    >
      <FaWhatsapp className="h-8 w-8 md:h-9 md:w-9" aria-hidden />
    </a>
    </>
  )
}
