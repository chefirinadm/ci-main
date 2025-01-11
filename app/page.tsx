'use client'
import Hero from './sections/Hero'
import About from './sections/About'
import Menu from './sections/Menu'
import Services from './sections/Services'
import Taste from './sections/Taste'
import ContactSection from './components/ContactSection'
import BestSellers from './sections/BestSellers'
import PlatformReviews from './sections/PlatformReviews'
import useMenuRedirect from './hooks/useMenuRedirect'
import RedirectModal from './components/RedirectModal'

export default function Home() {
  const { showRedirectModal, setShowRedirectModal } = useMenuRedirect()

  return (
    <main>
      <Hero />
      <About />
      <Menu />
      <BestSellers />
      <Services />
      <PlatformReviews />
      <Taste />
      <ContactSection showHeader={true} hideMap={false} />
      <RedirectModal 
        isOpen={showRedirectModal} 
        onClose={() => setShowRedirectModal(false)} 
      />
    </main>
  )
}
