import Link from 'next/link'
import { Arvo, League_Spartan } from 'next/font/google'

const spartan = League_Spartan({ subsets: ['latin'], variable: '--font-spartan', display: 'swap' })
const arvo = Arvo({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-arvo', display: 'swap' })

export const fontVars = `${spartan.variable} ${arvo.variable}`
export const IMG = '/home/img'
export const ORDER_LINK = { href: 'https://order.chefirina.kitchen/', target: '_blank', rel: 'noopener noreferrer' }
export const CartIcon = () => (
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

/** `page` is where the menu is shown: it marks the current link and sets where the links point */
export function NavItems({ page }: { page: 'home' | 'career' | 'about' | 'contact' | 'footer' }) {
  const onHome = page === 'home' || page === 'footer'
  return (
    <>
      <li>{onHome ? <a className={page === 'home' ? 'active' : undefined} href="#top">Home</a> : <Link href="/">Home</Link>}</li>
      <li><a {...ORDER_LINK}>Menu <Chevron /></a></li>
      <li>{onHome ? <a href="#story">Our Story</a> : <Link className={page === 'about' ? 'active' : undefined} href="/about">About</Link>}</li>
      <li><Link className={page === 'career' ? 'active' : undefined} href="/career">Career</Link></li>
      <li><Link className={page === 'contact' ? 'active' : undefined} href="/contact">Contact</Link></li>
    </>
  )
}

export function SiteFooter({ page }: { page: 'home' | 'career' | 'about' | 'contact' }) {
  return (
      <footer className="footer" id="contact">
        <a className="logo" href="#top"><img src={`${IMG}/logo.png`} alt="Chef Irina" /></a>
        <ul className="f-links">
          <NavItems page={page === 'home' ? 'footer' : page} />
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
  )
}
