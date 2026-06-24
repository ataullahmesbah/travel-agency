"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface SearchBarProps {
  defaultQuery?: string
  defaultType?: string
  className?: string
}

export function SearchBar({ defaultQuery = "", defaultType = "all", className }: SearchBarProps) {
  const router = useRouter()
  const [query, setQuery] = useState(defaultQuery)
  const [type, setType] = useState(defaultType)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set("q", query.trim())
    if (type && type !== "all") params.set("type", type)
    router.push(`/browse${params.toString() ? `?${params.toString()}` : ""}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 shadow-lg sm:flex-row sm:items-center ${className ?? ""}`}
    >
      <div className="flex flex-1 items-center gap-2 px-2">
        <Search className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Where to? Try Bali, Kyoto, Paris..."
          className="border-0 px-0 shadow-none focus-visible:ring-0"
          aria-label="Search destinations"
        />
      </div>

      <div className="h-px w-full bg-border sm:h-8 sm:w-px" />

      <Select value={type} onValueChange={setType}>
        <SelectTrigger className="border-0 shadow-none sm:w-44" aria-label="Listing type">
          <SelectValue placeholder="All experiences" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All experiences</SelectItem>
          <SelectItem value="hotel">Hotels</SelectItem>
          <SelectItem value="tour">Tours</SelectItem>
          <SelectItem value="event">Events</SelectItem>
          <SelectItem value="flight">Flights</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" size="lg" className="gap-2">
        <Search className="size-4" />
        Search
      </Button>
    </form>
  )
}
