import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import ContactHero from "@/components/contact-hero"
import ContactForm from "@/components/contact-form"
import ContactInfo from "@/components/contact-info"
import BookingSection from "@/components/booking-section"
import MapSection from "@/components/map-section"
import PageLoader from "@/components/page-loader"

export const metadata = {
  title: "Contact Us - Luxe Beauty Parlor | Book Your Appointment",
  description:
    "Get in touch with Luxe Beauty Parlor. Book your appointment, ask questions, or visit our luxury spa location. We're here to help you look and feel your best.",
}

export default function ContactPage() {
  return (
    <>
      <PageLoader />
      <main className="min-h-screen">
        <Navigation />
        <ContactHero />
        <ContactInfo />
        <BookingSection />
        <ContactForm />
        <MapSection />
        <Footer />
      </main>
    </>
  )
}
