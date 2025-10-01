"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, ArrowRight, Camera, Heart, Sparkles } from "lucide-react"
import PageLoader from "@/components/page-loader"
import Navigation from "@/components/navigation"

const preWeddingServices = [
  {
    name: "Engagement Photoshoot Makeup",
    duration: "120 min",
    price: "$200",
    description:
      "Perfect makeup for your engagement photos with enhanced features that look natural yet stunning on camera.",
    image: "/indian-bridal-photoshoot-makeup.jpg",
    popular: true,
    features: ["Camera Ready", "Natural Enhancement", "Long Lasting", "Touch-up Kit", "Multiple Looks"],
  },
  {
    name: "Mehendi Ceremony Makeup",
    duration: "90 min",
    price: "$150",
    description:
      "Traditional yet contemporary makeup perfect for mehendi ceremonies with vibrant colors and comfortable wear.",
    image: "/indian-bride-modern-makeup.jpg",
    popular: true,
    features: ["Vibrant Colors", "Comfortable Wear", "Sweat Resistant", "Traditional Touch", "Photo Ready"],
  },
  {
    name: "Sangeet Night Makeup",
    duration: "100 min",
    price: "$180",
    description: "Glamorous makeup for sangeet night with bold eyes, perfect contouring, and dance-proof formulation.",
    image: "/indian-bridal-makeup-traditional.jpg",
    popular: false,
    features: ["Bold & Glamorous", "Dance Proof", "Shimmer Accents", "Long Wear", "Touch-up Service"],
  },
  {
    name: "Cocktail Party Makeup",
    duration: "90 min",
    price: "$160",
    description: "Sophisticated evening makeup perfect for cocktail parties with elegant styling and premium products.",
    image: "/indian-bridal-trial-makeup.jpg",
    popular: true,
    features: ["Evening Glam", "Sophisticated Look", "Premium Products", "Long Lasting", "Elegant Styling"],
  },
  {
    name: "Haldi Ceremony Makeup",
    duration: "60 min",
    price: "$120",
    description: "Light and fresh makeup for haldi ceremony that's turmeric-resistant and easy to remove.",
    image: "/indian-bride-modern-makeup.jpg",
    popular: false,
    features: ["Light & Fresh", "Turmeric Resistant", "Easy Removal", "Natural Glow", "Comfortable"],
  },
  {
    name: "Pre-Wedding Photoshoot Package",
    duration: "180 min",
    price: "$280",
    description: "Complete package for pre-wedding shoots including multiple looks, outfit changes, and touch-ups.",
    image: "/indian-bridal-photoshoot-makeup.jpg",
    popular: true,
    features: ["Multiple Looks", "Outfit Changes", "Professional Touch-ups", "All Day Service", "Photo Consultation"],
  },
]

export default function PreWeddingPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <PageLoader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-50">
            <Navigation/>
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-rose-100 to-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Camera className="w-16 h-16 text-[#8B4B6B]" />
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-[#8B4B6B]">Pre-Wedding Services</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto text-pretty">
              Look picture-perfect for all your pre-wedding celebrations and photoshoots
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {preWeddingServices.map((service, index) => (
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
          <Heart className="w-16 h-16 mx-auto mb-6" />
          <h2 className="font-serif text-4xl font-bold mb-6">Capture Every Moment</h2>
          <p className="text-xl mb-8 text-pretty">
            Make every pre-wedding celebration memorable with our professional makeup services
          </p>
          <Button className="bg-white text-[#8B4B6B] hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full">
            Book Your Session
          </Button>
        </div>
      </section>
    </div>
  )
}
