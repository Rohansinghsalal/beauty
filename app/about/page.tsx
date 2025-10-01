import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import AboutHero from "@/components/about-hero"
import OurStory from "@/components/our-story"
import TeamSection from "@/components/team-section"
import ValuesSection from "@/components/values-section"
import AwardsSection from "@/components/awards-section"
import PageLoader from "@/components/page-loader"

export const metadata = {
  title: "About Us - Luxe Beauty Parlor | Our Story & Team",
  description:
    "Learn about Luxe Beauty Parlor, our experienced team of beauty professionals, and our commitment to excellence in beauty and wellness services.",
}

export default function AboutPage() {
  return (
    <>
      <PageLoader />
      <main className="min-h-screen">
        <Navigation />
        <AboutHero />
        <OurStory />
        <ValuesSection />
        <TeamSection />
        <AwardsSection />
        <Footer />
      </main>
    </>
  )
}
