import RestaurantGuruBadge from '../components/RestaurantGuruBadge'
import { IMG } from './SiteChrome'

// [file, name, rating, style]
const aggregators: [string, string, string, React.CSSProperties][] = [
  ['agg-careem.svg', 'Careem', '4.8', { height: 22 }],
  ['agg-talabat.svg', 'Talabat', '4.5', { height: 26 }],
  ['agg-deliveroo.svg', 'Deliveroo', '4.8', { height: 28 }],
  ['agg-noonfood.png', 'Noon Food', '4.4', { width: 118, height: 'auto' }],
]

const services = [
  ['Restaurant', 'Dining', 'M4 24h24M6 24a10 10 0 0120 0M16 11V8M13 8h6M3 28h26'],
  ['Event', 'Catering', 'M12.5 9a3.5 3.5 0 107 0a3.5 3.5 0 10-7 0M4.5 14a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M22.5 14a2.5 2.5 0 105 0a2.5 2.5 0 10-5 0M9 26c0-5 3-8 7-8s7 3 7 8zM2 24c0-3 2-5 5-5M30 24c0-3-2-5-5-5'],
  ['Food', 'Delivery', 'M7 10h18l-1.5 18h-15zM11 10a5 5 0 0110 0M13 19l2 2 4-4'],
  ['Private', 'Chef', 'M9 14a5 5 0 013-9 5 5 0 018 0 5 5 0 013 9v5H9zM9 19v8h14v-8M9 23h14'],
]

/** Awards, delivery apps and services; styled by home.css inside .ci-home */
export default function TrustSection() {
  return (
        <section className="trust" id="services">
          <div className="trust-col">
            <h2>Awards</h2>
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
  )
}
