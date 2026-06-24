import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"
import type { Listing } from "@/lib/types"
import { formatPrice, getAgencyById, listingTypeMeta } from "@/lib/data"
import { StarRating } from "@/components/star-rating"
import { Badge } from "@/components/ui/badge"

export function ListingCard({ listing }: { listing: Listing }) {
  const agency = getAgencyById(listing.agencyId)
  const meta = listingTypeMeta[listing.type]

  return (
    <Link
      href={`/listing/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.image || "/placeholder.svg"}
          alt={listing.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute left-3 top-3 bg-card/90 text-card-foreground backdrop-blur-sm hover:bg-card/90">
          {meta.label}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">
            {listing.location}, {listing.country}
          </span>
        </div>

        <h3 className="font-heading text-lg leading-snug text-balance text-card-foreground">
          {listing.title}
        </h3>

        {agency && (
          <p className="text-xs text-muted-foreground">
            by <span className="font-medium text-foreground">{agency.name}</span>
          </p>
        )}

        <div className="mt-auto flex items-end justify-between pt-2">
          <StarRating rating={listing.rating} reviewCount={listing.reviewCount} />
          <div className="text-right">
            <span className="font-heading text-xl text-card-foreground">{formatPrice(listing.price)}</span>
            <span className="block text-xs text-muted-foreground">{meta.unitLabel}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
