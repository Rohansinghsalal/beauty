import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, Clock, MessageCircle, Calendar } from "lucide-react"

const contactMethods = [
  {
    icon: Phone,
    title: "Call Us",
    primary: "(555) 123-4567",
    secondary: "Mon-Fri: 9AM-8PM, Sat-Sun: 10AM-6PM",
    description: "Speak directly with our booking specialists",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: Mail,
    title: "Email Us",
    primary: "info@luxebeauty.com",
    secondary: "We respond within 24 hours",
    description: "Send us your questions or booking requests",
    color: "bg-green-50 text-green-600",
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    primary: "Available 24/7",
    secondary: "Instant responses",
    description: "Get immediate help from our support team",
    color: "bg-purple-50 text-purple-600",
  },
  {
    icon: Calendar,
    title: "Online Booking",
    primary: "Book Instantly",
    secondary: "24/7 availability",
    description: "Schedule your appointment anytime",
    color: "bg-orange-50 text-orange-600",
  },
]

const businessHours = [
  { day: "Monday - Friday", hours: "9:00 AM - 8:00 PM" },
  { day: "Saturday", hours: "10:00 AM - 6:00 PM" },
  { day: "Sunday", hours: "10:00 AM - 6:00 PM" },
  { day: "Holidays", hours: "By Appointment Only" },
]

export default function ContactInfo() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Contact Information</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Multiple ways to reach us - choose what works best for you
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <Card key={index} className="hover-lift transition-all duration-300 text-center border-0 shadow-lg">
                <CardContent className="p-6">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${method.color}`}
                  >
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold text-lg mb-3 text-foreground">{method.title}</h3>
                  <p className="font-medium text-primary mb-2">{method.primary}</p>
                  <p className="text-sm text-muted-foreground mb-3">{method.secondary}</p>
                  <p className="text-xs text-muted-foreground text-pretty">{method.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Location & Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Location */}
          <Card className="bg-gradient-secondary border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Our Location</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-lg text-foreground mb-2">Luxe Beauty Parlor</h4>
                  <p className="text-muted-foreground">
                    123 Beauty Street
                    <br />
                    Luxury District, LD 12345
                    <br />
                    United States
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-semibold text-foreground mb-2">Parking & Accessibility</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Free valet parking available</li>
                    <li>• Wheelchair accessible entrance</li>
                    <li>• Public transportation nearby</li>
                    <li>• Easy highway access</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Business Hours */}
          <Card className="bg-gradient-secondary border-0 shadow-lg">
            <CardContent className="p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Business Hours</h3>
              </div>

              <div className="space-y-4">
                {businessHours.map((schedule, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-gray-200 last:border-b-0"
                  >
                    <span className="font-medium text-foreground">{schedule.day}</span>
                    <span className="text-muted-foreground">{schedule.hours}</span>
                  </div>
                ))}

                <div className="pt-4 mt-6 border-t border-gray-200">
                  <p className="text-sm text-muted-foreground text-pretty">
                    <strong>Note:</strong> We recommend booking in advance to ensure availability. Walk-ins are welcome
                    but may experience longer wait times during peak hours.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
