'use client'
import PageBanner from '../components/PageBanner'
import InPageSection from '../components/InPageSection'
import CarouselSection from '../components/CarouselSection'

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

      {/* Carousel Section */}
      <CarouselSection
        title="Discover Our Signature Dishes"
        description="Experience the authentic taste of Russian cuisine with our carefully crafted dishes, where tradition meets innovation"
        button={{
          text: "View our menu",
          href: "/menu"
        }}
      />

      {/* First Section - Image Right */}
      <InPageSection
        title="Traditional Russian Cuisine"
        description={[
          "Experience authentic Russian flavors crafted with passion and expertise. Our menu features time-honored recipes passed down through generations, each dish telling its own unique story of Russian culinary heritage."
        ]}
        image="/images/food/04_ChickenKiev.JPG"
        imagePosition="left"
        className="bg-gray-50"
      />

      {/* Third Section - Image Right */}
      <InPageSection
        title="Exquisite Dining Experience"
        description={[
          "Immerse yourself in an atmosphere where every detail has been carefully curated to enhance your dining experience. From our warm hospitality to our elegant presentation, we ensure every visit is memorable."
        ]}
        image="/images/food/02_Crapes_With_Beef_Tounge&creamy_Mushroom_3pcs.jpeg"
        imagePosition="left"
      />

      {/* Fourth Section - Image Left */}
      <InPageSection
        title="Culinary Excellence"
        description={[
          "Our commitment to quality is reflected in every dish we serve. Using only the finest ingredients and traditional cooking methods, our expert chefs create masterpieces that delight both the palate and the eye."
        ]}
        image="/images/food/15_Olive_Salad.JPG"
        imagePosition="left"
        className="bg-gray-50"
        button={{
          text: "Contact us",
          href: "/contact"
        }}
      />
    </main>
  )
} 