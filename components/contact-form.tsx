"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Send, MessageCircle } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    newsletter: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-2xl">
                <MessageCircle className="w-6 h-6 text-primary" />
                <span>Send Us a Message</span>
              </CardTitle>
              <p className="text-muted-foreground">Have questions or special requests? We'd love to hear from you.</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">First Name *</label>
                    <Input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      placeholder="Enter your first name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Last Name *</label>
                    <Input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      placeholder="Enter your last name"
                      required
                    />
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                  <Select onValueChange={(value) => handleInputChange("subject", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="booking">Booking Inquiry</SelectItem>
                      <SelectItem value="services">Service Information</SelectItem>
                      <SelectItem value="pricing">Pricing Questions</SelectItem>
                      <SelectItem value="complaint">Complaint or Concern</SelectItem>
                      <SelectItem value="compliment">Compliment or Feedback</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Message *</label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Tell us how we can help you..."
                    rows={5}
                    required
                  />
                </div>

                {/* Newsletter Checkbox */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="newsletter"
                    checked={formData.newsletter}
                    onCheckedChange={(checked) => handleInputChange("newsletter", checked as boolean)}
                  />
                  <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                    Subscribe to our newsletter for beauty tips and special offers
                  </label>
                </div>

                {/* Submit Button */}
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 py-3">
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  We typically respond within 24 hours during business days.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-3xl font-bold mb-6 text-foreground">Frequently Asked Questions</h3>
              <p className="text-muted-foreground text-pretty">
                Find quick answers to common questions about our services and policies.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  question: "How far in advance should I book?",
                  answer:
                    "We recommend booking 1-2 weeks in advance for regular services and 3-4 weeks for special occasions like weddings.",
                },
                {
                  question: "What is your cancellation policy?",
                  answer:
                    "Please provide at least 24 hours notice for cancellations. Same-day cancellations may incur a fee.",
                },
                {
                  question: "Do you offer group bookings?",
                  answer:
                    "Yes! We offer special group packages for bridal parties, birthdays, and corporate events. Contact us for details.",
                },
                {
                  question: "What payment methods do you accept?",
                  answer:
                    "We accept cash, all major credit cards, and digital payments. Gift cards are also available for purchase.",
                },
                {
                  question: "Do you offer consultations?",
                  answer:
                    "Yes, we offer complimentary consultations for all new clients to discuss your needs and preferences.",
                },
              ].map((faq, index) => (
                <Card key={index} className="bg-gradient-secondary border-0">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-3 text-foreground">{faq.question}</h4>
                    <p className="text-muted-foreground text-pretty">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-primary text-white border-0">
              <CardContent className="p-6 text-center">
                <h4 className="font-semibold text-lg mb-3">Still Have Questions?</h4>
                <p className="mb-4 opacity-90">Our friendly staff is here to help with any questions you may have.</p>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary bg-transparent"
                >
                  Call (555) 123-4567
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
