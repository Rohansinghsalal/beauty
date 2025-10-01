"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, ArrowRight } from "lucide-react"

const services = [
  {
    category: "Bridal Makeup",
    description: "Exquisite bridal makeup services for your special day",
    image: "/indian-bridal-makeup-traditional.jpg",
    treatments: [
      {
        name: "Traditional Indian Bridal Makeup",
        duration: "180 min",
        price: "$350",
        description: "Complete bridal transformation with traditional Indian makeup, including mehndi-inspired eye art",
        popular: true,
      },
      {
        name: "Modern Bridal Makeup",
        duration: "150 min",
        price: "$280",
        description: "Contemporary bridal look with airbrush foundation and long-lasting finish",
        popular: true,
      },
      {
        name: "Pre-Wedding Photoshoot Makeup",
        duration: "120 min",
        price: "$220",
        description: "Picture-perfect makeup for engagement and pre-wedding photography sessions",
        popular: false,
      },
      {
        name: "Bridal Trial Session",
        duration: "90 min",
        price: "$150",
        description: "Complete makeup trial to finalize your bridal look before the wedding day",
        popular: true,
      },
    ],
  },
  {
    category: "Party Makeup",
    description: "Glamorous makeup for all your party and celebration needs",
    image: "/professional-makeup-application.jpg",
    treatments: [
      {
        name: "Birthday Party Glam",
        duration: "75 min",
        price: "$120",
        description: "Stunning party makeup perfect for birthday celebrations with bold colors",
        popular: true,
      },
      {
        name: "Festival Party Makeup",
        duration: "60 min",
        price: "$100",
        description: "Vibrant and festive makeup perfect for cultural festivals and celebrations",
        popular: true,
      },
      {
        name: "New Year Party Makeup",
        duration: "90 min",
        price: "$150",
        description: "Dazzling makeup for New Year celebrations with metallic accents",
        popular: false,
      },
      {
        name: "Theme Party Makeup",
        duration: "120 min",
        price: "$180",
        description: "Creative makeup for themed parties with custom designs and artistic elements",
        popular: false,
      },
    ],
  },
  {
    category: "Fashion Makeup",
    description: "Professional fashion makeup for editorials and runway shows",
    image: "/indian-bridal-photoshoot-makeup.jpg",
    treatments: [
      {
        name: "Editorial Fashion Makeup",
        duration: "120 min",
        price: "$250",
        description: "High-fashion editorial makeup for magazines and fashion campaigns",
        popular: true,
      },
      {
        name: "Runway Makeup",
        duration: "90 min",
        price: "$200",
        description: "Professional runway makeup that complements fashion collections",
        popular: false,
      },
      {
        name: "Fashion Week Makeup",
        duration: "120 min",
        price: "$280",
        description: "Premium makeup services for fashion week events with designer collaboration",
        popular: true,
      },
      {
        name: "Avant-Garde Makeup",
        duration: "150 min",
        price: "$300",
        description: "Experimental and artistic makeup for avant-garde fashion projects",
        popular: false,
      },
    ],
  },
  {
    category: "Shoot Makeup",
    description: "Camera-ready makeup for photoshoots and video productions",
    image: "/indian-bride-modern-makeup.jpg",
    treatments: [
      {
        name: "Professional Photoshoot Makeup",
        duration: "120 min",
        price: "$200",
        description: "Camera-ready makeup for professional photoshoots with HD finish",
        popular: true,
      },
      {
        name: "Music Video Makeup",
        duration: "120 min",
        price: "$250",
        description: "Dynamic makeup for music videos with stage lighting compatibility",
        popular: true,
      },
      {
        name: "Commercial Video Makeup",
        duration: "90 min",
        price: "$180",
        description: "Makeup designed for commercial videos and advertisements",
        popular: false,
      },
      {
        name: "Portrait Photography Makeup",
        duration: "75 min",
        price: "$150",
        description: "Elegant makeup for portrait photography sessions with natural enhancement",
        popular: false,
      },
    ],
  },
  {
    category: "Facial Treatments",
    description: "Professional skincare treatments for all skin types",
    image: "/professional-facial-treatment-being-performed.jpg",
    treatments: [
      {
        name: "Deep Cleansing Facial",
        duration: "60 min",
        price: "$120",
        description: "Complete pore cleansing with extraction and hydrating mask",
        popular: false,
      },
      {
        name: "Anti-Aging Facial",
        duration: "75 min",
        price: "$180",
        description: "Advanced treatment with peptides and collagen boosting",
        popular: true,
      },
      {
        name: "Hydrating Facial",
        duration: "45 min",
        price: "$95",
        description: "Intensive moisture treatment for dry and sensitive skin",
        popular: false,
      },
      {
        name: "Acne Treatment Facial",
        duration: "60 min",
        price: "$140",
        description: "Specialized treatment for acne-prone skin with LED therapy",
        popular: false,
      },
    ],
  },
  {
    category: "Hair Styling",
    description: "Expert hair cutting, coloring, and styling services",
    image: "/modern-hair-salon-with-styling-chairs.jpg",
    treatments: [
      {
        name: "Precision Cut & Style",
        duration: "90 min",
        price: "$85",
        description: "Professional haircut with wash, style, and finishing",
        popular: true,
      },
      {
        name: "Hair Coloring",
        duration: "120 min",
        price: "$150",
        description: "Full color service with premium products and styling",
        popular: false,
      },
      {
        name: "Hair Treatment",
        duration: "60 min",
        price: "$75",
        description: "Deep conditioning treatment for damaged or dry hair",
        popular: false,
      },
      {
        name: "Special Occasion Styling",
        duration: "75 min",
        price: "$110",
        description: "Elegant updos and styling for weddings and events",
        popular: true,
      },
    ],
  },
  {
    category: "Body Treatments",
    description: "Relaxing and rejuvenating body therapies",
    image: "/relaxing-massage.png",
    treatments: [
      {
        name: "Swedish Massage",
        duration: "60 min",
        price: "$130",
        description: "Classic relaxation massage with essential oils",
        popular: true,
      },
      {
        name: "Deep Tissue Massage",
        duration: "75 min",
        price: "$160",
        description: "Therapeutic massage for muscle tension and pain relief",
        popular: false,
      },
      {
        name: "Body Wrap",
        duration: "90 min",
        price: "$180",
        description: "Detoxifying body wrap with moisturizing treatment",
        popular: false,
      },
      {
        name: "Hot Stone Massage",
        duration: "90 min",
        price: "$190",
        description: "Luxurious massage with heated volcanic stones",
        popular: true,
      },
    ],
  },
  {
    category: "Nail Care",
    description: "Complete nail care and artistic nail services",
    image: "/professional-nail-care-and-manicure.jpg",
    treatments: [
      {
        name: "Classic Manicure",
        duration: "45 min",
        price: "$45",
        description: "Traditional manicure with polish and hand massage",
        popular: true,
      },
      {
        name: "Gel Manicure",
        duration: "60 min",
        price: "$65",
        description: "Long-lasting gel polish manicure with UV curing",
        popular: true,
      },
      {
        name: "Spa Pedicure",
        duration: "75 min",
        price: "$75",
        description: "Luxurious pedicure with exfoliation and massage",
        popular: false,
      },
      {
        name: "Nail Art Design",
        duration: "30 min",
        price: "$25",
        description: "Custom nail art and decorative designs",
        popular: false,
      },
    ],
  },
  {
    category: "Wellness Therapy",
    description: "Holistic treatments for mind, body, and spirit",
    image: "/wellness-therapy-and-meditation-in-spa.jpg",
    treatments: [
      {
        name: "Aromatherapy Session",
        duration: "60 min",
        price: "$110",
        description: "Relaxing therapy with essential oils and meditation",
        popular: true,
      },
      {
        name: "Reflexology",
        duration: "45 min",
        price: "$85",
        description: "Therapeutic foot massage targeting pressure points",
        popular: false,
      },
      {
        name: "Stress Relief Package",
        duration: "90 min",
        price: "$200",
        description: "Combined massage and meditation for deep relaxation",
        popular: true,
      },
      {
        name: "Energy Healing",
        duration: "60 min",
        price: "$120",
        description: "Holistic energy balancing and chakra alignment",
        popular: false,
      },
    ],
  },
  {
    category: "Skincare Treatments",
    description: "Advanced skincare treatments for healthy, glowing skin",
    image: "/professional-facial-treatment-being-performed.jpg",
    treatments: [
      {
        name: "HydraFacial Treatment",
        duration: "60 min",
        price: "$160",
        description: "Advanced hydrating facial with instant results and no downtime",
        popular: true,
      },
      {
        name: "Chemical Peel",
        duration: "45 min",
        price: "$140",
        description: "Professional chemical peel for skin renewal and texture improvement",
        popular: false,
      },
      {
        name: "Microdermabrasion",
        duration: "50 min",
        price: "$120",
        description: "Gentle exfoliation treatment for smoother, brighter skin",
        popular: true,
      },
      {
        name: "LED Light Therapy",
        duration: "30 min",
        price: "$80",
        description: "Advanced LED therapy for acne treatment and anti-aging",
        popular: false,
      },
    ],
  },
]

export default function ServicesList() {
  const [selectedCategory, setSelectedCategory] = useState(0)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Choose from our comprehensive range of professional beauty and wellness treatments
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {services.map((service, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(index)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                selectedCategory === index
                  ? "bg-primary text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {service.category}
            </button>
          ))}
        </div>

        {/* Selected Category Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Category Image and Description */}
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={services[selectedCategory].image || "/placeholder.svg"}
                alt={services[selectedCategory].category}
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>
            <div>
              <h3 className="font-serif text-3xl font-bold mb-4 text-foreground">
                {services[selectedCategory].category}
              </h3>
              <p className="text-lg text-muted-foreground text-pretty">{services[selectedCategory].description}</p>
            </div>
          </div>

          {/* Treatments List */}
          <div className="space-y-4">
            {services[selectedCategory].treatments.map((treatment, index) => (
              <Card key={index} className="hover-lift transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-semibold text-lg text-foreground">{treatment.name}</h4>
                      {treatment.popular && (
                        <Badge className="bg-primary text-white">
                          <Star className="w-3 h-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xl text-primary">{treatment.price}</div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-1" />
                        {treatment.duration}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 text-pretty">{treatment.description}</p>
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Book This Service
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
