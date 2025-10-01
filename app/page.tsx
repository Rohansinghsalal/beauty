import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import HeroSection from "@/components/hero-section"
import MovingTextScroller from "@/components/moving-text-scroller"
import ServicesOverview from "@/components/services-overview"
import AboutPreview from "@/components/about-preview"
import StatsSection from "@/components/stats-section"
import GalleryPreview from "@/components/gallery-preview"
import TestimonialsSection from "@/components/testimonials-section"
import CTASection from "@/components/cta-section"
import PageLoader from "@/components/page-loader"

export default function HomePage() {
  return (
    <>
      <PageLoader />
      <main className="min-h-screen">
        <Navigation />
        <HeroSection />
        <MovingTextScroller />
        <div className="bg-white">
          <ServicesOverview />
        </div>
        <AboutPreview />
        <div className="bg-white">
          <MovingTextScroller />
        </div>
        <div className="bg-[#F5F5F5]">
          <StatsSection />
        </div>
        <div className="bg-white">
          <GalleryPreview />
        </div>
        <div className="bg-[#F5F5F5]">
          <TestimonialsSection />
        </div>
        <div className="bg-white">
          <CTASection />
        </div>
        <Footer />
      </main>
    </>
  )
}
