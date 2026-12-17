'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import PlatformReviews from '../sections/PlatformReviews'
import { CartIcon, IMG, NavItems, ORDER_LINK, SiteFooter, fontVars } from '../home/SiteChrome'
import '../home/home.css'
import './about.css'

const WHATSAPP = 'https://wa.me/971501163782'

// title lines, text, picture
const stories = [
  {
    title: ['Venture beyond the ordinary'],
    text: "Step inside the gastronomic universe of Chef Irina Restaurant, where each dish is a carefully crafted narrative of flavours, harmoniously blending the world's diverse culinary traditions. Our epicurean haven is not just a restaurant but a gateway into an intricate dance of tastes from various corners of the globe.",
    image: '/images/food/about-section/01_Borsh_soup.jpg',
  },
  {
    title: ['Slavic Comforts:', 'Homely Embrace'],
    text: 'Feel the homely embrace of Slavic comfort food as we guide you through the endearing hearths of Slavic homes. The star here is our delicious pierogi, with each dough pocket enveloping a delightful story of heritage and tradition. Allow our comforting Slavic flavors to transport you back in time, evoking a sense of nostalgia with each mouthful.',
    image: '/images/about/Fried_Pelmeni.jpeg',
  },
  {
    title: ['The subtlety of japan:', 'Sushi spectacle'],
    text: "Discover the nuanced artistry of Japan's culinary heritage with our finely crafted sushi. Each roll is a symphony of balance and perfection, combining fresh ingredients in an elegant showcase of taste and visual delight. Allow our sushi to guide you through Japan's rich gastronomic tapestry, each piece an embodiment of the profound respect for ingredients and technique.",
    image: '/images/food/about-section/04_King_Prawns_Roll.jpg',
  },
  {
    title: ['A serenade of', 'central Asian flavours'],
    text: 'We invite you to journey through the fabled Silk Road with our Central Asian specialties. Experience a sensory adventure with our succulent lamb skewers, their robust flavours narrating the captivating tales of ancient spice routes. Each mouthful is a delightful exploration of the vivid flavours and cultural richness that has traversed this historic trade route.',
    image: '/images/food/09_UzbekPilaf.JPG',
  },
  {
    title: ['Celebratory cuisine:', 'Your event, our culinary canvas'],
    text: 'At Chef Irina Restaurant, we are passionate about turning your special occasions into unforgettable culinary spectacles. Be it a joyous birthday, a romantic wedding, intellectual corporate gatherings or intimate family dinners, we promise to create a bespoke gastronomic adventure that delights and impresses. Each of our carefully curated dishes is a testament to our passion for food and our dedication to making your events memorable.',
    image: '/images/services/private-events/private-3.webp',
  },
]

export default function About() {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <main>
      <div className={`ci-home about ${fontVars}`}>
        <header className="hero" id="top">
          <nav className={navOpen ? 'nav open' : 'nav'}>
            <Link className="logo" href="/" aria-label="Chef Irina home"><img src={`${IMG}/logo.png`} alt="Chef Irina – Feed Everyone, Est. 2023" /></Link>
            <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>{navOpen ? <FaTimes /> : <FaBars />}</button>
            <ul className="nav-links" onClick={() => setNavOpen(false)}><NavItems page="about" /></ul>
            <a className="btn btn-solid nav-cta" {...ORDER_LINK}><CartIcon />Order Online</a>
          </nav>

          <div className="banner">
            <Image src="/images/about/about.jpg" alt="Chef Irina Restaurant – Feed Everyone, est. 2023" width={6000} height={3375} sizes="(max-width: 1240px) 100vw, 1240px" priority />
          </div>

          <div className="intro">
            <h1 className="title"><span>Unleash your taste adventure at chef irina restaurant</span></h1>
            <p>Prepare for an unforgettable exploration of global cuisine at Chef Irina Restaurant LLC. Positioned at the pulsating core of Al Barsha South 3, Dubai, we are committed to transporting our patrons on an exciting and diverse culinary journey that bridges continents right from their tables.</p>
            <a className="btn btn-solid" {...ORDER_LINK}><CartIcon />Order Now</a>
          </div>
        </header>

        {stories.map((story) => (
          <section className="row" key={story.image}>
            <div className="row-inner">
              <div className="frame">
                <div className="photo"><Image src={story.image} alt={story.title.join(' ')} fill sizes="(max-width: 760px) 100vw, 560px" /></div>
              </div>
              <div className="row-copy">
                <h2>{story.title.map((line) => <span key={line}>{line} </span>)}</h2>
                <p>{story.text}</p>
                <div className="row-btns">
                  <a className="btn btn-solid" {...ORDER_LINK}><CartIcon />Order Now</a>
                  <a className="btn btn-outline" href={WHATSAPP} target="_blank" rel="noopener noreferrer">Book Catering <span aria-hidden="true">→</span></a>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* outside the wrapper so the reviews keep their own layout */}
      <div className={`about-reviews ${fontVars}`}>
        <PlatformReviews />
      </div>

      <div className={`ci-home about ${fontVars}`}>
        <SiteFooter page="about" />
      </div>
    </main>
  )
}
