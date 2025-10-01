"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, ArrowRight, Sparkles, Scissors, Palette } from "lucide-react"
import PageLoader from "@/components/page-loader"
import Navigation from "@/components/navigation"

const fashionMakeupServices = [
  {
    name: "Editorial Fashion Makeup",
    duration: "120 min",
    price: "$250",
    description: "High-fashion editorial makeup for magazines, lookbooks, and fashion campaigns with artistic flair.",
    image: "/professional-makeup-application.jpg",
    popular: true,
    features: ["Editorial Style", "Artistic Flair", "High Fashion", "Magazine Ready", "Creative Design"],
  },
  {
    name: "Runway Makeup",
    duration: "90 min",
    price: "$200",
    description: "Professional runway makeup that complements fashion collections and withstands stage lighting.",
    image: "/indian-bridal-photoshoot-makeup.jpg",
    popular: false,
    features: ["Runway Ready", "Stage Lighting", "Fashion Forward", "Quick Application", "Trend Setting"],
  },
  {
    name: "Fashion Show Makeup",
    duration: "75 min",
    price: "$180",
    description: "Makeup designed for fashion shows with bold statements and trend-forward techniques.",
    image: "/indian-bride-modern-makeup.jpg",
    popular: true,
    features: ["Bold Statements", "Trend Forward", "Show Stopping", "Professional Grade", "Fashion Focused"],
  },
  {
    name: "Commercial Fashion Makeup",
    duration: "100 min",
    price: "$220",
    description: "Commercial-grade makeup for fashion advertisements, catalogs, and brand campaigns.",
    image: "/indian-bridal-makeup-traditional.jpg",
    popular: false,
    features: ["Commercial Grade", "Brand Focused", "Advertisement Ready", "Catalog Perfect", "Professional Finish"],
  },
  {
    name: "Avant-Garde Makeup",
    duration: "150 min",
    price: "$300",
    description: "Experimental and artistic makeup for avant-garde fashion projects and creative collaborations.",
    image: "/indian-bridal-trial-makeup.jpg",
    popular: false,
    features: ["Experimental", "Artistic Vision", "Creative Collaboration", "Unique Design", "Avant-Garde Style"],
  },
  {
    name: "Fashion Week Makeup",
    duration: "120 min",
    price: "$280",
    description: "Premium makeup services for fashion week events with designer collaboration and trend creation.",
    image: "/professional-makeup-application.jpg",
    popular: true,
    features: ["Fashion Week", "Designer Collaboration", "Trend Creation", "Premium Service", "Industry Standard"],
  },
]

export default function FashionMakeupPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <PageLoader />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50">
      <Navigation/>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-gray-100 to-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Scissors className="w-16 h-16 text-[#8B4B6B]" />
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-[#8B4B6B]">Fashion Makeup Artist</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto text-pretty">
              Professional fashion makeup services for editorials, runways, and high-fashion projects
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fashionMakeupServices.map((service, index) => (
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
          <h2 className="font-serif text-4xl font-bold mb-6">Create Fashion Magic</h2>
          <p className="text-xl mb-8 text-pretty">
            Collaborate with us to create stunning fashion looks that set trends and inspire
          </p>
          <Button className="bg-white text-[#8B4B6B] hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full">
            Start Your Project
          </Button>
        </div>
      </section>
    </div>
  )
}
