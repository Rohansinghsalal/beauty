"use client"

export default function MovingTextScroller() {
  const scrollingTexts = [
    "Professional Beauty Treatments",
    "Expert Dermatology Services",
    "Luxury Spa Experience",
    "Advanced Laser Technology",
    "Certified Beauty Specialists",
    "Premium Skincare Solutions",
    "Personalized Beauty Care",
    "State-of-the-Art Facilities",
  ]

  return (
    <div className="bg-[#8B4B6B] py-4 overflow-hidden relative">
      <div className="flex animate-scroll-right whitespace-nowrap">
        {scrollingTexts.map((text, index) => (
          <span key={`first-${index}`} className="text-white text-lg font-medium mx-8 flex items-center">
            {text}
            <span className="mx-4 text-[#D4A574]">•</span>
          </span>
        ))}
        {scrollingTexts.map((text, index) => (
          <span key={`second-${index}`} className="text-white text-lg font-medium mx-8 flex items-center">
            {text}
            <span className="mx-4 text-[#D4A574]">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}
