import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ServicesHero from "@/components/services-hero"
import ServicesList from "@/components/services-list"
import ServicePackages from "@/components/service-packages"
import BookingCTA from "@/components/booking-cta"
import PageLoader from "@/components/page-loader"

export const metadata = {
  title: "Premium Beauty Services - Luxe Beauty Parlor",
  description:
    "Discover our comprehensive range of beauty and wellness services including facial treatments, hair styling, body treatments, nail care, and wellness therapy.",
}

export default function ServicesPage() {
  return (
    <>
      <PageLoader />
      <main className="min-h-screen">
        <Navigation />
        <ServicesHero />
        <ServicesList />
        <ServicePackages />
        <BookingCTA />
        <Footer />
      </main>
    </>
  )
}
