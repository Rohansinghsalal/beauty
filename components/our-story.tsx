"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Target, Eye } from "lucide-react"

export default function OurStory() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Our Story</h2>
              <p className="text-xl text-muted-foreground text-pretty mb-6">
                Founded in 2009 with a vision to redefine luxury beauty services, Luxe Beauty Parlor has grown from a
                small neighborhood salon to the city's premier destination for beauty and wellness.
              </p>
              <p className="text-muted-foreground text-pretty mb-6">
                Our journey began when our founder, Maria Gonzalez, recognized the need for a beauty parlor that
                combined professional expertise with genuine care for each client's unique needs. What started as a
                dream has evolved into a sanctuary where beauty meets wellness.
              </p>
              <p className="text-muted-foreground text-pretty">
                Today, we continue to push the boundaries of beauty innovation while maintaining the personal touch that
                has made us a trusted name in the industry. Every treatment, every service, and every interaction is
                designed to exceed your expectations.
              </p>
            </div>

            {/* Mission & Vision Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gradient-secondary border-0">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3 text-foreground">Our Mission</h3>
                  <p className="text-muted-foreground text-pretty">
                    To enhance natural beauty through professional expertise, premium products, and personalized care in
                    a luxurious environment.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-secondary border-0">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3 text-foreground">Our Vision</h3>
                  <p className="text-muted-foreground text-pretty">
                    To be the leading beauty destination that sets industry standards for excellence, innovation, and
                    client satisfaction.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <img
                  src="/luxury-spa-treatment-room-with-elegant-decor.jpg"
                  alt="Our facility"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="/professional-facial-treatment-being-performed.jpg"
                  alt="Professional treatment"
                  className="w-full h-48 object-cover rounded-2xl shadow-lg"
                />
              </div>
              <div className="space-y-6 mt-12">
                <img
                  src="/modern-hair-salon-with-styling-chairs.jpg"
                  alt="Hair salon"
                  className="w-full h-48 object-cover rounded-2xl shadow-lg"
                />
                <img
                  src="/luxury-spa-reception-area-with-modern-design.jpg"
                  alt="Reception area"
                  className="w-full h-64 object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>

            {/* Floating Element */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
              <Sparkles className="w-12 h-12 text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
