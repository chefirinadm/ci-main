"use client";

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiChevronDown } from 'react-icons/fi';

interface ContactSectionProps {
  showHeader?: boolean;
  hideMap?: boolean;
  prefillSubject?: string;
}

export default function ContactSection({
  showHeader = true,
  hideMap = false,
  prefillSubject,
}: ContactSectionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [isSubjectOpen, setIsSubjectOpen] = useState(false);

  const subjects = [
    "Event Catering",
    "Private Chef",
    "Food Delivery",
    "Corporate Catering",
    "Business Lunch",
    "Meeting",
    "Other",
  ]

  useEffect(() => {
    if (prefillSubject) {
      setSelectedSubject(prefillSubject)
    }
  }, [prefillSubject])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: `${formData.get('firstName')} ${formData.get('lastName')}`,
      email: formData.get('email'),
      subject: selectedSubject || 'General Inquiry',
      message: `
Phone: ${formData.get('phone')}
Message: ${formData.get('message')}
      `,
    };

    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus('success');
        // Reset form
        (e.target as HTMLFormElement).reset();
        setSelectedSubject('');
      } else {
        throw new Error(result.error || 'Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container-custom max-w-6xl">
        {/* Title Section */}
        {showHeader && (
          <div className="text-center mb-16">
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span>Get in </span>
              <span>touch</span>
            </motion.h2>
            <motion.p
              className="text-xl text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </motion.p>
          </div>
        )}

        <div className={`${!hideMap ? 'grid grid-cols-1 lg:grid-cols-2 gap-12' : ''}`}>
          <form id="form" onSubmit={handleSubmit} className="space-y-4">
            {/* First Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* First Name */}
              <div className="relative">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  className="w-full px-4 h-[56px] border border-gray-200 rounded-md
                    outline-none transition-all duration-300
                    focus:border-primary hover:border-primary/60"
                  required
                />
              </div>

              {/* Last Name */}
              <div className="relative">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  className="w-full px-4 h-[56px] border border-gray-200 rounded-md
                    outline-none transition-all duration-300
                    focus:border-primary hover:border-primary/60"
                  required
                />
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Subject Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsSubjectOpen(!isSubjectOpen)}
                  className="w-full px-4 h-[56px] border border-gray-200 rounded-md
                    text-left flex items-center justify-between
                    hover:border-primary/60 transition-all duration-300"
                >
                  <span className={selectedSubject ? 'text-gray-900' : 'text-gray-400'}>
                    {selectedSubject || 'Select Subject'}
                  </span>
                  <FiChevronDown className={`transition-transform duration-300
                    ${isSubjectOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isSubjectOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="absolute z-10 w-full mt-2 bg-white border border-gray-200 
                      rounded-md shadow-lg overflow-hidden"
                  >
                    {subjects.map((subject) => (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => {
                          setSelectedSubject(subject);
                          setIsSubjectOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 
                          transition-colors text-primary/80 hover:text-primary
                          border-b border-gray-100 last:border-none"
                      >
                        {subject}
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Email Input */}
              <input
                type="email"
                name="email"
                placeholder="Email address"
                className="w-full px-4 h-[56px] border border-gray-200 rounded-md
                  outline-none transition-all duration-300
                  focus:border-primary hover:border-primary/60"
                required
              />
            </div>

            {/* Phone Number */}
            <div className="flex">
              <button
                type="button"
                className="min-w-[100px] px-4 h-[56px] border border-r-0 border-gray-200 
                  rounded-l-md flex items-center justify-between gap-2
                  hover:border-primary/60 transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  🇦🇪 +971
                </span>
                <FiChevronDown />
              </button>
              
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                className="flex-1 px-4 h-[56px] border border-gray-200 rounded-r-md
                  outline-none transition-all duration-300
                  focus:border-primary hover:border-primary/60"
                required
              />
            </div>

            {/* Message */}
            <textarea
              name="message"
              placeholder="Your message"
              rows={4}
              className="w-full px-4 py-3 border border-gray-200 rounded-md
                outline-none transition-all duration-300
                focus:border-primary hover:border-primary/60
                resize-none"
              required
            />

            {/* Updated Submit Button with brand color */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 px-6 bg-primary hover:bg-primary/90
                rounded-md text-white font-medium flex items-center justify-center gap-2
                transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : (
                <>
                  Send message
                  <FiSend className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </motion.button>

            {/* Success Message */}
            {submitStatus === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-green-50 border border-green-200 rounded-md text-green-600 text-center"
              >
                Message sent successfully! We'll get back to you soon.
              </motion.div>
            )}

            {/* Error Message */}
            {submitStatus === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-50 border border-red-200 rounded-md text-red-600 text-center"
              >
                Failed to send message. Please try again later.
              </motion.div>
            )}
          </form>

          {/* Map */}
          {!hideMap && (
            <div className="h-[400px] rounded-xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d741.6973903315609!2d55.37394094561603!3d25.112709136908546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f659b0f5fc41b%3A0x22f4dcce425ba367!2sChef%20Irina%27s%20Kitchen!5e0!3m2!1sen!2sae!4v1774606953845!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
} 