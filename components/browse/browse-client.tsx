"use client"

import { useMemo, useState } from "react"
import { SlidersHorizontal, X } from "lucide-react"
import type { Listing, ListingType } from "@/lib/types"
import { filterListings, formatPrice, type ListingFilters } from "@/lib/data"
import { ListingCard } from "@/components/listing-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const typeOptions: { value: ListingType | "all"; label: string }[] = [
  { value: "all", label: "All experiences" },
  { value: "hotel", label: "Hotels" },
  { value: "tour", label: "Tours" },
  { value: "event", label: "Events" },
  { value: "flight", label: "Flights" },
]

const ratingOptions = [
  { value: 0, label: "Any rating" },
  { value: 4.5, label: "4.5+ stars" },
  { value: 4.8, label: "4.8+ stars" },
]

interface BrowseClientProps {
  initialQuery: string
  initialType: ListingType | "all"
}

const PRICE_MAX = 2000

export function BrowseClient({ initialQuery, initialType }: BrowseClientProps) {
  const [query, setQuery] = useState(initialQuery)
  const [type, setType] = useState<ListingType | "all">(initialType)
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX)
  const [minRating, setMinRating] = useState(0)
  const [sort, setSort] = useState<ListingFilters["sort"]>("recommended")
  const [filtersOpen, setFiltersOpen] = useState(false)

  const results = useMemo<Listing[]>(
    () =>
      filterListings({
        query,
        type,
        maxPrice: maxPrice < PRICE_MAX ? maxPrice : undefined,
        minRating: minRating > 0 ? minRating : undefined,
        sort,
      }),
    [query, type, maxPrice, minRating, sort],
  )

  function resetFilters() {
    setQuery("")
    setType("all")
    setMaxPrice(PRICE_MAX)
    setMinRating(0)
    setSort("recommended")
  }

  const filterPanel = (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="filter-search">Search</Label>
        <Input
          id="filter-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Destination or name"
        />
      </div>

      <Separator />

      <div className="flex flex-col gap-3">
        <Label>Experience type</Label>
        <div className="flex flex-wrap gap-2">
          {typeOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setType(opt.value)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                type === opt.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Label>Max price</Label>
          <span className="text-sm font-medium text-foreground">
            {maxPrice >= PRICE_MAX ? "Any" : formatPrice(maxPrice)}
          </span>
        </div>
        <Slider
          value={[maxPrice]}
          onValueChange={(v) => setMaxPrice(v[0])}
          min={100}
          max={PRICE_MAX}
          step={50}
          aria-label="Maximum price"
        />
      </div>

      <Separator />

      <div className="flex flex-col gap-3">
        <Label>Guest rating</Label>
        <div className="flex flex-wrap gap-2">
          {ratingOptions.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setMinRating(opt.value)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                minRating === opt.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/40"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <Button variant="ghost" onClick={resetFilters} className="gap-2 self-start">
        <X className="size-4" />
        Reset filters
      </Button>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-3xl font-semibold sm:text-4xl">Explore experiences</h1>
        <p className="text-muted-foreground">
          {results.length} {results.length === 1 ? "result" : "results"} ready to book
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Desktop filter sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-xl border border-border bg-card p-5">
            <h2 className="mb-4 font-heading text-lg">Filters</h2>
            {filterPanel}
          </div>
        </aside>

        <div>
          {/* Mobile filter toggle + sort */}
          <div className="mb-6 flex items-center justify-between gap-3">
            <Button
              variant="outline"
              className="gap-2 lg:hidden"
              onClick={() => setFiltersOpen((o) => !o)}
            >
              <SlidersHorizontal className="size-4" />
              Filters
            </Button>

            <Select value={sort} onValueChange={(v) => setSort(v as ListingFilters["sort"])}>
              <SelectTrigger className="w-48" aria-label="Sort by">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="recommended">Recommended</SelectItem>
                <SelectItem value="price-asc">Price: low to high</SelectItem>
                <SelectItem value="price-desc">Price: high to low</SelectItem>
                <SelectItem value="rating">Top rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mobile collapsible filters */}
          {filtersOpen && (
            <div className="mb-6 rounded-xl border border-border bg-card p-5 lg:hidden">
              {filterPanel}
            </div>
          )}

          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20 text-center">
              <p className="font-heading text-xl">No experiences found</p>
              <p className="mt-1 text-muted-foreground">Try adjusting your filters or search.</p>
              <Button variant="outline" onClick={resetFilters} className="mt-4">
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
