// "use client"

// import { useState } from "react"
// import Link from "next/link"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { Sparkles, Scissors, Package as Massage, Palette, Heart, ArrowRight } from "lucide-react"

// const services = [
//   {
//     icon: Sparkles,
//     title: "Facial Treatments",
//     description: "Professional skincare treatments including deep cleansing, anti-aging, and hydrating facials",
//     image: "/professional-facial-treatment-in-luxury-spa.jpg",
//     features: ["Deep Cleansing", "Anti-Aging", "Hydrating Masks"],
//   },
//   {
//     icon: Scissors,
//     title: "Hair Styling",
//     description: "Expert hair cutting, coloring, and styling services for all hair types and occasions",
//     image: "/professional-hair-styling-in-modern-salon.jpg",
//     features: ["Cutting & Styling", "Hair Coloring", "Treatments"],
//   },
//   {
//     icon: Massage,
//     title: "Body Treatments",
//     description: "Relaxing and rejuvenating body treatments including massages and body wraps",
//     image: "/relaxing-body-massage-in-spa-environment.jpg",
//     features: ["Therapeutic Massage", "Body Wraps", "Aromatherapy"],
//   },
//   {
//     icon: Palette,
//     title: "Nail Care",
//     description: "Complete nail care services including manicures, pedicures, and nail art",
//     image: "/professional-nail-care-and-manicure-service.jpg",
//     features: ["Manicures", "Pedicures", "Nail Art"],
//   },
//   {
//     icon: Heart,
//     title: "Wellness Therapy",
//     description: "Holistic wellness treatments focusing on mind, body, and spirit rejuvenation",
//     image: "/wellness-therapy-and-meditation-in-spa.jpg",
//     features: ["Meditation", "Aromatherapy", "Stress Relief"],
//   },
// ]

// export default function ServicesOverview() {
//   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

//   return (
//     <section className="py-20 bg-gradient-secondary">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Premium Services</h2>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
//             Discover our comprehensive range of beauty and wellness services, each designed to enhance your natural
//             beauty and well-being
//           </p>
//         </div>

//         {/* Services Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
//           {services.map((service, index) => {
//             const Icon = service.icon
//             return (
//               <Card
//                 key={index}
//                 className={`group hover-lift cursor-pointer transition-all duration-300 ${
//                   hoveredIndex === index ? "scale-105" : ""
//                 }`}
//                 onMouseEnter={() => setHoveredIndex(index)}
//                 onMouseLeave={() => setHoveredIndex(null)}
//               >
//                 <CardContent className="p-0">
//                   <div className="relative overflow-hidden rounded-t-lg">
//                     <img
//                       src={service.image || "/placeholder.svg"}
//                       alt={service.title}
//                       className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
//                     />
//                     <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
//                     <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
//                       <Icon className="w-6 h-6 text-primary" />
//                     </div>
//                   </div>
//                   <div className="p-6">
//                     <h3 className="font-semibold text-xl mb-3 text-foreground">{service.title}</h3>
//                     <p className="text-muted-foreground mb-4 text-pretty">{service.description}</p>
//                     <ul className="space-y-1 mb-4">
//                       {service.features.map((feature, idx) => (
//                         <li key={idx} className="text-sm text-muted-foreground flex items-center space-x-2">
//                           <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
//                           <span>{feature}</span>
//                         </li>
//                       ))}
//                     </ul>
//                     <Button
//                       variant="outline"
//                       className="w-full group-hover:bg-primary group-hover:text-white transition-colors duration-300 bg-transparent"
//                     >
//                       Learn More
//                       <ArrowRight className="w-4 h-4 ml-2" />
//                     </Button>
//                   </div>
//                 </CardContent>
//               </Card>
//             )
//           })}
//         </div>

//         {/* CTA */}
//         <div className="text-center">
//           <Link href="/services">
//             <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-4">
//               View All Services
//               <ArrowRight className="w-5 h-5 ml-2" />
//             </Button>
//           </Link>
//         </div>
//       </div>
//     </section>
//   )
// }

// "use client"

// import { useState, useEffect, useRef } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"
// import { Sparkles, Scissors, Hand, Palette, Heart, ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

// const services = [
//   {
//     icon: Sparkles,
//     title: "Facial Treatments",
//     image: "/professional-facial-treatment-in-luxury-spa.jpg",
//     count: "12+ Services",
//   },
//   {
//     icon: Scissors,
//     title: "Hair Styling",
//     image: "/professional-hair-styling-in-modern-salon.jpg",
//     count: "15+ Services",
//   },
//   {
//     icon: Hand,
//     title: "Body Treatments",
//     image: "/relaxing-body-massage-in-spa-environment.jpg",
//     count: "10+ Services",
//   },
//   {
//     icon: Palette,
//     title: "Nail Care",
//     image: "/professional-nail-care-and-manicure-service.jpg",
//     count: "8+ Services",
//   },
//   {
//     icon: Heart,
//     title: "Wellness Therapy",
//     image: "/wellness-therapy-and-meditation-in-spa.jpg",
//     count: "6+ Services",
//   },
// ]

// export default function ServicesOverview() {
//   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
//   const [currentIndex, setCurrentIndex] = useState(0)
//   const [isAutoPlay, setIsAutoPlay] = useState(true)
//   const scrollContainerRef = useRef<HTMLDivElement>(null)

//   // Auto-scroll effect
//   useEffect(() => {
//     if (!isAutoPlay) return

//     const interval = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % services.length)
//     }, 3000)

//     return () => clearInterval(interval)
//   }, [isAutoPlay])

//   // Smooth scroll to current index
//   useEffect(() => {
//     if (scrollContainerRef.current) {
//       const cardWidth = scrollContainerRef.current.offsetWidth / 3
//       scrollContainerRef.current.scrollTo({
//         left: currentIndex * cardWidth,
//         behavior: 'smooth'
//       })
//     }
//   }, [currentIndex])

//   const goToNext = () => {
//     setCurrentIndex((prev) => (prev + 1) % services.length)
//     setIsAutoPlay(false)
//   }

//   const goToPrevious = () => {
//     setCurrentIndex((prev) => (prev - 1 + services.length) % services.length)
//     setIsAutoPlay(false)
//   }

//   const goToSlide = (index: number) => {
//     setCurrentIndex(index)
//     setIsAutoPlay(false)
//   }

//   return (
//     <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
//             <span className="text-primary font-semibold text-sm">PREMIUM SERVICES</span>
//           </div>
//           <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Transform Your Beauty Journey</h2>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
//             Experience luxury treatments crafted by expert professionals using premium products
//           </p>
//         </div>

//         {/* Carousel Container */}
//         <div className="relative mb-12">
//           {/* Navigation Buttons */}
//           <button
//             onClick={goToPrevious}
//             className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 -ml-4"
//             aria-label="Previous service"
//           >
//             <ChevronLeft className="w-6 h-6 text-gray-800" />
//           </button>
          
//           <button
//             onClick={goToNext}
//             className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 -mr-4"
//             aria-label="Next service"
//           >
//             <ChevronRight className="w-6 h-6 text-gray-800" />
//           </button>

//           {/* Auto-play toggle */}
//           <button
//             onClick={() => setIsAutoPlay(!isAutoPlay)}
//             className="absolute top-4 right-4 z-20 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300"
//             aria-label={isAutoPlay ? "Pause auto-play" : "Start auto-play"}
//           >
//             {isAutoPlay ? <Pause className="w-4 h-4 text-gray-800" /> : <Play className="w-4 h-4 text-gray-800" />}
//           </button>

//           {/* Services Carousel */}
//           <div 
//             ref={scrollContainerRef}
//             className="overflow-hidden"
//           >
//             <div 
//               className="flex transition-transform duration-500 ease-out"
//               style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
//             >
//               {services.map((service, index) => {
//                 const Icon = service.icon
//                 const isHovered = hoveredIndex === index
//                 return (
//                   <div
//                     key={index}
//                     className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4"
//                   >
//                     <Card
//                       className="cursor-pointer transition-all duration-300 overflow-hidden h-96 border-2 border-transparent hover:border-primary/30 hover:shadow-2xl"
//                       onMouseEnter={() => setHoveredIndex(index)}
//                       onMouseLeave={() => setHoveredIndex(null)}
//                     >
//                       <CardContent className="p-0 relative h-full">
//                         {/* Image Container */}
//                         <div className="relative h-full overflow-hidden">
//                           <img
//                             src={service.image || "/placeholder.svg"}
//                             alt={service.title}
//                             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                             style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
//                           />
                          
//                           {/* Icon overlay - always visible */}
//                           <div className="absolute top-4 left-4 w-14 h-14 bg-white/95 rounded-full flex items-center justify-center z-10 shadow-lg">
//                             <Icon className="w-7 h-7 text-primary" />
//                           </div>
                          
//                           {/* Service count badge */}
//                           <div className="absolute top-4 right-4 px-3 py-1 bg-white/95 rounded-full z-10 shadow-lg">
//                             <span className="text-xs font-semibold text-gray-800">{service.count}</span>
//                           </div>
                          
//                           {/* Gradient overlay - always visible but subtle */}
//                           <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                          
//                           {/* Dark overlay on hover */}
//                           <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
//                             isHovered ? 'opacity-100' : 'opacity-0'
//                           }`}></div>
                          
//                           {/* Content that appears on hover */}
//                           <div className={`absolute inset-0 flex flex-col items-center justify-center p-6 transition-all duration-300 ${
//                             isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
//                           }`}>
//                             <h3 className="font-semibold text-2xl mb-2 text-white text-center">{service.title}</h3>
//                             <p className="text-white/80 text-sm mb-6">{service.count} available</p>
//                             <Button
//                               className="bg-white text-black hover:bg-primary hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
//                             >
//                               Learn More
//                               <ArrowRight className="w-4 h-4 ml-2" />
//                             </Button>
//                           </div>
//                         </div>
//                       </CardContent>
//                     </Card>
//                   </div>
//                 )
//               })}
//             </div>
//           </div>

//           {/* Dots Indicator */}
//           <div className="flex justify-center gap-2 mt-8">
//             {services.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => goToSlide(index)}
//                 className={`h-2 rounded-full transition-all duration-300 ${
//                   currentIndex === index 
//                     ? 'bg-primary w-8' 
//                     : 'bg-gray-300 w-2 hover:bg-gray-400'
//                 }`}
//                 aria-label={`Go to slide ${index + 1}`}
//               />
//             ))}
//           </div>
//         </div>

//         {/* CTA with stats */}
//         <div className="text-center">
//           <div className="flex justify-center gap-8 mb-8 flex-wrap">
//             <div className="text-center">
//               <div className="text-3xl font-bold text-primary mb-1">50+</div>
//               <div className="text-sm text-muted-foreground">Services</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-primary mb-1">10k+</div>
//               <div className="text-sm text-muted-foreground">Happy Clients</div>
//             </div>
//             <div className="text-center">
//               <div className="text-3xl font-bold text-primary mb-1">15+</div>
//               <div className="text-sm text-muted-foreground">Years Experience</div>
//             </div>
//           </div>
//           <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
//             View All Services
//             <ArrowRight className="w-5 h-5 ml-2" />
//           </Button>
//         </div>
//       </div>
//     </section>
//   )
// }

"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Scissors, Hand, Palette, Heart, ArrowRight, ChevronLeft, ChevronRight, Play, Pause } from "lucide-react"

const services = [
  {
    icon: Sparkles,
    title: "Facial Treatments",
    description: "Professional skincare treatments including deep cleansing, anti-aging, and hydrating facials",
    image: "/professional-facial-treatment-in-luxury-spa.jpg",
    count: "12+ Services",
    features: ["Deep Cleansing", "Anti-Aging", "Hydrating Masks"],
    link: "/services/facial-treatments"
  },
  {
    icon: Scissors,
    title: "Hair Styling",
    description: "Expert hair cutting, coloring, and styling services for all hair types and occasions",
    image: "/professional-hair-styling-in-modern-salon.jpg",
    count: "15+ Services",
    features: ["Cutting & Styling", "Hair Coloring", "Treatments"],
    link: "/services/hair-styling"
  },
  {
    icon: Hand,
    title: "Body Treatments",
    description: "Relaxing and rejuvenating body treatments including massages and body wraps",
    image: "/relaxing-body-massage-in-spa-environment.jpg",
    count: "10+ Services",
    features: ["Therapeutic Massage", "Body Wraps", "Aromatherapy"],
    link: "/services/body-treatments"
  },
  {
    icon: Palette,
    title: "Nail Care",
    description: "Complete nail care services including manicures, pedicures, and nail art",
    image: "/professional-nail-care-and-manicure-service.jpg",
    count: "8+ Services",
    features: ["Manicures", "Pedicures", "Nail Art"],
    link: "/services/nail-care"
  },
  {
    icon: Heart,
    title: "Wellness Therapy",
    description: "Holistic wellness treatments focusing on mind, body, and spirit rejuvenation",
    image: "/wellness-therapy-and-meditation-in-spa.jpg",
    count: "6+ Services",
    features: ["Meditation", "Aromatherapy", "Stress Relief"],
    link: "/services/wellness-therapy"
  },
]

export default function ServicesOverview() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Auto-scroll effect with loop back to start
  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        // When reaching the last card, go back to first
        if (prev === services.length - 1) {
          return 0
        }
        return prev + 1
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % services.length)
    setIsAutoPlay(false)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + services.length) % services.length)
    setIsAutoPlay(false)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlay(false)
  }

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-primary font-semibold text-sm">PREMIUM SERVICES</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Transform Your Beauty Journey</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Experience luxury treatments crafted by expert professionals using premium products
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative mb-12">
          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 -ml-4"
            aria-label="Previous service"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 -mr-4"
            aria-label="Next service"
          >
            <ChevronRight className="w-6 h-6 text-gray-800" />
          </button>

          {/* Auto-play toggle */}
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="absolute top-4 right-4 z-20 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-300"
            aria-label={isAutoPlay ? "Pause auto-play" : "Start auto-play"}
          >
            {isAutoPlay ? <Pause className="w-4 h-4 text-gray-800" /> : <Play className="w-4 h-4 text-gray-800" />}
          </button>

          {/* Services Carousel */}
          <div 
            ref={scrollContainerRef}
            className="overflow-hidden"
          >
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
            >
              {services.map((service, index) => {
                const Icon = service.icon
                const isHovered = hoveredIndex === index
                return (
                  <div
                    key={index}
                    className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 px-4"
                  >
                    <Card
                      className="cursor-pointer transition-all duration-300 overflow-hidden h-96 border-2 border-transparent hover:border-primary/30 hover:shadow-2xl"
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    >
                      <CardContent className="p-0 relative h-full">
                        {/* Image Container */}
                        <div className="relative h-full overflow-hidden">
                          <img
                            src={service.image || "/placeholder.svg"}
                            alt={service.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
                          />
                          
                          {/* Icon overlay - always visible */}
                          <div className="absolute top-4 left-4 w-14 h-14 bg-white/95 rounded-full flex items-center justify-center z-10 shadow-lg">
                            <Icon className="w-7 h-7 text-primary" />
                          </div>
                          
                          {/* Service count badge */}
                          <div className="absolute top-4 right-4 px-3 py-1 bg-white/95 rounded-full z-10 shadow-lg">
                            <span className="text-xs font-semibold text-gray-800">{service.count}</span>
                          </div>
                          
                          {/* Gradient overlay - always visible but subtle */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                          
                          {/* Dark overlay on hover */}
                          <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
                            isHovered ? 'opacity-100' : 'opacity-0'
                          }`}></div>
                          
                          {/* Content that appears on hover */}
                          <div className={`absolute inset-0 flex flex-col items-center justify-center p-6 transition-all duration-300 ${
                            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                          }`}>
                            <h3 className="font-semibold text-2xl mb-2 text-white text-center">{service.title}</h3>
                            <p className="text-white/90 text-sm mb-3 text-center">{service.description}</p>
                            
                            {/* Features List */}
                            <ul className="space-y-1 mb-4">
                              {service.features.map((feature, idx) => (
                                <li key={idx} className="text-sm text-white/80 flex items-center justify-center space-x-2">
                                  <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                                  <span>{feature}</span>
                                </li>
                              ))}
                            </ul>
                            
                            {/* Learn More Button - All link to /services */}
                            <Link href="/services">
                              <Button
                                className="bg-white text-black hover:bg-primary hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                              >
                                Learn More
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </Button>
                            </Link>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {services.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-primary w-8' 
                    : 'bg-gray-300 w-2 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA with stats */}
        <div className="text-center">
          <div className="flex justify-center gap-8 mb-8 flex-wrap">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">50+</div>
              <div className="text-sm text-muted-foreground">Services</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">10k+</div>
              <div className="text-sm text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-1">15+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
          </div>
          
          {/* View All Services Button with Link */}
          <Link href="/services">
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}