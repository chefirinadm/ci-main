'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { GiCookingPot, GiSushis, GiDumpling } from 'react-icons/gi'
import { CartIcon, IMG, NavItems, ORDER_LINK, SiteFooter, fontVars } from '../home/SiteChrome'
import TrustSection from '../home/TrustSection'
import '../home/home.css'
import './about.css'

const ART = '/images/about/design'
const WHATSAPP = 'https://wa.me/971501163782'

const cuisines = [
  { Icon: GiDumpling, title: 'Slavic Comforts: Homely Embrace', text: 'Feel the homely embrace of Slavic comfort food as we guide you through the endearing hearths of Slavic homes. The star here is our delicious pierogi, with each dough pocket enveloping a delightful story of heritage and tradition. Allow our comforting Slavic flavors to transport you back in time, evoking a sense of nostalgia with each mouthful.' },
  { Icon: GiSushis, title: 'The subtlety of japan: Sushi spectacle', text: "Discover the nuanced artistry of Japan's culinary heritage with our finely crafted sushi. Each roll is a symphony of balance and perfection, combining fresh ingredients in an elegant showcase of taste and visual delight. Allow our sushi to guide you through Japan's rich gastronomic tapestry, each piece an embodiment of the profound respect for ingredients and technique." },
  { Icon: GiCookingPot, title: 'A serenade of central Asian flavours', text: 'We invite you to journey through the fabled Silk Road with our Central Asian specialties. Experience a sensory adventure with our succulent lamb skewers, their robust flavours narrating the captivating tales of ancient spice routes. Each mouthful is a delightful exploration of the vivid flavours and cultural richness that has traversed this historic trade route.' },
]

function Buttons() {
  return (
    <div className="about-btns">
      <a className="btn btn-solid" {...ORDER_LINK}><CartIcon />Order Now</a>
      <a className="btn btn-outline" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Book Catering <span aria-hidden="true">→</span></a>
    </div>
  )
}

const eventPhotos = [1, 2, 3].map(n => `/images/about/events/${n}.jpg`)

/* cross-fades through the photos in order, every 4 seconds */
function Slideshow() {
  const [current, setCurrent] = useState(0)
  useEffect(() => {
    const timer = setInterval(() => setCurrent(i => (i + 1) % eventPhotos.length), 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="shot slides">
      <div className="slides-view">
        {eventPhotos.map((src, i) => (
          <Image key={src} src={src} alt={`The Chef Irina team in the kitchen, photo ${i + 1} of ${eventPhotos.length}`} aria-hidden={i !== current} className={i === current ? 'on' : undefined} fill sizes="(max-width: 760px) 100vw, 420px" />
        ))}
      </div>
    </div>
  )
}

export default function About() {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <main>
      <div className={`ci-home about ${fontVars}`}>
        <header className="hero" id="top">
          <div className="hero-photo" aria-hidden="true" />
          <nav className={navOpen ? 'nav open' : 'nav'}>
            <Link className="logo" href="/" aria-label="Chef Irina home"><img src={`${IMG}/logo.png`} alt="Chef Irina – Feed Everyone, Est. 2023" /></Link>
            <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>{navOpen ? <FaTimes /> : <FaBars />}</button>
            <ul className="nav-links" onClick={() => setNavOpen(false)}><NavItems page="about" /></ul>
            <a className="btn btn-solid nav-cta" {...ORDER_LINK}><CartIcon />Order Online</a>
          </nav>

          <div className="hero-copy">
            <h1 className="mark">About Us</h1>
            <p>Chef Irina Restaurant<br />Feed Everyone, Est. 2023</p>
          </div>
        </header>

        <section className="story-block">
          <div className="split">
            <div className="split-copy">
              <h2 className="mark">Venture beyond the ordinary</h2>
              <p>{"Step inside the gastronomic universe of Chef Irina Restaurant, where each dish is a carefully crafted narrative of flavours, harmoniously blending the world's diverse culinary traditions. Our epicurean haven is not just a restaurant but a gateway into an intricate dance of tastes from various corners of the globe."}</p>
              <Buttons />
            </div>
            <div className="clips">
              {['about-kitchen', 'about-second'].map(name => (
                <div className="shot clip" key={name}><video src={`/videos/${name}.mp4`} autoPlay muted loop playsInline preload="auto" disablePictureInPicture aria-label="Video from Chef Irina restaurant" /></div>
              ))}
            </div>
          </div>
        </section>

        <section className="cuisines">
          <ul>
            {cuisines.map(({ Icon, title, text }) => (
              <li key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="events-block">
          <div className="split">
            <Slideshow />
            <div className="split-copy">
              <h2 className="mark">Celebratory cuisine: Your event, our culinary canvas</h2>
              <p>{'At Chef Irina Restaurant, we are passionate about turning your special occasions into unforgettable culinary spectacles. Be it a joyous birthday, a romantic wedding, intellectual corporate gatherings or intimate family dinners, we promise to create a bespoke gastronomic adventure that delights and impresses. Each of our carefully curated dishes is a testament to our passion for food and our dedication to making your events memorable.'}</p>
              <Buttons />
            </div>
          </div>
        </section>

        <section className="journey">
          <div className="journey-copy">
            <h2>Unleash your taste adventure at chef irina restaurant</h2>
            <p>Prepare for an unforgettable exploration of global cuisine at Chef Irina Restaurant LLC. Positioned at the pulsating core of Al Barsha South 3, Dubai, we are committed to transporting our patrons on an exciting and diverse culinary journey that bridges continents right from their tables.</p>
            <Buttons />
          </div>
        </section>

        <TrustSection />

        <SiteFooter page="about" />
      </div>
    </main>
  )
}
