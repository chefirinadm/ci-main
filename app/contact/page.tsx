'use client'
import Link from 'next/link'
import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { CartIcon, IMG, NavItems, ORDER_LINK, SiteFooter, fontVars } from '../home/SiteChrome'
import '../home/home.css'
import './contact.css'

const MAP_LINK = 'https://www.google.com/maps/place/?q=place_id:ChIJH8RfD5tlXz4RZ6NbQs7c9CI'
const MAP_EMBED = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d741.6973903315609!2d55.37394094561603!3d25.112709136908546!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f659b0f5fc41b%3A0x22f4dcce425ba367!2sChef%20Irina%27s%20Kitchen!5e0!3m2!1sen!2sae!4v1774606953845!5m2!1sen!2sae'

const subjects = ['Event Catering', 'Private Chef', 'Food Delivery', 'Corporate Catering', 'Business Lunch', 'Meeting', 'Other']

const icons = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" fill="currentColor" />,
  mail: <path d="M3 6h18v12H3zM3 7l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />,
  pin: <path d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.800 12 21 12 21z M12 12a2.500 2.500 0 100-5 2.500 2.500 0 000 5z" fill="currentColor" fillRule="evenodd" />,
  clock: <path d="M12 7v5l3.500 2M12 3a9 9 0 100 18 9 9 0 000-18z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />,
}

const contactInfo = [
  { icon: icons.phone, title: 'Phone Number', lines: ['+971 50 116 3782'], href: 'tel:+971501163782' },
  { icon: icons.mail, title: 'Email Address', lines: ['info@chefirinauae.com'], href: 'mailto:info@chefirinauae.com' },
  { icon: icons.pin, title: 'Location', lines: ["Chef Irina's Kitchen", 'Dubai, UAE'], href: MAP_LINK },
  { icon: icons.clock, title: 'Working Hours', lines: ['Mon - Sun: 11:00 AM - 11:00 PM'] },
]

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    try {
      const res = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${data.get('firstName')} ${data.get('lastName')}`,
          email: data.get('email'),
          subject: data.get('subject') || 'General Inquiry',
          message: `\nPhone: ${data.get('phone')}\nMessage: ${data.get('message')}\n      `,
        }),
      })
      const result = await res.json()
      if (!result.success) throw new Error(result.error || 'Failed to send message')
      form.reset()
      setStatus('success')
    } catch (error) {
      console.error('Error sending message:', error)
      setStatus('error')
    }
  }

  return (
    <form id="form" className="form-card" onSubmit={submit}>
      <div className="field-row">
        <input type="text" name="firstName" placeholder="First Name" aria-label="First Name" required />
        <input type="text" name="lastName" placeholder="Last Name" aria-label="Last Name" required />
      </div>
      <div className="field-row">
        <select name="subject" aria-label="Subject" defaultValue="">
          <option value="" disabled>Select Subject</option>
          {subjects.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <input type="email" name="email" placeholder="Email address" aria-label="Email address" required />
      </div>
      <div className="phone-row">
        <span className="dial" aria-hidden="true">🇦🇪 +971</span>
        <input type="tel" name="phone" placeholder="Phone number" aria-label="Phone number (UAE +971)" required />
      </div>
      <textarea name="message" placeholder="Your message" aria-label="Your message" rows={4} required />
      <button className="btn btn-solid send" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : (
          <>
            Send message
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l18-8-8 18-2.500-7.500z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
          </>
        )}
      </button>
      {status === 'success' && <p className="notice ok" role="status">Message sent successfully! We&apos;ll get back to you soon.</p>}
      {status === 'error' && <p className="notice bad" role="alert">Failed to send message. Please try again later.</p>}
    </form>
  )
}

export default function Contact() {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <main>
      <div className={`ci-home contact ${fontVars}`}>
        <header className="hero" id="top">
          <div className="hero-photo" aria-hidden="true" />
          <nav className={navOpen ? 'nav open' : 'nav'}>
            <Link className="logo" href="/" aria-label="Chef Irina home"><img src={`${IMG}/logo.png`} alt="Chef Irina – Feed Everyone, Est. 2023" /></Link>
            <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>{navOpen ? <FaTimes /> : <FaBars />}</button>
            <ul className="nav-links" onClick={() => setNavOpen(false)}><NavItems page="contact" /></ul>
            <a className="btn btn-solid nav-cta" {...ORDER_LINK}><CartIcon />Order Online</a>
          </nav>

          <div className="hero-copy">
            <h1 className="mark">Contact Us</h1>
          </div>
        </header>

        <section className="touch">
          <div className="touch-head">
            <h2 className="mark">Get in Touch</h2>
            <p>Contact us to experience our menu, share your reviews, or inquire about our premium beef dishes</p>
          </div>
          <ul className="info-cards">
            {contactInfo.map(({ icon, title, lines, href }) => {
              const external = href?.startsWith('http')
              const body = (
                <>
                  <span className="info-icon"><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></span>
                  <h3>{title}</h3>
                  {lines.map(line => <span className="line" key={line}>{line}</span>)}
                </>
              )
              return (
                <li key={title}>
                  {href
                    ? <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{body}</a>
                    : <div className="info-static">{body}</div>}
                </li>
              )
            })}
          </ul>
        </section>

        <section className="reach">
          <ContactForm />
          <div className="map-card">
            <iframe src={MAP_EMBED} title="Chef Irina's Kitchen on Google Maps" loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>

        <SiteFooter page="contact" />
      </div>
    </main>
  )
}
