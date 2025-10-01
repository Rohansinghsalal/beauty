"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, ArrowRight, Sparkles, Camera, Video } from "lucide-react"
import PageLoader from "@/components/page-loader"
import Navigation from "@/components/navigation"

const shootMakeupServices = [
  {
    name: "Professional Photoshoot Makeup",
    duration: "120 min",
    price: "$200",
    description: "Camera-ready makeup for professional photoshoots with HD finish and perfect lighting compatibility.",
    image: "/indian-bridal-photoshoot-makeup.jpg",
    popular: true,
    features: ["HD Finish", "Camera Ready", "Lighting Compatible", "Touch-up Service", "Professional Grade"],
  },
  {
    name: "Commercial Video Makeup",
    duration: "90 min",
    price: "$180",
    description:
      "Makeup designed for commercial videos and advertisements with long-lasting wear and camera optimization.",
    image: "/professional-makeup-application.jpg",
    popular: false,
    features: ["Video Optimized", "Long Lasting", "Commercial Grade", "Sweat Resistant", "HD Compatible"],
  },
  {
    name: "Portrait Photography Makeup",
    duration: "75 min",
    price: "$150",
    description: "Elegant makeup for portrait photography sessions with natural enhancement and timeless appeal.",
    image: "/indian-bride-modern-makeup.jpg",
    popular: true,
    features: ["Natural Enhancement", "Portrait Perfect", "Timeless Appeal", "Soft Focus", "Classic Beauty"],
  },
  {
    name: "Fashion Photography Makeup",
    duration: "100 min",
    price: "$220",
    description: "High-fashion makeup for editorial and fashion photography with bold statements and artistic flair.",
    image: "/indian-bridal-makeup-traditional.jpg",
    popular: false,
    features: ["High Fashion", "Editorial Style", "Bold Statements", "Artistic Flair", "Trend Setting"],
  },
  {
    name: "Music Video Makeup",
    duration: "120 min",
    price: "$250",
    description: "Dynamic makeup for music videos with stage lighting compatibility and performance durability.",
    image: "/indian-bridal-trial-makeup.jpg",
    popular: true,
    features: ["Stage Lighting", "Performance Durable", "Dynamic Look", "Music Industry", "Long Wear"],
  },
  {
    name: "Corporate Video Makeup",
    duration: "60 min",
    price: "$130",
    description: "Professional makeup for corporate videos and presentations with polished and camera-friendly finish.",
    image: "/professional-makeup-application.jpg",
    popular: false,
    features: ["Professional Look", "Camera Friendly", "Polished Finish", "Corporate Appropriate", "Natural Glow"],
  },
]

export default function ShootMakeupPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <PageLoader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
            <Navigation/>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-blue-100 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Video className="w-16 h-16 text-[#8B4B6B]" />
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-[#8B4B6B]">Shoot Makeup</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto text-pretty">
              Professional makeup services for photoshoots, videos, and all camera work
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {shootMakeupServices.map((service, index) => (
              <Card key={index} className="hover-lift transition-all duration-300 overflow-hidden">
                <div className="relative h-64">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                  {service.popular && (
                    <Badge className="absolute top-4 left-4 bg-[#8B4B6B] text-white">
                      <Star className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  )}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="font-bold text-[#8B4B6B]">{service.price}</span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-xl text-gray-900">{service.name}</h3>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="w-4 h-4 mr-1" />
                      {service.duration}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-4 text-pretty">{service.description}</p>
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-[#8B4B6B]" />
                      Includes:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-[#8B4B6B] to-[#D4A574] hover:from-[#6B3A52] hover:to-[#B8956A] text-white">
                    Book This Service
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#8B4B6B] to-[#D4A574] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Camera className="w-16 h-16 mx-auto mb-6" />
          <h2 className="font-serif text-4xl font-bold mb-6">Camera Ready Perfection</h2>
          <p className="text-xl mb-8 text-pretty">
            Get the perfect look for your next shoot with our professional makeup services
          </p>
          <Button className="bg-white text-[#8B4B6B] hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full">
            Book Your Shoot
          </Button>
        </div>
      </section>
    </div>
  )
}
