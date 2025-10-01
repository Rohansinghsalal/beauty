"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

const clientStories = [
  {
    id: 1,
    name: "Sarah Johnson",
    image: "/professional-headshot-of-happy-woman.jpg",
    service: "Complete Hair Makeover",
    rating: 5,
    story:
      "I was hesitant about changing my look, but the team at Luxe Beauty made me feel so comfortable. The transformation exceeded all my expectations!",
    result: "Gained confidence and received countless compliments",
  },
  {
    id: 2,
    name: "Emily Chen",
    image: "/smiling-woman-headshot.png",
    service: "Anti-Aging Facial Series",
    rating: 5,
    story:
      "After just three sessions, my skin looks 10 years younger. The professional approach and attention to detail is unmatched.",
    result: "Visibly younger-looking skin with improved texture",
  },
  {
    id: 3,
    name: "Maria Rodriguez",
    image: "/professional-headshot-of-confident-woman.jpg",
    service: "Bridal Beauty Package",
    rating: 5,
    story:
      "My wedding day was perfect thanks to the amazing team. Every detail was handled with care, and I felt like a princess.",
    result: "Picture-perfect wedding day look",
  },
  {
    id: 4,
    name: "Jessica Williams",
    image: "/professional-headshot-of-elegant-woman.jpg",
    service: "Wellness Therapy Program",
    rating: 5,
    story:
      "The wellness program helped me find balance in my busy life. The stress relief treatments are now an essential part of my routine.",
    result: "Reduced stress and improved overall well-being",
  },
]

export default function ClientShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % clientStories.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Client Success Stories</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Real stories from real clients who have experienced life-changing transformations
          </p>
        </div>

        {/* Featured Story */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-gradient-secondary border-0 shadow-xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Image */}
                <div className="relative h-96 lg:h-auto">
                  <img
                    src={clientStories[currentIndex].image || "/placeholder.svg"}
                    alt={clientStories[currentIndex].name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/30"></div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <Quote className="w-12 h-12 text-primary mb-6" />

                  <blockquote className="text-xl lg:text-2xl text-foreground mb-6 font-medium text-pretty">
                    "{clientStories[currentIndex].story}"
                  </blockquote>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-1 mb-2">
                      {[...Array(clientStories[currentIndex].rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                      ))}
                    </div>

                    <div>
                      <div className="font-semibold text-lg text-foreground">{clientStories[currentIndex].name}</div>
                      <div className="text-muted-foreground">{clientStories[currentIndex].service}</div>
                    </div>

                    <div className="bg-primary/10 p-4 rounded-lg">
                      <div className="text-sm font-medium text-primary mb-1">Result:</div>
                      <div className="text-foreground">{clientStories[currentIndex].result}</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Story Navigation */}
          <div className="flex justify-center space-x-2 mt-8">
            {clientStories.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex ? "bg-primary" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* All Client Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {clientStories.map((client, index) => (
            <Card
              key={client.id}
              className={`hover-lift transition-all duration-300 cursor-pointer ${
                index === currentIndex ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setCurrentIndex(index)}
            >
              <CardContent className="p-6 text-center">
                <img
                  src={client.image || "/placeholder.svg"}
                  alt={client.name}
                  className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg mb-2 text-foreground">{client.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{client.service}</p>
                <div className="flex justify-center space-x-1">
                  {[...Array(client.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
