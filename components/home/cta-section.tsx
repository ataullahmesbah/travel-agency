import Link from "next/link"
import { Search, ShieldCheck, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

const steps = [
  {
    icon: Search,
    title: "Discover",
    description: "Search thousands of stays, tours, events, and flight deals from trusted agencies.",
  },
  {
    icon: Sparkles,
    title: "Book in minutes",
    description: "Pick your dates, choose your options, and reserve instantly with secure checkout.",
  },
  {
    icon: ShieldCheck,
    title: "Travel protected",
    description: "Every booking is backed by verified agencies and our traveler protection promise.",
  },
]

export function CtaSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-8 sm:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon
          return (
            <div key={step.title} className="flex flex-col items-start gap-3">
              <span className="flex size-12 items-center justify-center rounded-xl bg-accent/20 text-accent-foreground">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="font-heading text-xl text-foreground">{step.title}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{step.description}</p>
            </div>
          )
        })}
      </div>

      <div className="mt-12 flex flex-col items-center gap-5 rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground sm:py-16">
        <h2 className="max-w-2xl font-heading text-3xl font-semibold text-balance sm:text-4xl">
          Ready to plan your next adventure?
        </h2>
        <p className="max-w-xl text-pretty leading-relaxed text-primary-foreground/85">
          Join thousands of travelers booking smarter with Voyari. Your perfect trip is just a
          search away.
        </p>
        <Button size="lg" variant="secondary" asChild className="mt-2">
          <Link href="/browse">Start exploring</Link>
        </Button>
      </div>
    </section>
  )
}
