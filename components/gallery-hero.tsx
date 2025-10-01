"use client"

import { useState, useEffect } from "react"
import { Camera, Award, Users } from "lucide-react"

export default function GalleryHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/luxury-spa-interior-with-professional-staff-and-el.jpg"
          alt="Luxury spa gallery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-balance">
            Our Gallery
            <br />
            <span className="text-gradient">& Transformations</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto text-pretty">
            Discover the artistry behind our work and see the beautiful transformations we create every day
          </p>

          <div className="flex flex-wrap justify-center items-center gap-8 text-sm">
            <div className="flex items-center space-x-2">
              <Camera className="w-5 h-5 text-primary" />
              <span>500+ Transformations</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-primary" />
              <span>Award-Winning Results</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-primary" />
              <span>Happy Clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
