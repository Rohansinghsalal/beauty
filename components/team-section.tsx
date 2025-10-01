"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Award, Calendar } from "lucide-react"

const teamMembers = [
  {
    id: 1,
    name: "Maria Gonzalez",
    role: "Founder & Master Stylist",
    image: "/professional-headshot-of-happy-woman.jpg",
    experience: "15+ years",
    specialties: ["Hair Styling", "Color Specialist", "Bridal Services"],
    bio: "Maria founded Luxe Beauty with a vision to create a sanctuary where beauty meets wellness. Her expertise in hair styling and color has earned her recognition as one of the city's top stylists.",
    certifications: ["Master Colorist", "Bridal Specialist", "Salon Management"],
    rating: 4.9,
  },
  {
    id: 2,
    name: "Dr. Sarah Chen",
    role: "Lead Aesthetician",
    image: "/smiling-woman-headshot.png",
    experience: "12+ years",
    specialties: ["Anti-Aging Treatments", "Acne Solutions", "Chemical Peels"],
    bio: "Dr. Chen brings medical expertise to our skincare treatments. Her background in dermatology ensures safe and effective results for all skin types.",
    certifications: ["Licensed Aesthetician", "Chemical Peel Specialist", "Microdermabrasion Certified"],
    rating: 4.8,
  },
  {
    id: 3,
    name: "Isabella Rodriguez",
    role: "Senior Massage Therapist",
    image: "/professional-headshot-of-confident-woman.jpg",
    experience: "10+ years",
    specialties: ["Deep Tissue Massage", "Hot Stone Therapy", "Aromatherapy"],
    bio: "Isabella's healing touch and extensive knowledge of massage techniques provide clients with therapeutic relief and deep relaxation.",
    certifications: ["Licensed Massage Therapist", "Hot Stone Certified", "Aromatherapy Specialist"],
    rating: 4.9,
  },
  {
    id: 4,
    name: "Emma Thompson",
    role: "Nail Artist & Technician",
    image: "/professional-headshot-of-elegant-woman.jpg",
    experience: "8+ years",
    specialties: ["Nail Art", "Gel Extensions", "Pedicure Specialist"],
    bio: "Emma's artistic flair and attention to detail make her nail services truly exceptional. She stays current with the latest trends and techniques.",
    certifications: ["Nail Technician License", "Gel Extension Specialist", "Nail Art Certified"],
    rating: 4.7,
  },
]

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<number | null>(null)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Meet Our Expert Team</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Our certified professionals bring years of experience and passion to deliver exceptional beauty services
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {teamMembers.map((member) => (
            <Card
              key={member.id}
              className={`hover-lift transition-all duration-300 cursor-pointer ${
                selectedMember === member.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setSelectedMember(selectedMember === member.id ? null : member.id)}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium text-foreground">
                    {member.experience}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-xl mb-2 text-foreground">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>

                  <div className="flex items-center space-x-1 mb-3">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{member.rating}</span>
                    <span className="text-sm text-muted-foreground">rating</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {member.specialties.slice(0, 2).map((specialty, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {specialty}
                      </Badge>
                    ))}
                    {member.specialties.length > 2 && (
                      <Badge variant="outline" className="text-xs">
                        +{member.specialties.length - 2} more
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Selected Member Details */}
        {selectedMember && (
          <Card className="bg-gradient-secondary border-0 shadow-xl animate-fade-in-up">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h3 className="font-serif text-3xl font-bold mb-2 text-foreground">
                      {teamMembers.find((m) => m.id === selectedMember)?.name}
                    </h3>
                    <p className="text-primary text-lg font-medium mb-4">
                      {teamMembers.find((m) => m.id === selectedMember)?.role}
                    </p>
                    <p className="text-muted-foreground text-pretty">
                      {teamMembers.find((m) => m.id === selectedMember)?.bio}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-foreground">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      {teamMembers
                        .find((m) => m.id === selectedMember)
                        ?.specialties.map((specialty, idx) => (
                          <Badge key={idx} className="bg-primary text-white">
                            {specialty}
                          </Badge>
                        ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-foreground flex items-center">
                      <Award className="w-5 h-5 mr-2 text-primary" />
                      Certifications
                    </h4>
                    <ul className="space-y-2">
                      {teamMembers
                        .find((m) => m.id === selectedMember)
                        ?.certifications.map((cert, idx) => (
                          <li key={idx} className="text-muted-foreground flex items-center">
                            <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                            {cert}
                          </li>
                        ))}
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">Client Rating</span>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="font-bold">{teamMembers.find((m) => m.id === selectedMember)?.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span>Book with {teamMembers.find((m) => m.id === selectedMember)?.name.split(" ")[0]}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  )
}
