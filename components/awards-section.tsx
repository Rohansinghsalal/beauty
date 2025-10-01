import { Card, CardContent } from "@/components/ui/card"
import { Award, Trophy, Star, Medal } from "lucide-react"

const awards = [
  {
    icon: Trophy,
    title: "Best Beauty Salon 2024",
    organization: "City Beauty Awards",
    year: "2024",
    description: "Recognized for outstanding service and client satisfaction",
  },
  {
    icon: Award,
    title: "Excellence in Customer Service",
    organization: "Beauty Industry Association",
    year: "2023",
    description: "Awarded for exceptional client care and professional service",
  },
  {
    icon: Star,
    title: "Top Rated Spa",
    organization: "Local Business Excellence",
    year: "2023",
    description: "Highest rated beauty and wellness facility in the region",
  },
  {
    icon: Medal,
    title: "Innovation in Beauty",
    organization: "Professional Beauty Council",
    year: "2022",
    description: "Recognized for introducing cutting-edge beauty technologies",
  },
]

const certifications = [
  "Licensed Beauty Establishment",
  "Health Department Certified",
  "Professional Beauty Association Member",
  "Eco-Friendly Business Certified",
  "Safety Standards Compliant",
  "Continuing Education Accredited",
]

export default function AwardsSection() {
  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Awards & Recognition</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Our commitment to excellence has been recognized by industry leaders and satisfied clients
          </p>
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {awards.map((award, index) => {
            const Icon = award.icon
            return (
              <Card key={index} className="hover-lift transition-all duration-300 text-center border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-sm text-primary font-medium mb-2">{award.year}</div>
                  <h3 className="font-semibold text-lg mb-3 text-foreground">{award.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{award.organization}</p>
                  <p className="text-xs text-muted-foreground text-pretty">{award.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Certifications */}
        <Card className="bg-white border-0 shadow-xl">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h3 className="font-serif text-3xl font-bold mb-4 text-foreground">Professional Certifications</h3>
              <p className="text-muted-foreground text-pretty">
                We maintain the highest professional standards through continuous certification and training
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 bg-gradient-secondary rounded-lg">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
