"use client"

export default function AboutPreview() {
  return (
    <section className="py-20 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl">
              <img
                // src="/images/design-mode/%7B3D25E1CE-2B3A-454D-93D0-3C0500ED9C8A%7D.png"
                src="/indian-bridal-photoshoot-makeup.jpg"
                alt="Luxury Salon Interior"
                className="w-full h-[600px] object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-[#8B4B6B] font-medium text-sm tracking-wider uppercase">ABOUT KLAAVEE</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#8B4B6B]">Luxury Salon </h2>
            </div>

            <div className="space-y-6 text-gray-600">
              <p className="text-lg leading-relaxed">
                Welcome to Klaavee, your destination for premium beauty and wellness solutions. We believe in enhancing
                your natural beauty with advanced treatments and personalized care. Our expert professionals are
                committed to delivering exceptional services using state-of-the-art techniques and the finest products.
                Whether you're looking for skincare, laser treatments, or transformative beauty services, Klaavee
                ensures a luxurious and rejuvenating experience.
              </p>

              <div className="space-y-3">
                <p className="font-medium text-gray-700">The hair cutting and styling with 10 years of experience.</p>
                <p className="font-medium text-gray-700">Update the latest technology and tendency in the world.</p>
                <p className="font-medium text-gray-700">Using the best products from the top providers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
