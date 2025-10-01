import { Card, CardContent } from "@/components/ui/card"
import { Heart, Shield, Sparkles, Users, Award, Leaf } from "lucide-react"

const values = [
  {
    icon: Heart,
    title: "Client-Centered Care",
    description: "Every decision we make is guided by what's best for our clients' well-being and satisfaction.",
    color: "bg-red-50 text-red-600",
  },
  {
    icon: Shield,
    title: "Safety & Hygiene",
    description: "We maintain the highest standards of cleanliness and safety in all our treatments and facilities.",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Sparkles,
    title: "Excellence",
    description: "We strive for perfection in every service, continuously improving our skills and techniques.",
    color: "bg-yellow-50 text-yellow-600",
  },
  {
    icon: Users,
    title: "Professional Team",
    description: "Our certified professionals bring years of experience and passion to every treatment.",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Award,
    title: "Innovation",
    description: "We embrace the latest technologies and techniques to deliver cutting-edge beauty solutions.",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "We're committed to eco-friendly practices and using sustainable, cruelty-free products.",
    color: "bg-emerald-50 text-emerald-600",
  },
]

export default function ValuesSection() {
  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Values</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            The principles that guide everything we do and shape the experience we create for our clients
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Card key={index} className="hover-lift transition-all duration-300 border-0 shadow-lg">
                <CardContent className="p-8 text-center">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 ${value.color}`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold text-xl mb-4 text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground text-pretty">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
