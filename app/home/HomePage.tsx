'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Arvo, League_Spartan } from 'next/font/google'
import useMenuRedirect from '../hooks/useMenuRedirect'
import RedirectModal from '../components/RedirectModal'
import RestaurantGuruBadge from '../components/RestaurantGuruBadge'
import ContactSection from '../components/ContactSection'
import './home.css'

const spartan = League_Spartan({ subsets: ['latin'], variable: '--font-spartan', display: 'swap' })
const arvo = Arvo({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-arvo', display: 'swap' })

const IMG = '/home/img'
const VID = '/home/videos'
const whatsapp = (text: string) => `https://wa.me/971501163782?text=${encodeURIComponent(text)}`
const ORDER_URL = 'https://order.chefirina.kitchen/'
const BOOK = whatsapp("Hi Chef Irina, I'd like to book catering.")
const ORDER = whatsapp("Hi Chef Irina, I'd like to place an order.")

const headlines = [
  ['A Taste Worth', 'Coming Back For'],
  ['Traditional', 'Slavic Cuisine'],
  ['Fresh', 'Mediterranean Cuisine'],
  ['Authentic', 'Central Asian Cuisine'],
  ['Modern', 'Japanese Cuisine'],
]

// [video file, poster, title, caption, alt text]
const videos = [
  ['our-story', 'p1', 'Kitchen Moments', 'Behind the pass', 'Chef garnishing a dish with fresh herbs'],
  ['signature-dishes', 'signature-poster', 'Signature Dishes', 'Fire and flavour', 'Vegetables tossed in a flaming wok'],
  ['uzbek-plov', 'uzbek-plov', 'Uzbek Plov', 'Meat, carrots and rice', 'Plov being served onto a plate'],
  ['dynamite-shrimp', 'dynamite-shrimp', 'Dynamite Shrimp', 'Crispy and saucy', 'Sauce poured over crispy shrimp'],
  ['home-cured-fish', 'home-cured-fish', 'Home-Cured Fish', 'Dill, lemon and pepper', 'Lemon squeezed over fish with dill'],
  ['easy-dessert', 'easy-dessert', 'Easy Dessert', 'Quick banana and nut cups', 'Banana dessert cups topped with berries'],
  ['new-year', 'new-year', 'New Year Table', 'A festive feast', 'Festive dishes on a New Year table'],
  ['feed-everyone', 'feed-everyone', 'Feed Everyone', 'Chef Irina, est. 2023', 'Chef Irina logo'],
]

const flavours = {
  left: [
    ['slavic', 'Slavic Flavours', 'Dumplings, soups and more.'],
    ['central', 'Central Asian Flavours', 'Uzbek pilaf, grilled meats and more.'],
  ],
  right: [
    ['japan', 'Japanese Flavours', 'Sushi, fresh and delicate.'],
    ['med', 'Mediterranean Flavours', 'Grilled dishes and fresh ingredients.'],
  ],
}

// [image, category, name, alt text]
const menu = [
  ['menu-pilaf', 'Uzbek', 'Uzbek Pilaf', 'Uzbek pilaf with beef and chickpeas'],
  ['menu-buckwheat', 'Slavic', 'Buckwheat & Cutlets', 'Chicken cutlets with buckwheat'],
  ['menu-wings', 'Grill', 'Chicken Wings', 'Grilled chicken wings on bread'],
  ['menu-lamb', 'Grill', 'Lamb Chops', 'Grilled lamb chops with vegetables'],
  ['menu-salad', 'Salads', 'Caesar Salad', 'Chicken Caesar salad'],
  ['menu-sushi', 'Japanese', 'Sushi Rolls', 'Sushi rolls on a black plate'],
]

const signature = [
  ['dish-cabbage', 'Cabbage Rolls'],
  ['dish-tabaka', 'Chicken Tabaka'],
  ['dish-pilaf', 'Uzbek Pilaf'],
  ['dish-mixgrill', 'Mix Grill'],
  ['dish-salmon', 'Grilled Salmon'],
  ['dish-shrimp', 'Dynamite Shrimp'],
]

// [file, name, rating, style]
const aggregators: [string, string, string, React.CSSProperties][] = [
  ['agg-careem.svg', 'Careem', '4.8', { height: 22 }],
  ['agg-talabat.svg', 'Talabat', '4.5', { height: 26 }],
  ['agg-deliveroo.svg', 'Deliveroo', '4.8', { height: 28 }],
  ['agg-noonfood.png', 'Noon Food', '4.4', { width: 118, height: 'auto' }],
]

const services = [
  ['Restaurant', 'Dining', 'M4 24h24M6 24a10 10 0 0120 0M16 11V8M13 8h6M3 28h26'],
  ['Food', 'Delivery', 'M7 10h18l-1.5 18h-15zM11 10a5 5 0 0110 0M13 19l2 2 4-4'],
  ['Event', 'Catering', 'M12.5 9a3.5 3.5 0 107 0a3.5 3.5 0 10-7 0M4.5 14a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M22.5 14a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M9 26c0-5 3-8 7-8s7 3 7 8zM2 24c0-3 2-5 5-5M30 24c0-3-2-5-5-5'],
  ['Private', 'Chef', 'M9 14a5 5 0 013-9 5 5 0 018 0 5 5 0 013 9v5H9zM9 19v8h14v-8M9 23h14'],
]

const CartIcon = () => (
  <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 4h2l2.4 11h10.2L20 7H6.2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9" cy="19.5" r="1.5" fill="currentColor" />
    <circle cx="17" cy="19.5" r="1.5" fill="currentColor" />
  </svg>
)

const Chevron = () => (
  <svg width="8" height="8" viewBox="0 0 10 10" aria-hidden="true">
    <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

function NavItems({ active, onOrder }: { active?: boolean; onOrder: React.MouseEventHandler }) {
  return (
    <>
      <li><a className={active ? 'active' : undefined} href="#top">Home</a></li>
      <li><a href={ORDER_URL} onClick={onOrder}>Menu <Chevron /></a></li>
      <li><a href="#story">Our Story</a></li>
      <li><Link href="/career">Career</Link></li>
      <li><Link href="/contact">Contact</Link></li>
    </>
  )
}

/** Header "Order Online": the cart drives across and each letter hops up to let it pass */
function CartButton({ onOrder }: { onOrder: React.MouseEventHandler }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const label = 'Order Online'

  useEffect(() => {
    const button = ref.current
    if (!button || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cart = button.querySelector<SVGElement>('.ico')!
    const letters = Array.from(button.querySelectorAll<HTMLElement>('.ch'))
    const speed = 95
    const rest = 1.3 // px per second, pause in seconds
    let dx = 0
    let frame = 0
    const tick = (ms: number) => {
      const width = button.offsetWidth
      const box = cart.getBoundingClientRect()
      const home = box.left - button.getBoundingClientRect().left - dx
      const out = width - home
      const back = home + box.width
      const t = (ms / 1000) % ((out + back) / speed + rest)
      const run = (t - rest) * speed
      dx = t > rest ? (run < out ? run : run - out - back) : 0
      cart.style.transform = `translate(${dx}px,${dx ? 3 : 0}px)`
      const mid = home + dx + box.width / 2
      letters.forEach((el) => {
        const at = el.offsetLeft - button.clientLeft + el.offsetWidth / 2
        let k = Math.min(1, Math.max(0, (24 - Math.abs(at - mid)) / 13))
        k = k * k * (3 - 2 * k)
        el.style.transform = dx ? `translateY(${-14 * k}px)` : ''
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <a ref={ref} className="btn btn-solid cart-run" href={ORDER_URL} onClick={onOrder} aria-label={label}>
      <CartIcon />
      <span aria-hidden="true">
        {Array.from(label).map((c, i) => (
          <span className="ch" key={i}>{c === ' ' ? ' ' : c}</span>
        ))}
      </span>
    </a>
  )
}

export default function HomePage() {
  const root = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [navOpen, setNavOpen] = useState(false)
  const [headline, setHeadline] = useState(0)
  const [perPage, setPerPage] = useState(menu.length)
  const [page, setPage] = useState(0)
  const [playing, setPlaying] = useState<string | null>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const { showRedirectModal, setShowRedirectModal, handleMenuClick } = useMenuRedirect()

  // Header title: show each line in turn
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.hidden) setHeadline((i) => (i + 1) % headlines.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  // Explore Our Food: cards keep one size, so wider screens fit more per page
  useEffect(() => {
    const fit = () => {
      const el = grid.current
      const card = el?.querySelector<HTMLElement>('.menu-item:not([hidden])')
      if (!el || !card) return
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0
      const width = card.offsetWidth || 220
      setPerPage(Math.max(1, Math.min(menu.length, Math.floor((el.clientWidth + gap) / (width + gap) + 0.02))))
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  // Card and story videos keep looping; some phones only allow this after the first touch
  useEffect(() => {
    const list = Array.from(root.current?.querySelectorAll<HTMLVideoElement>('.video video, .story-video video') ?? [])
    const play = () => list.forEach((v) => {
      v.muted = true
      if (v.paused) v.play().catch(() => {})
      else v.classList.add('on')
    })
    const show = (e: Event) => (e.target as HTMLVideoElement).classList.add('on')
    list.forEach((v) => v.addEventListener('playing', show))
    play()
    document.addEventListener('visibilitychange', play)
    document.addEventListener('pointerdown', play)
    return () => {
      list.forEach((v) => v.removeEventListener('playing', show))
      document.removeEventListener('visibilitychange', play)
      document.removeEventListener('pointerdown', play)
    }
  }, [])

  // Video popup: Escape closes it, and the page behind does not scroll
  useEffect(() => {
    if (!playing) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPlaying(null)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    closeButton.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
    }
  }, [playing])

  const open = (file: string) => {
    setVideoFailed(false)
    setPlaying(file)
  }

  const pages = Math.ceil(menu.length / perPage)
  const current = Math.min(page, pages - 1)
  const start = Math.min(current * perPage, menu.length - perPage) // last page is always full

  return (
    <>
    <div ref={root} className={`ci-home ${spartan.variable} ${arvo.variable}`}>
      <header className="hero">
        <div className="hero-photo" aria-hidden="true" />
        <nav className={navOpen ? 'nav open' : 'nav'}>
          <a className="logo" href="#top" aria-label="Chef Irina home"><img src={`${IMG}/logo.png`} alt="Chef Irina – Feed Everyone, Est. 2023" /></a>
          <button className="nav-toggle" aria-label="Toggle menu" aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}><span /><span /><span /></button>
          <ul className="nav-links" onClick={() => setNavOpen(false)}><NavItems active onOrder={handleMenuClick} /></ul>
          <a className="btn btn-solid nav-cta" href={ORDER_URL} onClick={handleMenuClick}><CartIcon />Order Online</a>
        </nav>

        <div className="hero-copy" id="top">
          <h1 className="rotator">
            {headlines.map(([first, second], i) => (
              <span key={second} className={i === headline ? 'on' : undefined}>{first}<br /><em>{second}</em></span>
            ))}
          </h1>
          <p>Authentic Slavic, Uzbek, Mediterranean and Japanese cuisine, crafted with love by Chef Irina.</p>
          <div className="hero-btns">
            <CartButton onOrder={handleMenuClick} />
            <a className="btn btn-outline" href={BOOK} target="_blank" rel="noopener">Book Catering <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </header>

      <main>
        <section className="section videos" id="videos">
          <h2 className="title"><span>A Little Taste of Our Kitchen</span></h2>
          <div className="video-wrap">
            <div className="video-grid">
              <div className="video-track">
                {/* listed twice so the slow right-to-left loop has no gap */}
                {[...videos, ...videos].map(([file, poster, title, caption, alt], i) => (
                  <figure
                    className="video"
                    key={i}
                    role="button"
                    tabIndex={i < videos.length ? 0 : -1}
                    aria-hidden={i < videos.length ? undefined : true}
                    aria-label={`Play video: ${title}`}
                    onClick={() => open(file)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        open(file)
                      }
                    }}
                  >
                    <img src={`${IMG}/${poster}.jpg`} alt={alt} />
                    <video src={`${VID}/card/${file}.mp4`} poster={`${IMG}/${poster}.jpg`} autoPlay muted loop playsInline preload="auto" />
                    <figcaption><span><strong>{title}</strong><small>{caption}</small></span><i className="play" /></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {playing && (
            <div
              className="vmodal"
              role="dialog"
              aria-modal="true"
              aria-label="Video player"
              onClick={(e) => (e.target as HTMLElement).tagName !== 'VIDEO' && setPlaying(null)}
            >
              <button ref={closeButton} className="vclose" aria-label="Close video">×</button>
              <div className="vbox">
                {videoFailed
                  ? <p className="vmsg">This video could not be played.</p>
                  : <video src={`${VID}/${playing}.mp4`} controls autoPlay playsInline loop onError={() => setVideoFailed(true)} />}
              </div>
            </div>
          )}
        </section>

        <section className="section tells">
          <h2 className="title"><span>Every Dish Tells a Story</span></h2>
          <p className="sub">Scroll and discover our culinary journey</p>
          <div className="tells-stage">
            <img className="plate" src={`${IMG}/plate-gzhel.jpg`} alt="An empty white plate garnished with tomatoes and basil" />
            {(['left', 'right'] as const).map((side) => (
              <ul className={`flav ${side}`} key={side}>
                {flavours[side].map(([image, title, text]) => (
                  <li key={image}><img src={`${IMG}/${image}.jpg`} alt="" /><div><h3>{title}</h3><p>{text}</p></div></li>
                ))}
              </ul>
            ))}
          </div>
        </section>

        <section className="section explore" id="food">
          <h2 className="title"><span>Explore Our Food</span></h2>
          <div className="menu-grid" ref={grid}>
            {menu.map(([image, category, name, alt], i) => (
              <article className="menu-item" key={image} hidden={i < start || i >= start + perPage}>
                <img src={`${IMG}/${image}.jpg`} alt={alt} /><small>{category}</small><h3>{name}</h3>
              </article>
            ))}
          </div>
          {pages > 1 && (
            <div className="pager" role="group" aria-label="Choose page of dishes">
              {Array.from({ length: pages }, (_, p) => (
                <button type="button" key={p} className={p === current ? 'on' : undefined} aria-label={`Show dishes page ${p + 1}`} onClick={() => setPage(p)} />
              ))}
            </div>
          )}
          <div className="menu-cta">
            <a className="btn btn-solid" href={ORDER_URL} onClick={handleMenuClick}><CartIcon />Order Online</a>
            <a className="btn btn-outline" href={BOOK} target="_blank" rel="noopener">Book Catering <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="section sig" id="order">
          <h2 className="title"><span>Chef Irina’s Signature Dishes</span></h2>
          <div className="sig-grid">
            {signature.map(([image, name]) => (
              <a className="dish" key={image} href={ORDER_URL} onClick={handleMenuClick}>
                <img src={`${IMG}/${image}.jpg`} alt={name} /><strong>{name}</strong><span>Order Now →</span>
              </a>
            ))}
          </div>
        </section>

        <section className="story" id="story">
          <div className="story-photo story-video">
            <video src={`${VID}/our-story-silent.mp4`} poster={`${VID}/our-story.jpg`} autoPlay muted loop playsInline preload="auto" disablePictureInPicture aria-label="Inside Chef Irina's kitchen" />
          </div>
          <div className="story-copy">
            <h2>Our Story</h2>
            <p>Chef Irina brings the warmth of home-cooked meals and the rich traditions of Slavic, Uzbek, Mediterranean and Japanese cuisines to Dubai.</p>
            <Link className="btn btn-solid" href="/about">Learn More <span aria-hidden="true">→</span></Link>
          </div>
        </section>

        <section className="trust" id="services">
          <div className="trust-col">
            <h2>Awards</h2>
            <ul className="awards">
              <li>
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <g fill="none" stroke="#c9a15a" strokeWidth="2" strokeLinecap="round">
                    <path d="M30 56C14 52 6 38 8 22M30 56c-9-3-14-10-14-19M8 22c4 0 7 2 8 6M16 37c3-1 6 0 8 3M11 30c-2 4-1 8 2 11" />
                    <path d="M34 56c16-4 24-18 22-34M34 56c9-3 14-10 14-19M56 22c-4 0-7 2-8 6M48 37c-3-1-6 0-8 3M53 30c2 4 1 8-2 11" />
                  </g>
                  <path d="M32 18l3.5 7.4 8 1-5.9 5.6 1.5 8L32 36l-7.1 4 1.5-8-5.9-5.6 8-1z" fill="#d9b26a" stroke="#c9a15a" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                <span>Best Restaurant<br />Dubai 2023</span>
              </li>
            </ul>
            <RestaurantGuruBadge />
          </div>
          <div className="trust-col mid">
            <h2>Online Aggregators</h2>
            <ul className="agg">
              {aggregators.map(([file, name, rating, style]) => (
                <li key={name}><span className="alogo"><img src={`${IMG}/${file}`} alt={name} style={style} /></span><span className="rate"><i>★</i> {rating}</span></li>
              ))}
            </ul>
          </div>
          <div className="trust-col">
            <h2>Our Services</h2>
            <ul className="services">
              {services.map(([first, second, d]) => (
                <li key={second}>
                  <svg viewBox="0 0 32 32" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {first}<br />{second}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="cta">
          <img className="cta-r" src={`${IMG}/cta-mixgrill.jpg`} alt="" />
          <div className="cta-copy">
            <h2>Good Food. Great Moments.</h2>
            <p>Make your next meal special.</p>
            <div className="cta-btns">
              <a className="btn btn-solid" href={ORDER_URL} onClick={handleMenuClick}><CartIcon />Order Online</a>
              <a className="btn btn-light" href={BOOK} target="_blank" rel="noopener">
                <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 3a9 9 0 00-7.8 13.5L3 21l4.7-1.2A9 9 0 1012 3z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M8.5 8.5c0 3.5 3.5 7 7 7l1.3-1.6-2.3-1.1-1 .9a5 5 0 01-2.2-2.2l.9-1-1.1-2.3z" fill="currentColor" />
                </svg>
                Book Catering
              </a>
            </div>
          </div>
        </section>
      </main>
      </div>

      {/* Outside .ci-home, so the sample's styles do not change the form */}
      <ContactSection />

      <div className={`ci-home ${spartan.variable} ${arvo.variable}`}>
      <footer className="footer" id="contact">
        <a className="logo" href="#top"><img src={`${IMG}/logo.png`} alt="Chef Irina" /></a>
        <ul className="f-links">
          <NavItems onOrder={handleMenuClick} />
          <li><Link href="/privacy">Privacy</Link></li>
          <li><Link href="/terms">Terms</Link></li>
        </ul>
        <div className="f-contact">
          <a href="tel:+971501163782"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" fill="currentColor" /></svg>+971 50 116 3782</a>
          <a href="mailto:info@chefirinauae.com"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>info@chefirinauae.com</a>
        </div>
        <div className="social">
          <a href="https://www.instagram.com/chefirinarestaurant" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="16.8" cy="7.2" r="1.1" fill="#fff" /></svg></a>
          <a href="https://www.facebook.com/chefirinarestaurantae" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.6 1.7-1.6H17V3.5c-.4-.1-1.3-.2-2.3-.2-2.5 0-4 1.5-4 4.2v2.3H8V13h2.7v8z" fill="#fff" /></svg></a>
          <a href="https://www.tiktok.com/@chefirina" target="_blank" rel="noopener" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M14 4v10.5a3 3 0 11-3-3M14 4c.3 2.500 1.8 4 4.2 4.2" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg></a>
        </div>
      </footer>

      <a className="wa-float" href={ORDER} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.040 3C8.850 3 3.020 8.830 3.020 16.010c0 2.290.60 4.530 1.740 6.500L3 29l6.640-1.740a13 13 0 006.390 1.630h.01c7.180 0 13.010-5.830 13.010-13.010C29.050 8.830 23.220 3 16.040 3zm0 23.700h-.01a10.700 10.700 0 01-5.450-1.490l-.39-.23-3.940 1.030 1.050-3.840-.25-.4a10.700 10.700 0 01-1.640-5.760c0-5.900 4.800-10.700 10.710-10.700 2.860 0 5.540 1.110 7.560 3.140a10.640 10.640 0 013.130 7.570c0 5.900-4.800 10.700-10.770 10.700zm5.870-8.010c-.32-.16-1.900-.94-2.200-1.050-.29-.11-.51-.16-.72.160-.21.320-.83 1.050-1.020 1.260-.19.210-.37.240-.69.080-.32-.16-1.360-.5-2.590-1.600-.96-.85-1.600-1.910-1.790-2.230-.19-.32-.02-.5.140-.66.140-.14.320-.37.480-.56.160-.19.210-.32.320-.53.110-.21.050-.4-.03-.56-.08-.16-.72-1.730-.99-2.370-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.080-.85.400-.29.320-1.120 1.090-1.120 2.660s1.150 3.090 1.310 3.300c.16.210 2.260 3.450 5.470 4.840.76.330 1.360.53 1.830.68.770.24 1.470.21 2.020.13.620-.09 1.900-.78 2.170-1.530.27-.75.27-1.390.19-1.530-.08-.13-.29-.21-.61-.37z" /></svg>
      </a>

      </div>

      <RedirectModal isOpen={showRedirectModal} onClose={() => setShowRedirectModal(false)} />
    </>
  )
}
