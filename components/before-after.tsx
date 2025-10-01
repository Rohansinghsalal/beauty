"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"

const transformations = [
  {
    id: 1,
    title: "Complete Hair Transformation",
    description: "From damaged hair to healthy, vibrant locks with our deep conditioning treatment and expert styling.",
    before: "/placeholder.svg?key=before1",
    after: "/placeholder.svg?key=after1",
    service: "Hair Treatment & Styling",
    duration: "3 hours",
    rating: 5,
  },
  {
    id: 2,
    title: "Anti-Aging Facial Results",
    description: "Dramatic improvement in skin texture and radiance after our premium anti-aging facial treatment.",
    before: "/placeholder.svg?key=before2",
    after: "/placeholder.svg?key=after2",
    service: "Anti-Aging Facial",
    duration: "75 minutes",
    rating: 5,
  },
  {
    id: 3,
    title: "Bridal Makeover",
    description:
      "Complete bridal transformation including hair, makeup, and nail art for the perfect wedding day look.",
    before: "/placeholder.svg?key=before3",
    after: "/placeholder.svg?key=after3",
    service: "Bridal Package",
    duration: "4 hours",
    rating: 5,
  },
]

export default function BeforeAfter() {
  const [activeSlider, setActiveSlider] = useState<number | null>(null)

  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Amazing Transformations</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            See the incredible results our expert team achieves with every client
          </p>
        </div>

        {/* Transformations Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {transformations.map((transformation) => (
            <Card key={transformation.id} className="overflow-hidden hover-lift transition-all duration-300">
              <CardContent className="p-0">
                {/* Before/After Images */}
                <div className="relative h-80 overflow-hidden">
                  <div className="grid grid-cols-2 h-full">
                    <div className="relative">
                      <img
                        src={transformation.before || "/placeholder.svg"}
                        alt="Before transformation"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Before
                      </div>
                    </div>
                    <div className="relative">
                      <img
                        src={transformation.after || "/placeholder.svg"}
                        alt="After transformation"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                        After
                      </div>
                    </div>
                  </div>

                  {/* Divider Line */}
                  <div className="absolute top-0 left-1/2 w-0.5 h-full bg-white/80 transform -translate-x-0.5"></div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center space-x-1 mb-3">
                    {[...Array(transformation.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  <h3 className="font-semibold text-xl mb-3 text-foreground">{transformation.title}</h3>

                  <p className="text-muted-foreground mb-4 text-pretty">{transformation.description}</p>

                  <div className="flex justify-between items-center text-sm text-muted-foreground mb-4">
                    <span className="font-medium">{transformation.service}</span>
                    <span>{transformation.duration}</span>
                  </div>

                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Book Similar Service
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="font-serif text-3xl font-bold mb-4 text-foreground">Ready for Your Transformation?</h3>
            <p className="text-muted-foreground mb-6 text-pretty">
              Join thousands of satisfied clients who have experienced amazing results with our professional treatments.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-4">
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
