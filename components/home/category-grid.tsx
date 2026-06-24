import Link from "next/link"
import { Building2, Compass, PartyPopper, Plane } from "lucide-react"

const categories = [
  {
    type: "hotel",
    label: "Hotels & Stays",
    description: "Luxury suites to jungle villas",
    icon: Building2,
  },
  {
    type: "tour",
    label: "Tours & Trips",
    description: "Guided adventures worldwide",
    icon: Compass,
  },
  {
    type: "event",
    label: "Events",
    description: "Festivals, parades & shows",
    icon: PartyPopper,
  },
  {
    type: "flight",
    label: "Flight Deals",
    description: "Bundled fares from agencies",
    icon: Plane,
  },
]

export function CategoryGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {categories.map((cat) => {
          const Icon = cat.icon
          return (
            <Link
              key={cat.type}
              href={`/browse?type=${cat.type}`}
              className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-lg text-card-foreground">{cat.label}</h3>
                <p className="text-sm text-muted-foreground">{cat.description}</p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
