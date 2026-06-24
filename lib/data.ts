import type { Agency, Listing, ListingType } from "./types"

// ---------------------------------------------------------------------------
// MOCK DATA LAYER
// ---------------------------------------------------------------------------
// All reads go through the helper functions at the bottom of this file.
// When Neon + Drizzle are connected, replace the function bodies with real
// queries and the rest of the app keeps working unchanged.
// ---------------------------------------------------------------------------

export const agencies: Agency[] = [
  {
    id: "ag_wanderlux",
    name: "WanderLux Travel",
    slug: "wanderlux",
    logoColor: "var(--chart-1)",
    rating: 4.9,
    reviewCount: 1284,
    verified: true,
    description:
      "Boutique luxury escapes curated by destination specialists with over 15 years of experience.",
  },
  {
    id: "ag_globetrek",
    name: "GlobeTrek Adventures",
    slug: "globetrek",
    logoColor: "var(--chart-2)",
    rating: 4.7,
    reviewCount: 932,
    verified: true,
    description:
      "Small-group adventure tours and expeditions to the world's most remarkable places.",
  },
  {
    id: "ag_skyway",
    name: "Skyway Deals",
    slug: "skyway",
    logoColor: "var(--chart-3)",
    rating: 4.6,
    reviewCount: 2051,
    verified: true,
    description:
      "Unbeatable flight bundles and seat deals sourced from carriers around the globe.",
  },
  {
    id: "ag_festiva",
    name: "Festiva Events",
    slug: "festiva",
    logoColor: "var(--chart-4)",
    rating: 4.8,
    reviewCount: 671,
    verified: false,
    description:
      "Front-row access to the planet's most unforgettable festivals and cultural events.",
  },
]

export const listings: Listing[] = [
  {
    id: "ls_santorini",
    type: "hotel",
    title: "Cliffside Cave Suite with Infinity Pool",
    slug: "santorini-cave-suite",
    location: "Oia, Santorini",
    country: "Greece",
    image: "/images/hotel-santorini.png",
    gallery: ["/images/hotel-santorini.png", "/images/hotel-bali.png", "/images/hotel-dubai.png"],
    price: 452,
    priceUnit: "night",
    rating: 4.95,
    reviewCount: 328,
    agencyId: "ag_wanderlux",
    shortDescription: "Whitewashed cave suite carved into the caldera with a private infinity pool.",
    description:
      "Wake up to the most famous sunset in the world from your own cliffside cave suite. Carved into the Santorini caldera, this whitewashed retreat blends Cycladic charm with modern luxury — a private infinity pool, a sun terrace, and uninterrupted views across the Aegean.",
    highlights: [
      "Private heated infinity pool",
      "Daily breakfast on the terrace",
      "Caldera and sunset views",
      "Airport transfer included",
    ],
    amenities: ["Infinity pool", "Free WiFi", "Air conditioning", "Breakfast", "Concierge", "Terrace"],
    featured: true,
    details: { guests: 2, bedrooms: 1, beds: 1 },
    reviews: [
      { id: "r1", author: "Elena M.", rating: 5, date: "2025-09-12", comment: "The most magical stay of our lives. The sunset view is unreal." },
      { id: "r2", author: "James T.", rating: 5, date: "2025-08-30", comment: "Spotless suite, incredible host, the pool is everything." },
    ],
  },
  {
    id: "ls_bali",
    type: "hotel",
    title: "Jungle Villa with Private Pool",
    slug: "bali-jungle-villa",
    location: "Ubud, Bali",
    country: "Indonesia",
    image: "/images/hotel-bali.png",
    gallery: ["/images/hotel-bali.png", "/images/hotel-santorini.png", "/images/tour-kyoto.png"],
    price: 188,
    priceUnit: "night",
    rating: 4.88,
    reviewCount: 512,
    agencyId: "ag_wanderlux",
    shortDescription: "Secluded villa surrounded by rice terraces and tropical jungle.",
    description:
      "A serene escape nestled in the heart of Ubud's lush rice terraces. This open-air villa features a private plunge pool, a outdoor rainfall shower, and a daily yoga deck overlooking the jungle canopy.",
    highlights: ["Private plunge pool", "Daily yoga sessions", "Rice terrace views", "Scooter rental included"],
    amenities: ["Private pool", "Free WiFi", "Air conditioning", "Breakfast", "Yoga deck", "Spa"],
    featured: true,
    details: { guests: 3, bedrooms: 2, beds: 2 },
    reviews: [
      { id: "r3", author: "Priya K.", rating: 5, date: "2025-07-21", comment: "Pure paradise. Waking up to the jungle every morning was unbeatable." },
    ],
  },
  {
    id: "ls_dubai",
    type: "hotel",
    title: "Skyline Tower Deluxe Room",
    slug: "dubai-skyline-deluxe",
    location: "Downtown Dubai",
    country: "UAE",
    image: "/images/hotel-dubai.png",
    gallery: ["/images/hotel-dubai.png", "/images/hotel-santorini.png", "/images/hotel-bali.png"],
    price: 274,
    priceUnit: "night",
    rating: 4.79,
    reviewCount: 845,
    agencyId: "ag_wanderlux",
    shortDescription: "Floor-to-ceiling views of the Burj Khalifa from a sleek city tower.",
    description:
      "Stay in the beating heart of Downtown Dubai with floor-to-ceiling views of the Burj Khalifa. Enjoy a rooftop infinity pool, a world-class spa, and direct access to the Dubai Mall.",
    highlights: ["Burj Khalifa views", "Rooftop infinity pool", "Spa & wellness center", "Mall access"],
    amenities: ["Rooftop pool", "Free WiFi", "Gym", "Spa", "Valet parking", "Restaurant"],
    featured: false,
    details: { guests: 2, bedrooms: 1, beds: 1 },
    reviews: [],
  },
  {
    id: "ls_kyoto",
    type: "tour",
    title: "Ancient Kyoto: Temples & Tea Ceremony",
    slug: "kyoto-temples-tour",
    location: "Kyoto",
    country: "Japan",
    image: "/images/tour-kyoto.png",
    gallery: ["/images/tour-kyoto.png", "/images/tour-peru.png", "/images/tour-iceland.png"],
    price: 1290,
    priceUnit: "person",
    rating: 4.92,
    reviewCount: 214,
    agencyId: "ag_globetrek",
    shortDescription: "A 5-day immersive journey through Kyoto's temples, gardens and traditions.",
    description:
      "Step into old Japan on this 5-day small-group journey through Kyoto. Walk the vermilion torii gates of Fushimi Inari, join a private tea ceremony, stroll the bamboo groves of Arashiyama, and stay in a traditional ryokan.",
    highlights: ["Private tea ceremony", "Fushimi Inari at dawn", "Traditional ryokan stay", "Expert local guide"],
    amenities: ["Guide", "Accommodation", "Some meals", "Transport"],
    featured: true,
    details: { durationDays: 5, groupSize: 12, startDate: "2026-04-08" },
    reviews: [
      { id: "r4", author: "Marco R.", rating: 5, date: "2025-10-02", comment: "Our guide made Kyoto come alive. The ryokan night was unforgettable." },
    ],
  },
  {
    id: "ls_peru",
    type: "tour",
    title: "Inca Trail to Machu Picchu Expedition",
    slug: "machu-picchu-expedition",
    location: "Cusco",
    country: "Peru",
    image: "/images/tour-peru.png",
    gallery: ["/images/tour-peru.png", "/images/tour-iceland.png", "/images/tour-kyoto.png"],
    price: 1640,
    priceUnit: "person",
    rating: 4.85,
    reviewCount: 389,
    agencyId: "ag_globetrek",
    shortDescription: "A 7-day guided trek along the legendary Inca Trail to Machu Picchu.",
    description:
      "Trek the legendary Inca Trail on this 7-day expedition culminating in a sunrise arrival at Machu Picchu through the Sun Gate. Includes acclimatization in Cusco, porter support, and all camping equipment.",
    highlights: ["Sunrise at the Sun Gate", "Porter & chef support", "All camping gear included", "Sacred Valley exploration"],
    amenities: ["Guide", "Camping gear", "All meals", "Permits"],
    featured: true,
    details: { durationDays: 7, groupSize: 10, startDate: "2026-05-15" },
    reviews: [],
  },
  {
    id: "ls_iceland",
    type: "tour",
    title: "Iceland Northern Lights & Glaciers",
    slug: "iceland-northern-lights",
    location: "Reykjavik",
    country: "Iceland",
    image: "/images/tour-iceland.png",
    gallery: ["/images/tour-iceland.png", "/images/tour-peru.png", "/images/hotel-santorini.png"],
    price: 1480,
    priceUnit: "person",
    rating: 4.9,
    reviewCount: 176,
    agencyId: "ag_globetrek",
    shortDescription: "Chase the aurora across glaciers, waterfalls and black sand beaches.",
    description:
      "A 6-day winter adventure across Iceland's south coast. Hunt the northern lights, hike a glacier, soak in geothermal lagoons, and explore thundering waterfalls and black sand beaches.",
    highlights: ["Northern lights hunt", "Glacier hike", "Blue Lagoon entry", "Black sand beaches"],
    amenities: ["Guide", "Accommodation", "Breakfast", "4x4 transport"],
    featured: false,
    details: { durationDays: 6, groupSize: 14, startDate: "2026-02-20" },
    reviews: [],
  },
  {
    id: "ls_festival",
    type: "event",
    title: "Sunset Sounds Music Festival — Weekend Pass",
    slug: "sunset-sounds-festival",
    location: "Tulum",
    country: "Mexico",
    image: "/images/event-festival.png",
    gallery: ["/images/event-festival.png", "/images/event-carnival.png", "/images/hotel-bali.png"],
    price: 320,
    priceUnit: "ticket",
    rating: 4.7,
    reviewCount: 540,
    agencyId: "ag_festiva",
    shortDescription: "Three days of music on the beach with world-class headliners.",
    description:
      "Dance under the stars at Tulum's premier beachfront festival. Your weekend pass includes access to all three stages, beach lounges, and exclusive after-parties across the jungle and shoreline.",
    highlights: ["3-day all-stage access", "Beachfront stages", "After-party access", "On-site food village"],
    amenities: ["Festival pass", "Re-entry", "Locker access"],
    featured: true,
    details: { durationDays: 3, startDate: "2026-03-13" },
    reviews: [],
  },
  {
    id: "ls_carnival",
    type: "event",
    title: "Rio Carnival Parade — VIP Grandstand",
    slug: "rio-carnival-vip",
    location: "Rio de Janeiro",
    country: "Brazil",
    image: "/images/event-carnival.png",
    gallery: ["/images/event-carnival.png", "/images/event-festival.png", "/images/tour-peru.png"],
    price: 540,
    priceUnit: "ticket",
    rating: 4.82,
    reviewCount: 298,
    agencyId: "ag_festiva",
    shortDescription: "VIP grandstand seating for the world-famous Sambadrome parade.",
    description:
      "Experience the spectacle of Rio Carnival from a premium grandstand seat in the Sambadrome. Watch the samba schools compete in a dazzling explosion of color, music, and costume.",
    highlights: ["VIP grandstand seat", "Welcome drink", "Event guide", "Sector 9 premium view"],
    amenities: ["VIP ticket", "Welcome drink", "Host"],
    featured: false,
    details: { durationDays: 1, startDate: "2026-02-14" },
    reviews: [],
  },
  {
    id: "ls_flight_nyc_par",
    type: "flight",
    title: "New York → Paris Round Trip Deal",
    slug: "nyc-paris-roundtrip",
    location: "New York to Paris",
    country: "International",
    image: "/images/flight-deal.png",
    gallery: ["/images/flight-deal.png", "/images/hotel-santorini.png", "/images/tour-kyoto.png"],
    price: 489,
    priceUnit: "person",
    rating: 4.5,
    reviewCount: 1203,
    agencyId: "ag_skyway",
    shortDescription: "Round-trip economy from JFK to CDG on a premium carrier.",
    description:
      "A limited-time round-trip fare from New York (JFK) to Paris (CDG). Includes one checked bag, seat selection, and flexible date changes. Bundled and sold by Skyway Deals.",
    highlights: ["Round trip included", "1 checked bag", "Free date changes", "Premium carrier"],
    amenities: ["Checked bag", "Seat selection", "In-flight meal"],
    featured: true,
    details: { from: "JFK", to: "CDG", airline: "Aer Lingus", stops: 0, cabin: "Economy" },
    reviews: [],
  },
  {
    id: "ls_flight_la_tok",
    type: "flight",
    title: "Los Angeles → Tokyo Round Trip Deal",
    slug: "la-tokyo-roundtrip",
    location: "Los Angeles to Tokyo",
    country: "International",
    image: "/images/flight-deal.png",
    gallery: ["/images/flight-deal.png", "/images/tour-kyoto.png", "/images/hotel-dubai.png"],
    price: 712,
    priceUnit: "person",
    rating: 4.6,
    reviewCount: 876,
    agencyId: "ag_skyway",
    shortDescription: "Round-trip economy from LAX to HND with one stop.",
    description:
      "Fly from Los Angeles (LAX) to Tokyo (HND) on this great-value round-trip fare. Includes one checked bag and complimentary meals. Bundled and sold by Skyway Deals.",
    highlights: ["Round trip included", "1 checked bag", "Complimentary meals", "Great value"],
    amenities: ["Checked bag", "In-flight meal", "Entertainment"],
    featured: false,
    details: { from: "LAX", to: "HND", airline: "ANA", stops: 1, cabin: "Economy" },
    reviews: [],
  },
]

// ---------------------------------------------------------------------------
// Query helpers — the single read surface for the rest of the app.
// ---------------------------------------------------------------------------

export const listingTypeMeta: Record<
  ListingType,
  { label: string; plural: string; unitLabel: string }
> = {
  hotel: { label: "Hotel", plural: "Hotels", unitLabel: "per night" },
  tour: { label: "Tour", plural: "Tours", unitLabel: "per person" },
  event: { label: "Event", plural: "Events", unitLabel: "per ticket" },
  flight: { label: "Flight", plural: "Flights", unitLabel: "per person" },
}

export function getAllListings(): Listing[] {
  return listings
}

export function getFeaturedListings(): Listing[] {
  return listings.filter((l) => l.featured)
}

export function getListingById(id: string): Listing | undefined {
  return listings.find((l) => l.id === id)
}

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((l) => l.slug === slug)
}

export function getAgencyById(id: string): Agency | undefined {
  return agencies.find((a) => a.id === id)
}

export function getListingsByType(type: ListingType): Listing[] {
  return listings.filter((l) => l.type === type)
}

export interface ListingFilters {
  query?: string
  type?: ListingType | "all"
  maxPrice?: number
  minRating?: number
  sort?: "recommended" | "price-asc" | "price-desc" | "rating"
}

export function filterListings(filters: ListingFilters): Listing[] {
  let result = [...listings]

  if (filters.query) {
    const q = filters.query.toLowerCase()
    result = result.filter(
      (l) =>
        l.title.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q) ||
        l.country.toLowerCase().includes(q),
    )
  }

  if (filters.type && filters.type !== "all") {
    result = result.filter((l) => l.type === filters.type)
  }

  if (typeof filters.maxPrice === "number") {
    result = result.filter((l) => l.price <= filters.maxPrice!)
  }

  if (typeof filters.minRating === "number") {
    result = result.filter((l) => l.rating >= filters.minRating!)
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      result.sort((a, b) => b.price - a.price)
      break
    case "rating":
      result.sort((a, b) => b.rating - a.rating)
      break
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured))
  }

  return result
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price)
}
