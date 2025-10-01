"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Navigation, Car, Train } from "lucide-react"

export default function MapSection() {
  return (
    <section className="py-20 bg-gradient-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">Visit Our Location</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Find us in the heart of the luxury district, easily accessible by car or public transport
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Placeholder */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden border-0 shadow-xl">
              <CardContent className="p-0">
                <div className="relative h-96 bg-gray-200 flex items-center justify-center">
                  {/* Map placeholder - in a real app, you'd integrate with Google Maps or similar */}
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-xl text-foreground mb-2">Interactive Map</h3>
                    <p className="text-muted-foreground">123 Beauty Street, Luxury District, LD 12345</p>
                    <Button className="mt-4 bg-primary hover:bg-primary/90">
                      <Navigation className="w-4 h-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Location Details */}
          <div className="space-y-6">
            {/* Address Card */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg text-foreground">Address</h3>
                </div>
                <div className="space-y-2 text-muted-foreground">
                  <p>Luxe Beauty Parlor</p>
                  <p>123 Beauty Street</p>
                  <p>Luxury District, LD 12345</p>
                  <p>United States</p>
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                >
                  <Navigation className="w-4 h-4 mr-2" />
                  Open in Maps
                </Button>
              </CardContent>
            </Card>

            {/* Transportation */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4 text-foreground">Getting Here</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Car className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium text-foreground">By Car</h4>
                      <p className="text-sm text-muted-foreground">
                        Free valet parking available. Easy access from Highway 101.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Train className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium text-foreground">Public Transit</h4>
                      <p className="text-sm text-muted-foreground">
                        Metro Station is 2 blocks away. Bus routes 15, 22, and 45 stop nearby.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Landmarks */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4 text-foreground">Nearby Landmarks</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Luxury Shopping Center (2 blocks)</li>
                  <li>• Grand Hotel (1 block)</li>
                  <li>• City Park (3 blocks)</li>
                  <li>• Financial District (5 minutes)</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
