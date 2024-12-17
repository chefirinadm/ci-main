import Image from 'next/image'

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <Image
                src="/images/restaurant-interior.jpg"
                alt="Restaurant Interior"
                fill
                className="object-cover"
              />
            </div>
            {/* Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl md:w-64">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <h4 className="text-3xl font-bold text-[#1E1E4B]">15+</h4>
                  <p className="text-gray-600 text-sm">Years Experience</p>
                </div>
                <div className="text-center">
                  <h4 className="text-3xl font-bold text-[#1E1E4B]">50+</h4>
                  <p className="text-gray-600 text-sm">Special Dishes</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <span className="text-orange-500 font-semibold">About Us</span>
            <h2 className="text-4xl font-bold text-[#1E1E4B]">
              Crafting Culinary Excellence Since 2008
            </h2>
            <p className="text-gray-600">
              Our journey began with a simple vision: to create a dining experience that 
              celebrates the rich tapestry of global cuisines while maintaining the warmth 
              of traditional hospitality.
            </p>
            
            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Image
                    src="/images/icons/chef-hat.svg"
                    alt="Expert Chefs"
                    width={24}
                    height={24}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1E1E4B]">Expert Chefs</h3>
                  <p className="text-gray-600 text-sm">
                    Internationally trained culinary experts
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-orange-100 p-3 rounded-xl">
                  <Image
                    src="/images/icons/quality.svg"
                    alt="Quality Food"
                    width={24}
                    height={24}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1E1E4B]">Quality Food</h3>
                  <p className="text-gray-600 text-sm">
                    Fresh ingredients, authentic recipes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
} 