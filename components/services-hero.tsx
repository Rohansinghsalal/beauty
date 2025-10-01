"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Sparkles, Award, Clock } from "lucide-react"

export default function ServicesHero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/luxury-spa-treatment-room-with-elegant-decor.jpg"
          alt="Luxury spa services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-balance">
            Premium Beauty
            <br />
            <span className="text-gradient">& Wellness Services</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto text-pretty">
            Experience our comprehensive range of professional beauty treatments designed to enhance your natural
            radiance
          </p>

          <div className="flex flex-wrap justify-center items-center gap-8 mb-8 text-sm">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>Professional Treatments</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-primary" />
              <span>Certified Specialists</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-primary" />
              <span>Flexible Scheduling</span>
            </div>
          </div>

          <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-4 text-lg">
            Book Your Service Today
          </Button>
        </div>
      </div>
    </section>
  )
}
