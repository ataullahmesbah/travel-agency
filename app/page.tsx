import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Hero } from "@/components/home/hero"
import { CategoryGrid } from "@/components/home/category-grid"
import { FeaturedListings } from "@/components/home/featured-listings"
import { AgencyShowcase } from "@/components/home/agency-showcase"
import { CtaSection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <CategoryGrid />
        <FeaturedListings />
        <AgencyShowcase />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  )
}
