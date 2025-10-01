"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Crown, Heart, Sparkles } from "lucide-react"

const packages = [
  {
    name: "Essential Beauty",
    icon: Heart,
    price: "$199",
    originalPrice: "$250",
    duration: "3 hours",
    description: "Perfect introduction to our premium services",
    popular: false,
    services: [
      "Deep Cleansing Facial (60 min)",
      "Classic Manicure (45 min)",
      "Relaxing Scalp Massage (30 min)",
      "Complimentary Refreshments",
    ],
    color: "bg-blue-50 border-blue-200",
  },
  {
    name: "Luxury Pamper",
    icon: Crown,
    price: "$349",
    originalPrice: "$420",
    duration: "5 hours",
    description: "Our most popular comprehensive beauty experience",
    popular: true,
    services: [
      "Anti-Aging Facial (75 min)",
      "Swedish Massage (60 min)",
      "Gel Manicure & Spa Pedicure (120 min)",
      "Hair Treatment & Style (90 min)",
      "Aromatherapy Session (30 min)",
      "Healthy Lunch Included",
    ],
    color: "bg-primary/5 border-primary/20",
  },
  {
    name: "Ultimate Wellness",
    icon: Sparkles,
    price: "$499",
    originalPrice: "$600",
    duration: "7 hours",
    description: "Complete transformation and wellness experience",
    popular: false,
    services: [
      "Premium Anti-Aging Facial (90 min)",
      "Hot Stone Massage (90 min)",
      "Body Wrap Treatment (90 min)",
      "Complete Hair Service (120 min)",
      "Luxury Manicure & Pedicure (90 min)",
      "Stress Relief Therapy (60 min)",
      "Gourmet Spa Lunch",
      "Take-home Beauty Kit",
    ],
    color: "bg-purple-50 border-purple-200",
  },
]

export default function ServicePackages() {
  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Spa Packages</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Save more with our carefully curated spa packages designed for the ultimate relaxation experience
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon
            return (
              <Card
                key={index}
                className={`relative hover-lift transition-all duration-300 ${pkg.color} ${
                  pkg.popular ? "ring-2 ring-primary scale-105" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-white px-4 py-1 text-sm font-semibold">Most Popular</Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-bold text-foreground">{pkg.name}</CardTitle>
                  <p className="text-muted-foreground text-pretty">{pkg.description}</p>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Pricing */}
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                      <span className="text-lg text-muted-foreground line-through">{pkg.originalPrice}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Duration: {pkg.duration}</p>
                  </div>

                  {/* Services List */}
                  <div className="space-y-3">
                    {pkg.services.map((service, idx) => (
                      <div key={idx} className="flex items-start space-x-3">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-foreground">{service}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={`w-full ${
                      pkg.popular
                        ? "bg-primary hover:bg-primary/90 text-white"
                        : "bg-white hover:bg-gray-50 text-foreground border border-gray-200"
                    }`}
                    size="lg"
                  >
                    Book This Package
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="font-serif text-2xl font-bold mb-4 text-foreground">Custom Packages Available</h3>
            <p className="text-muted-foreground mb-6 text-pretty">
              Looking for something specific? We can create a personalized package tailored to your needs and
              preferences. Contact our team to discuss your requirements and get a custom quote.
            </p>
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
            >
              Create Custom Package
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
