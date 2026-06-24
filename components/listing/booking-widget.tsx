"use client"

import { useRouter } from "next/navigation"
import { useMemo, useState } from "react"
import { CalendarDays, ShieldCheck, Users } from "lucide-react"
import type { Listing } from "@/lib/types"
import { formatPrice, listingTypeMeta } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"

const SERVICE_FEE_RATE = 0.1

export function BookingWidget({ listing }: { listing: Listing }) {
  const router = useRouter()
  const meta = listingTypeMeta[listing.type]
  const isStay = listing.type === "hotel"
  const isDated = listing.type === "tour" || listing.type === "event"

  const today = new Date().toISOString().split("T")[0]
  const [startDate, setStartDate] = useState(listing.details.startDate ?? "")
  const [endDate, setEndDate] = useState("")
  const [guests, setGuests] = useState(1)

  // Units drive the price: nights for hotels, otherwise number of travelers/tickets.
  const units = useMemo(() => {
    if (isStay && startDate && endDate) {
      const diff = Math.ceil(
        (new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000 * 60 * 60 * 24),
      )
      return diff > 0 ? diff : 0
    }
    if (!isStay) return guests
    return 0
  }, [isStay, startDate, endDate, guests])

  const subtotal = listing.price * units
  const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE)
  const total = subtotal + serviceFee

  const unitNoun = isStay ? "night" : meta.label.toLowerCase() === "flight" ? "traveler" : meta.unitLabel.replace("per ", "")

  const canBook = isStay ? units > 0 : guests > 0 && (!isDated || !!startDate)

  function handleReserve() {
    const params = new URLSearchParams({
      listing: listing.id,
      guests: String(guests),
      units: String(units || guests),
    })
    if (startDate) params.set("start", startDate)
    if (endDate) params.set("end", endDate)
    router.push(`/checkout?${params.toString()}`)
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-baseline gap-1">
        <span className="font-heading text-2xl text-card-foreground">{formatPrice(listing.price)}</span>
        <span className="text-muted-foreground">{meta.unitLabel}</span>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {isStay && (
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="check-in" className="text-xs uppercase tracking-wide text-muted-foreground">
                Check-in
              </Label>
              <Input
                id="check-in"
                type="date"
                min={today}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="check-out" className="text-xs uppercase tracking-wide text-muted-foreground">
                Check-out
              </Label>
              <Input
                id="check-out"
                type="date"
                min={startDate || today}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>
        )}

        {isDated && (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="travel-date" className="text-xs uppercase tracking-wide text-muted-foreground">
              <CalendarDays className="mr-1 inline size-3.5" />
              Departure date
            </Label>
            <Input
              id="travel-date"
              type="date"
              min={today}
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="guests" className="text-xs uppercase tracking-wide text-muted-foreground">
            <Users className="mr-1 inline size-3.5" />
            {isStay ? "Guests" : "Travelers"}
          </Label>
          <Input
            id="guests"
            type="number"
            min={1}
            max={20}
            value={guests}
            onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
          />
        </div>
      </div>

      {units > 0 && (
        <>
          <Separator className="my-5" />
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>
                {formatPrice(listing.price)} x {units} {unitNoun}
                {units > 1 ? "s" : ""}
              </span>
              <span className="text-foreground">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Service fee</span>
              <span className="text-foreground">{formatPrice(serviceFee)}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between font-medium">
              <span>Total</span>
              <span className="font-heading text-lg">{formatPrice(total)}</span>
            </div>
          </div>
        </>
      )}

      <Button
        size="lg"
        className="mt-5 w-full"
        disabled={!canBook}
        onClick={handleReserve}
      >
        {canBook ? "Reserve now" : isStay ? "Select your dates" : "Select a date"}
      </Button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
        <ShieldCheck className="size-3.5 text-primary" />
        You won&apos;t be charged yet
      </p>
    </div>
  )
}
