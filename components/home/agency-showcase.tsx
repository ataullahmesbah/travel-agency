import { BadgeCheck } from "lucide-react"
import { agencies } from "@/lib/data"
import { StarRating } from "@/components/star-rating"

export function AgencyShowcase() {
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-semibold text-balance sm:text-4xl">
            Trusted travel agencies
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-pretty text-muted-foreground">
            Every listing comes from a vetted agency, so you can book with total confidence.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {agencies.map((agency) => (
            <div
              key={agency.id}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex size-11 items-center justify-center rounded-full text-lg font-semibold text-primary-foreground"
                  style={{ backgroundColor: agency.logoColor }}
                  aria-hidden="true"
                >
                  {agency.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <h3 className="truncate font-medium text-card-foreground">{agency.name}</h3>
                    {agency.verified && (
                      <BadgeCheck className="size-4 shrink-0 text-primary" aria-label="Verified agency" />
                    )}
                  </div>
                  <StarRating rating={agency.rating} reviewCount={agency.reviewCount} />
                </div>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">{agency.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
