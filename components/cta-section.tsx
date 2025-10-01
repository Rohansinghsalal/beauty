import { Button } from "@/components/ui/button"
import { Phone, Calendar, MapPin } from "lucide-react"

export default function CTASection() {
  return (
    <section className="py-20 gradient-primary relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-40 h-40 border border-white rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 border border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center text-white">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Look?</h2>
          <p className="text-xl mb-12 max-w-3xl mx-auto text-pretty opacity-90">
            Book your appointment today and experience the luxury of professional beauty treatments in our premium spa
            environment
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
              <Calendar className="w-5 h-5 mr-2" />
              Book Appointment
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg bg-transparent"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call (555) 123-4567
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <MapPin className="w-8 h-8 mx-auto mb-3 opacity-90" />
              <h3 className="font-semibold text-lg mb-2">Visit Our Spa</h3>
              <p className="opacity-90">123 Beauty Street, Luxury District</p>
            </div>
            <div className="text-center">
              <Phone className="w-8 h-8 mx-auto mb-3 opacity-90" />
              <h3 className="font-semibold text-lg mb-2">Call Us</h3>
              <p className="opacity-90">(555) 123-4567</p>
            </div>
            <div className="text-center">
              <Calendar className="w-8 h-8 mx-auto mb-3 opacity-90" />
              <h3 className="font-semibold text-lg mb-2">Book Online</h3>
              <p className="opacity-90">24/7 Online Booking</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
