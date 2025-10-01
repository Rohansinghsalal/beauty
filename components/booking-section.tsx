"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, User, Star } from "lucide-react"

const quickBookingServices = [
  {
    name: "Express Facial",
    duration: "45 min",
    price: "$95",
    popular: true,
    description: "Quick refresh facial perfect for busy schedules",
  },
  {
    name: "Hair Cut & Style",
    duration: "90 min",
    price: "$85",
    popular: true,
    description: "Professional cut and styling service",
  },
  {
    name: "Manicure & Pedicure",
    duration: "75 min",
    price: "$120",
    popular: false,
    description: "Complete nail care for hands and feet",
  },
  {
    name: "Relaxing Massage",
    duration: "60 min",
    price: "$130",
    popular: true,
    description: "Swedish massage for ultimate relaxation",
  },
]

const availableSlots = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM"]

export default function BookingSection() {
  const [selectedService, setSelectedService] = useState<string | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)

  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Quick Booking</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Book your favorite services instantly with our quick booking system
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Service Selection */}
          <Card className="lg:col-span-2 border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-primary" />
                <span>Popular Services</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {quickBookingServices.map((service, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                    selectedService === service.name
                      ? "border-primary bg-primary/5"
                      : "border-gray-200 hover:border-primary/50"
                  }`}
                  onClick={() => setSelectedService(service.name)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="font-semibold text-lg text-foreground">{service.name}</h3>
                      {service.popular && <Badge className="bg-primary text-white text-xs">Popular</Badge>}
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-xl text-primary">{service.price}</div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-1" />
                        {service.duration}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-pretty">{service.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Booking Summary */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span>Book Now</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Selected Service */}
              <div>
                <h4 className="font-semibold mb-3 text-foreground">Selected Service</h4>
                {selectedService ? (
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <div className="font-medium text-foreground">{selectedService}</div>
                    <div className="text-sm text-muted-foreground">
                      {quickBookingServices.find((s) => s.name === selectedService)?.duration} •{" "}
                      {quickBookingServices.find((s) => s.name === selectedService)?.price}
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground text-sm">Please select a service above</p>
                )}
              </div>

              {/* Time Selection */}
              {selectedService && (
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Available Times Today</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {availableSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 text-sm rounded-lg border transition-colors duration-200 ${
                          selectedTime === time
                            ? "border-primary bg-primary text-white"
                            : "border-gray-200 hover:border-primary text-foreground"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Staff Preference */}
              {selectedService && (
                <div>
                  <h4 className="font-semibold mb-3 text-foreground">Staff Preference</h4>
                  <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Any available specialist</span>
                  </div>
                </div>
              )}

              {/* Book Button */}
              <Button
                className="w-full bg-primary hover:bg-primary/90 py-3"
                disabled={!selectedService || !selectedTime}
              >
                {selectedService && selectedTime ? "Complete Booking" : "Select Service & Time"}
              </Button>

              {/* Alternative Options */}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <Button variant="outline" className="w-full bg-transparent">
                  Call to Book: (555) 123-4567
                </Button>
                <Button variant="ghost" className="w-full text-primary">
                  View Full Service Menu
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
