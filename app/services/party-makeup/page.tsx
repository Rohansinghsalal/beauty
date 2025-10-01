"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, ArrowRight, Sparkles, PartyPopper, Palette } from "lucide-react"
import PageLoader from "@/components/page-loader"
import { NavigationMenu } from "@radix-ui/react-navigation-menu"
import Navigation from "@/components/navigation"
import { Footer } from "react-day-picker"

const partyMakeupServices = [
  {
    name: "Birthday Party Glam",
    duration: "75 min",
    price: "$120",
    description: "Stunning party makeup perfect for birthday celebrations with bold colors and glamorous finish.",
    image: "/professional-makeup-application.jpg",
    popular: true,
    features: ["Bold Colors", "Glamorous Finish", "Long Lasting", "Photo Ready", "Shimmer Accents"],
  },
  {
    name: "Anniversary Celebration Makeup",
    duration: "90 min",
    price: "$140",
    description: "Elegant and sophisticated makeup for anniversary celebrations with romantic and timeless appeal.",
    image: "/indian-bride-modern-makeup.jpg",
    popular: false,
    features: ["Romantic Look", "Sophisticated Style", "Timeless Appeal", "Premium Products", "Long Wear"],
  },
  {
    name: "Festival Party Makeup",
    duration: "60 min",
    price: "$100",
    description:
      "Vibrant and festive makeup perfect for cultural festivals and celebrations with traditional elements.",
    image: "/indian-bridal-makeup-traditional.jpg",
    popular: true,
    features: ["Vibrant Colors", "Traditional Elements", "Festival Ready", "Comfortable Wear", "Cultural Touch"],
  },
  {
    name: "Corporate Party Makeup",
    duration: "60 min",
    price: "$110",
    description: "Professional yet glamorous makeup for corporate events and office parties with polished finish.",
    image: "/professional-makeup-application.jpg",
    popular: false,
    features: ["Professional Look", "Polished Finish", "Office Appropriate", "Subtle Glam", "Long Lasting"],
  },
  {
    name: "New Year Party Makeup",
    duration: "90 min",
    price: "$150",
    description: "Dazzling makeup for New Year celebrations with metallic accents and party-perfect glamour.",
    image: "/indian-bridal-photoshoot-makeup.jpg",
    popular: true,
    features: ["Metallic Accents", "Party Glamour", "Dazzling Look", "Celebration Ready", "Midnight Proof"],
  },
  {
    name: "Theme Party Makeup",
    duration: "120 min",
    price: "$180",
    description: "Creative makeup for themed parties with custom designs and artistic elements to match your theme.",
    image: "/indian-bridal-trial-makeup.jpg",
    popular: false,
    features: ["Custom Design", "Artistic Elements", "Theme Matching", "Creative Look", "Unique Style"],
  },
]

export default function PartyMakeupPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <PageLoader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
               <Navigation/>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-purple-100 to-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <PartyPopper className="w-16 h-16 text-[#8B4B6B]" />
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-[#8B4B6B]">Party Makeup Artist</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto text-pretty">
              Be the center of attention at every party with our glamorous makeup services
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partyMakeupServices.map((service, index) => (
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
          <Palette className="w-16 h-16 mx-auto mb-6" />
          <h2 className="font-serif text-4xl font-bold mb-6">Ready to Party?</h2>
          <p className="text-xl mb-8 text-pretty">
            Let us create the perfect party look that will make you shine all night long
          </p>
          <Button className="bg-white text-[#8B4B6B] hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full">
            Book Your Party Look
          </Button>
        </div>
      </section>
    
    </div>
  )
}
