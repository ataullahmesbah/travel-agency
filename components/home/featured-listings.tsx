import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getFeaturedListings } from "@/lib/data"
import { ListingCard } from "@/components/listing-card"
import { Button } from "@/components/ui/button"

export function FeaturedListings() {
  const featured = getFeaturedListings()

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="font-heading text-3xl font-semibold text-balance sm:text-4xl">
            Featured experiences
          </h2>
          <p className="mt-2 max-w-lg text-pretty text-muted-foreground">
            Handpicked stays, tours, and deals our travelers love most right now.
          </p>
        </div>
        <Button variant="ghost" asChild className="hidden shrink-0 gap-2 sm:flex">
          <Link href="/browse">
            View all
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {featured.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>

      <div className="mt-8 sm:hidden">
        <Button variant="outline" asChild className="w-full gap-2">
          <Link href="/browse">
            View all experiences
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
