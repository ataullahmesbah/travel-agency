import { notFound } from "next/navigation"
import Link from "next/link"
import {
  BadgeCheck,
  Check,
  ChevronRight,
  Clock,
  MapPin,
  Plane,
  Users,
} from "lucide-react"
import { getAgencyById, getListingById, listingTypeMeta } from "@/lib/data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ListingGallery } from "@/components/listing/listing-gallery"
import { BookingWidget } from "@/components/listing/booking-widget"
import { StarRating } from "@/components/star-rating"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const listing = getListingById(id)
  if (!listing) notFound()

  const agency = getAgencyById(listing.agencyId)
  const meta = listingTypeMeta[listing.type]
  const d = listing.details

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-4 flex items-center gap-1 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <ChevronRight className="size-3.5" />
            <Link href={`/browse?type=${listing.type}`} className="hover:text-foreground">
              {meta.plural}
            </Link>
            <ChevronRight className="size-3.5" />
            <span className="truncate text-foreground">{listing.title}</span>
          </nav>

          {/* Title block */}
          <div className="mb-5 flex flex-col gap-2">
            <Badge className="w-fit">{meta.label}</Badge>
            <h1 className="font-heading text-3xl font-semibold text-balance sm:text-4xl">
              {listing.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
              <StarRating rating={listing.rating} reviewCount={listing.reviewCount} />
              <span className="flex items-center gap-1">
                <MapPin className="size-4" />
                {listing.location}, {listing.country}
              </span>
            </div>
          </div>

          <ListingGallery images={listing.gallery} title={listing.title} />

          {/* Two-column body */}
          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
            <div>
              {/* Agency */}
              {agency && (
                <Link
                  href="/agencies"
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <span
                    className="flex size-12 items-center justify-center rounded-full text-lg font-semibold text-primary-foreground"
                    style={{ backgroundColor: agency.logoColor }}
                    aria-hidden="true"
                  >
                    {agency.name.charAt(0)}
                  </span>
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-medium text-card-foreground">Offered by {agency.name}</span>
                      {agency.verified && <BadgeCheck className="size-4 text-primary" />}
                    </div>
                    <StarRating rating={agency.rating} reviewCount={agency.reviewCount} />
                  </div>
                </Link>
              )}

              {/* Quick facts */}
              <div className="mt-6 flex flex-wrap gap-6 text-sm">
                {typeof d.guests === "number" && (
                  <Fact icon={Users} label={`${d.guests} guests`} />
                )}
                {typeof d.bedrooms === "number" && (
                  <Fact icon={Check} label={`${d.bedrooms} bedroom${d.bedrooms > 1 ? "s" : ""}`} />
                )}
                {typeof d.durationDays === "number" && (
                  <Fact icon={Clock} label={`${d.durationDays} days`} />
                )}
                {typeof d.groupSize === "number" && (
                  <Fact icon={Users} label={`Max ${d.groupSize} people`} />
                )}
                {d.from && d.to && (
                  <Fact icon={Plane} label={`${d.from} → ${d.to}${d.stops === 0 ? " · nonstop" : ` · ${d.stops} stop`}`} />
                )}
                {d.airline && <Fact icon={Plane} label={`${d.airline} · ${d.cabin}`} />}
              </div>

              <Separator className="my-7" />

              <section>
                <h2 className="font-heading text-2xl">About this {meta.label.toLowerCase()}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{listing.description}</p>
              </section>

              <Separator className="my-7" />

              <section>
                <h2 className="font-heading text-2xl">Highlights</h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {listing.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="text-sm text-foreground">{h}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <Separator className="my-7" />

              <section>
                <h2 className="font-heading text-2xl">What&apos;s included</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {listing.amenities.map((a) => (
                    <Badge key={a} variant="secondary" className="rounded-full px-3 py-1 font-normal">
                      {a}
                    </Badge>
                  ))}
                </div>
              </section>

              {listing.reviews.length > 0 && (
                <>
                  <Separator className="my-7" />
                  <section>
                    <h2 className="font-heading text-2xl">Traveler reviews</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {listing.reviews.map((r) => (
                        <div key={r.id} className="rounded-xl border border-border bg-card p-4">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-card-foreground">{r.author}</span>
                            <StarRating rating={r.rating} />
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {r.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              )}
            </div>

            {/* Sticky booking widget */}
            <div className="lg:relative">
              <div className="lg:sticky lg:top-24">
                <BookingWidget listing={listing} />
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}

function Fact({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
}) {
  return (
    <span className="flex items-center gap-2 text-foreground">
      <Icon className="size-4 text-primary" />
      {label}
    </span>
  )
}
