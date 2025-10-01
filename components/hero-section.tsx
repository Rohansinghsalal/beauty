"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-start overflow-hidden bg-gradient-to-br from-pink-50 to-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* New beauty parlor image */}
        <img
          src="/images/gallery/indian-bridal-collage.png"
          alt="Luxury beauty parlor with vanity lights and styling chairs"
          className="w-full h-full object-cover object-center"
        />
        {/* Creative overlays: soft vignette + subtle grain + color wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-transparent"></div>
        <div className="absolute inset-0 bg-white/10 mix-blend-overlay"></div>
      </div>

      {/* Floating Petals Animation */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-petal opacity-70"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          >
            <div className="w-4 h-4 bg-pink-300 rounded-full blur-sm transform rotate-45"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 md:pt-40">
          <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="text-left max-w-2xl">
              <p className="text-sm font-medium text-gray-600 mb-4 tracking-wider uppercase">THE SOOTHING EXPERIENCE</p>
              <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8 text-balance leading-tight">
                ESSENCE
                <br />
                OF NATURAL
                <br />
                <span className="text-pink-500">BEAUTY</span>
              </h1>
              {/* <p className="text-lg md:text-xl mb-8 text-gray-700 max-w-xl text-pretty leading-relaxed">
                Discover the perfect harmony between nature and luxury in our premium beauty treatments
              </p> */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button size="lg" className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-4 text-lg rounded-full">
                  Book Free Consultation
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-400 text-gray-700 hover:bg-gray-100 px-8 py-4 text-lg flex items-center space-x-2 rounded-full bg-transparent"
                >
                  <Play className="w-5 h-5" />
                  <span>Our Story</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
