import Image from "next/image"
import { SearchBar } from "@/components/search-bar"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-travel.png"
          alt="Aerial view of a tropical coastline at golden hour"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-foreground/30" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-12 pt-24 text-center sm:px-6 sm:pt-32 lg:px-8 lg:pt-40">
        <span className="rounded-full border border-card/30 bg-card/15 px-4 py-1.5 text-sm font-medium text-card backdrop-blur-sm">
          Trusted by 50,000+ travelers worldwide
        </span>
        <h1 className="mt-6 max-w-3xl font-heading text-4xl font-semibold leading-tight text-balance text-card sm:text-5xl lg:text-6xl">
          Your next journey, handpicked by the world&apos;s best agencies
        </h1>
        <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-card/90 sm:text-lg">
          Book hotels, curated tours, unforgettable events, and unbeatable flight deals — all in
          one trusted marketplace.
        </p>

        <div className="mt-10 w-full max-w-3xl">
          <SearchBar />
        </div>
      </div>
    </section>
  )
}
