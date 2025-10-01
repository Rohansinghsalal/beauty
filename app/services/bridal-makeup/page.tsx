"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, ArrowRight, Heart, Sparkles, Crown } from "lucide-react"
import PageLoader from "@/components/page-loader"
import Navigation from "@/components/navigation"

const bridalServices = [
  {
    name: "Traditional Indian Bridal Makeup",
    duration: "180 min",
    price: "$350",
    description:
      "Complete bridal transformation with traditional Indian makeup, including mehndi-inspired eye art, heavy contouring, and long-lasting finish perfect for your wedding ceremony.",
    image: "/indian-bridal-makeup-traditional.jpg",
    popular: true,
    features: ["HD Makeup", "Airbrush Foundation", "False Lashes", "Contouring", "Setting Spray"],
  },
  {
    name: "Modern Bridal Makeup",
    duration: "150 min",
    price: "$280",
    description:
      "Contemporary bridal look with airbrush foundation, subtle contouring, and natural glow that photographs beautifully and lasts all day.",
    image: "/indian-bride-modern-makeup.jpg",
    popular: true,
    features: ["Airbrush Makeup", "Natural Glow", "Waterproof", "Photo Ready", "Touch-up Kit"],
  },
  {
    name: "Pre-Wedding Photoshoot Makeup",
    duration: "120 min",
    price: "$220",
    description:
      "Picture-perfect makeup designed specifically for engagement and pre-wedding photography sessions with enhanced features for camera.",
    image: "/indian-bridal-photoshoot-makeup.jpg",
    popular: false,
    features: ["Camera Ready", "Enhanced Features", "Multiple Looks", "Quick Touch-ups", "Styling Advice"],
  },
  {
    name: "Bridal Trial Session",
    duration: "90 min",
    price: "$150",
    description:
      "Complete makeup trial to finalize your bridal look before the wedding day. Includes consultation and style recommendations.",
    image: "/indian-bridal-trial-makeup.jpg",
    popular: true,
    features: [
      "Style Consultation",
      "Look Finalization",
      "Product Testing",
      "Photos Included",
      "Notes for Wedding Day",
    ],
  },
  {
    name: "Destination Wedding Makeup",
    duration: "200 min",
    price: "$450",
    description:
      "Premium bridal makeup service for destination weddings with travel included and extended wear formulation for all climates.",
    image: "/indian-bridal-makeup-traditional.jpg",
    popular: false,
    features: ["Travel Included", "Climate Resistant", "Extended Wear", "Touch-up Service", "Emergency Kit"],
  },
  {
    name: "Bridal Party Makeup",
    duration: "60 min per person",
    price: "$120",
    description:
      "Coordinated makeup for bridesmaids and family members that complements the bride's look while maintaining individual beauty.",
    image: "/indian-bride-modern-makeup.jpg",
    popular: true,
    features: ["Coordinated Look", "Individual Style", "Group Discount", "Quick Application", "Long Lasting"],
  },
]

export default function BridalMakeupPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <PageLoader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      <Navigation/>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-pink-100 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Crown className="w-16 h-16 text-[#8B4B6B]" />
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-[#8B4B6B]">Bridal Makeup</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto text-pretty">
              Transform into the most beautiful version of yourself on your special day with our expert bridal makeup
              services
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bridalServices.map((service, index) => (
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
          <h2 className="font-serif text-4xl font-bold mb-6">Ready to Look Stunning?</h2>
          <p className="text-xl mb-8 text-pretty">
            Book your bridal makeup consultation today and let us create the perfect look for your special day
          </p>
          <Button className="bg-white text-[#8B4B6B] hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full">
            Schedule Consultation
          </Button>
        </div>
      </section>
    </div>
  )
}
