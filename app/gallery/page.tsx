import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import GalleryHero from "@/components/gallery-hero"
import GalleryGrid from "@/components/gallery-grid"
import BeforeAfter from "@/components/before-after"
import ClientShowcase from "@/components/client-showcase"
import PageLoader from "@/components/page-loader"

export const metadata = {
  title: "Gallery - Luxe Beauty Parlor | See Our Work",
  description:
    "Browse our gallery of beautiful transformations, luxury facilities, and professional beauty treatments at Luxe Beauty Parlor.",
}

export default function GalleryPage() {
  return (
    <>
      <PageLoader />
      <main className="min-h-screen">
        <Navigation />
        <GalleryHero />
        <GalleryGrid />
        <BeforeAfter />
        <ClientShowcase />
        <Footer />
      </main>
    </>
  )
}
