import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Calendar, MessageCircle, Clock } from "lucide-react"

export default function BookingCTA() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Ready to Book Your Service?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Choose your preferred way to book and let us take care of the rest
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="hover-lift transition-all duration-300 text-center">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">Online Booking</h3>
              <p className="text-muted-foreground text-sm mb-4">Book instantly 24/7 through our online system</p>
              <Button className="w-full bg-primary hover:bg-primary/90">Book Online</Button>
            </CardContent>
          </Card>

          <Card className="hover-lift transition-all duration-300 text-center">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">Call Us</h3>
              <p className="text-muted-foreground text-sm mb-4">Speak directly with our booking specialists</p>
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
              >
                (555) 123-4567
              </Button>
            </CardContent>
          </Card>

          <Card className="hover-lift transition-all duration-300 text-center">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">Live Chat</h3>
              <p className="text-muted-foreground text-sm mb-4">Get instant help from our support team</p>
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
              >
                Start Chat
              </Button>
            </CardContent>
          </Card>

          <Card className="hover-lift transition-all duration-300 text-center">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">Walk-ins Welcome</h3>
              <p className="text-muted-foreground text-sm mb-4">Visit us directly during business hours</p>
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
              >
                View Hours
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Special Offers */}
        <div className="bg-gradient-primary rounded-2xl p-8 text-center text-white">
          <h3 className="font-serif text-3xl font-bold mb-4">First-Time Client Special</h3>
          <p className="text-xl mb-6 opacity-90">Get 20% off your first service when you book this month</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4">
              Claim Your Discount
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary px-8 py-4 bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
