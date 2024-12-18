import Hero from './sections/Hero'
import About from './sections/About'
import Menu from './sections/Menu'
import Services from './sections/Services'
import Taste from './sections/Taste'
import ContactSection from './components/ContactSection'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Menu />
      <Services />
      <Taste />
      <ContactSection showHeader={true} hideMap={false} />
    </main>
  )
}
