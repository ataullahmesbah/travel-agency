"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { getListingById } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { StarRating } from "@/components/star-rating"
import { ChevronLeft, Lock, ShieldCheck } from "lucide-react"

const SERVICE_FEE_RATE = 0.1

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)
}

export function CheckoutClient() {
  const router = useRouter()
  const params = useSearchParams()
  const id = params.get("listing") ?? ""
  const qty = Math.max(1, Number(params.get("qty") ?? "1"))
  const units = Math.max(1, Number(params.get("units") ?? "1"))
  const listing = getListingById(id)

  const [submitting, setSubmitting] = useState(false)

  if (!listing) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-heading text-2xl font-semibold">We couldn&apos;t find that booking</h1>
        <p className="mt-2 text-muted-foreground">The listing you tried to book is no longer available.</p>
        <Button asChild className="mt-6">
          <Link href="/browse">Browse trips</Link>
        </Button>
      </div>
    )
  }

  const unitLabel =
    listing.type === "hotel" ? "nights" : listing.type === "flight" ? "seats" : listing.type === "event" ? "tickets" : "travelers"

  const subtotal = listing.price * qty * units
  const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE)
  const total = subtotal + serviceFee

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    // Simulated payment. Replace with Stripe Checkout once the integration is connected.
    setTimeout(() => {
      const ref = `TRV-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      router.push(`/booking/confirmation?ref=${ref}&listing=${listing.id}`)
    }, 1200)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <Link
        href={`/listing/${listing.id}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        Back to listing
      </Link>

      <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight">Confirm and pay</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_400px]">
        <form onSubmit={handleSubmit} className="space-y-8">
          <section>
            <h2 className="font-heading text-lg font-semibold">Trip details</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First name</Label>
                <Input id="firstName" required placeholder="Jane" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last name</Label>
                <Input id="lastName" required placeholder="Doe" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="jane@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" required placeholder="+1 555 000 0000" />
              </div>
            </div>
          </section>

          <Separator />

          <section>
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-lg font-semibold">Payment</h2>
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <Lock className="size-3.5" /> Secured
              </span>
            </div>

            <div className="mt-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="card">Card number</Label>
                <Input id="card" required inputMode="numeric" placeholder="4242 4242 4242 4242" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="exp">Expiry</Label>
                  <Input id="exp" required placeholder="MM / YY" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" required inputMode="numeric" placeholder="123" />
                </div>
              </div>
            </div>

            <p className="mt-4 rounded-lg border border-dashed border-border bg-muted/40 p-3 text-xs text-muted-foreground">
              This is a simulated checkout. Connect the Stripe integration to process real, secure payments.
            </p>
          </section>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? "Processing..." : `Pay ${formatPrice(total)}`}
          </Button>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Card className="overflow-hidden p-0">
            <div className="flex gap-4 p-4">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
                <Image src={listing.image || "/placeholder.svg"} alt={listing.title} fill className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{listing.location}</p>
                <h3 className="truncate font-medium">{listing.title}</h3>
                <div className="mt-1">
                  <StarRating rating={listing.rating} size={12} />
                </div>
              </div>
            </div>

            <Separator />

            <div className="space-y-3 p-4 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>
                  {formatPrice(listing.price)} x {qty} {unitLabel}
                  {units > 1 ? ` x ${units}` : ""}
                </span>
                <span className="text-foreground">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Service fee</span>
                <span className="text-foreground">{formatPrice(serviceFee)}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between font-semibold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t border-border bg-muted/40 p-4 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" />
              Free cancellation within 24 hours of booking.
            </div>
          </Card>
        </aside>
      </div>
    </div>
  )
}
