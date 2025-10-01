"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Eye } from "lucide-react"

const galleryImages = [
  {
    src: "/professional-facial-treatment-luxury-spa.jpg",
    alt: "Professional Facial Treatment",
    category: "Treatments",
  },
  {
    src: "/modern-dermatology-clinic-interior.jpg",
    alt: "Dermatology Clinic",
    category: "Facilities",
  },
  {
    src: "/laser-hair-removal-treatment-session.jpg",
    alt: "Laser Hair Removal",
    category: "Treatments",
  },
  {
    src: "/luxury-facial-treatment-room.jpg",
    alt: "Facial Treatment Room",
    category: "Facilities",
  },
  {
    src: "/professional-makeup-application.jpg",
    alt: "Makeup Application",
    category: "Treatments",
  },
  {
    src: "/advanced-skincare-equipment.jpg",
    alt: "Advanced Equipment",
    category: "Technology",
  },
  {
    src: "/relaxing-spa-environment.jpg",
    alt: "Spa Environment",
    category: "Facilities",
  },
  {
    src: "/professional-consultation-room.jpg",
    alt: "Consultation Room",
    category: "Facilities",
  },
]

export default function GalleryPreview() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Gallery</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Take a glimpse into our luxurious facilities and see the transformations we create
          </p>
        </div>

        <div className="relative mb-12">
          <div className="flex animate-scroll-left space-x-6">
            {/* First set of images */}
            {galleryImages.map((image, index) => (
              <div
                key={`first-${index}`}
                className="relative group cursor-pointer overflow-hidden rounded-xl hover-lift flex-shrink-0 w-80"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `/placeholder.svg?height=320&width=320&query=${encodeURIComponent(image.alt)}`
                  }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Eye className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">{image.alt}</p>
                    <p className="text-sm text-gray-300">{image.category}</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium text-foreground">
                  {image.category}
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {galleryImages.map((image, index) => (
              <div
                key={`second-${index}`}
                className="relative group cursor-pointer overflow-hidden rounded-xl hover-lift flex-shrink-0 w-80"
                onMouseEnter={() => setHoveredIndex(index + galleryImages.length)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `/placeholder.svg?height=320&width=320&query=${encodeURIComponent(image.alt)}`
                  }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Eye className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-semibold">{image.alt}</p>
                    <p className="text-sm text-gray-300">{image.category}</p>
                  </div>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium text-foreground">
                  {image.category}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link href="/gallery">
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-4">
              View Full Gallery
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
