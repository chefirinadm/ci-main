import Image from 'next/image'
import Link from 'next/link'

const menuCategories = [
  {
    name: 'Main Course',
    image: '/images/menu/main-course.jpg',
    items: [
      {
        name: 'Grilled Salmon',
        description: 'Fresh Atlantic salmon with herbs and lemon',
        price: '120 AED'
      },
      {
        name: 'Arabic Mixed Grill',
        description: 'Selection of grilled meats with oriental rice',
        price: '150 AED'
      }
    ]
  },
  {
    name: 'Appetizers',
    image: '/images/menu/appetizers.jpg',
    items: [
      {
        name: 'Hummus Platter',
        description: 'Creamy hummus with olive oil and pine nuts',
        price: '45 AED'
      },
      {
        name: 'Fattoush Salad',
        description: 'Fresh vegetables with sumac and pomegranate',
        price: '40 AED'
      }
    ]
  }
]

export default function Menu() {
  return (
    <section id="menu" className="py-20 bg-[#F8F8F8]">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-orange-500 font-semibold">Our Menu</span>
          <h2 className="text-4xl font-bold text-[#1E1E4B] mt-2 mb-4">
            Discover Our Culinary Journey
          </h2>
          <p className="text-gray-600">
            Experience a fusion of flavors from around the world, crafted with passion 
            and served with elegance.
          </p>
        </div>

        {/* Menu Categories */}
        <div className="grid md:grid-cols-2 gap-8">
          {menuCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
              {/* Category Image */}
              <div className="relative h-64">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <h3 className="absolute bottom-6 left-6 text-2xl font-bold text-white">
                  {category.name}
                </h3>
              </div>

              {/* Menu Items */}
              <div className="p-6 space-y-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-semibold text-[#1E1E4B]">
                        {item.name}
                      </h4>
                      <p className="text-gray-600 text-sm mt-1">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-orange-500 font-semibold whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu Button */}
        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-[#1E1E4B] text-white px-8 py-3 rounded-lg hover:bg-[#2a2a5e] transition-colors"
          >
            View Full Menu
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4.16666 10H15.8333" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M10.8333 5L15.8333 10L10.8333 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
} 