"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Heart, Share2 } from "lucide-react"

const categories = ["All", "Bridal Makeup", "Facilities", "Treatments", "Hair Styling", "Nail Art", "Before & After"]

const galleryItems = [
  {
    id: 1,
    src: "/luxury-spa-treatment-room-with-elegant-decor.jpg",
    alt: "Luxury Treatment Room",
    category: "Facilities",
    title: "Premium Treatment Room",
    description: "Our state-of-the-art treatment rooms designed for ultimate relaxation",
    likes: 124,
  },
  {
    id: 2,
    src: "/professional-facial-treatment-being-performed.jpg",
    alt: "Facial Treatment",
    category: "Treatments",
    title: "Professional Facial Treatment",
    description: "Expert skincare treatment in progress",
    likes: 89,
  },
  {
    id: 3,
    src: "/modern-hair-salon-with-styling-chairs.jpg",
    alt: "Hair Salon",
    category: "Facilities",
    title: "Modern Hair Salon",
    description: "Contemporary styling stations with premium equipment",
    likes: 156,
  },
  {
    id: 4,
    src: "/professional-nail-care-and-manicure.jpg",
    alt: "Nail Care",
    category: "Nail Art",
    title: "Precision Nail Care",
    description: "Detailed nail art and care services",
    likes: 203,
  },
  {
    id: 5,
    src: "/relaxing-massage.png",
    alt: "Massage Therapy",
    category: "Treatments",
    title: "Therapeutic Massage",
    description: "Relaxing massage therapy session",
    likes: 178,
  },
  {
    id: 6,
    src: "/luxury-spa-reception-area-with-modern-design.jpg",
    alt: "Reception Area",
    category: "Facilities",
    title: "Elegant Reception",
    description: "Welcoming reception area with modern design",
    likes: 92,
  },
  {
    id: 7,
    src: "/professional-hair-styling-in-modern-salon.jpg",
    alt: "Hair Styling",
    category: "Hair Styling",
    title: "Expert Hair Styling",
    description: "Professional hair cutting and styling service",
    likes: 167,
  },
  {
    id: 8,
    src: "/wellness-therapy-and-meditation-in-spa.jpg",
    alt: "Wellness Therapy",
    category: "Treatments",
    title: "Wellness & Meditation",
    description: "Holistic wellness and meditation therapy",
    likes: 134,
  },
  {
    id: 9,
    src: "/professional-facial-treatment-in-luxury-spa.jpg",
    alt: "Luxury Facial",
    category: "Treatments",
    title: "Luxury Facial Treatment",
    description: "Premium facial treatment with advanced techniques",
    likes: 198,
  },
  {
    id: 1001,
    src: "/images/gallery/indian-bridal-collage.png",
    alt: "Indian bridal makeup collage with vanity lights",
    category: "Bridal Makeup",
    title: "Indian Bridal Glam Looks",
    description: "Signature bridal makeup artistry with traditional jewelry and flawless finishes",
    likes: 321,
  },
]

export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)

  const filteredItems =
    selectedCategory === "All" ? galleryItems : galleryItems.filter((item) => item.category === selectedCategory)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Work Portfolio</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Browse through our collection of beautiful transformations and luxury facilities
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? "bg-primary text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="group overflow-hidden hover-lift transition-all duration-300 cursor-pointer"
              onMouseEnter={() => setHoveredItem(item.id)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
                      hoveredItem === item.id ? "opacity-100" : "opacity-0"
                    } flex items-center justify-center`}
                  >
                    <div className="text-center text-white p-6">
                      <Eye className="w-8 h-8 mx-auto mb-3" />
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-sm text-gray-200 mb-4">{item.description}</p>
                      <div className="flex justify-center space-x-4">
                        <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-foreground">{item.category}</Badge>
                  </div>

                  {/* Likes */}
                  <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm flex items-center space-x-1">
                    <Heart className="w-4 h-4" />
                    <span>{item.likes}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
