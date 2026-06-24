// Shared domain types for the travel marketplace.
// These mirror the eventual Neon/Drizzle schema so swapping mock data
// for the real database later is a drop-in change.

export type ListingType = "hotel" | "tour" | "event" | "flight"

export type UserRole = "customer" | "agency" | "admin"

export interface Agency {
  id: string
  name: string
  slug: string
  logoColor: string
  rating: number
  reviewCount: number
  verified: boolean
  description: string
}

export interface Review {
  id: string
  author: string
  rating: number
  date: string
  comment: string
}

export interface Listing {
  id: string
  type: ListingType
  title: string
  slug: string
  location: string
  country: string
  image: string
  gallery: string[]
  // Price is the base price in whole currency units (USD).
  price: number
  // Unit the price is charged per, e.g. "night", "person", "ticket".
  priceUnit: string
  rating: number
  reviewCount: number
  agencyId: string
  shortDescription: string
  description: string
  highlights: string[]
  amenities: string[]
  featured: boolean
  // Type-specific details kept loose so each listing type can extend it.
  details: ListingDetails
  reviews: Review[]
}

export interface ListingDetails {
  // hotel
  guests?: number
  bedrooms?: number
  beds?: number
  // tour / event
  durationDays?: number
  groupSize?: number
  startDate?: string
  // flight
  from?: string
  to?: string
  airline?: string
  stops?: number
  cabin?: string
}

export interface BookingDraft {
  listingId: string
  startDate?: string
  endDate?: string
  guests: number
  units: number
}
