'use client'
import PageBanner from '../components/PageBanner'
import InPageSection from '../components/InPageSection'

export default function About() {
  return (
    <main>
      <PageBanner
        title="About Us"
        image="/images/07_MixGrill.JPG"
        hideOverlay={true}
        hideText={true}
      />

      {/* First Section - Centered */}
      <InPageSection
        title="Unleash your tast adventure at chef irina restaurant"
        description={[
          "Prepare for an unforgettable exploration of global cuisine at Chef Irina Restaurant LLC. Positioned at the pulsating core of Al Barsha South 3, Dubai, we are committed to transporting our patrons on an exciting and diverse culinary journey that bridges continents right from their tables."
        ]}
        button={{
          text: "View our menu",
          href: "/menu"
        }}
        className="text-center"
        fullWidth={true}
      />
    </main>
  )
} 