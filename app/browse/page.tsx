import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { BrowseClient } from "@/components/browse/browse-client"
import type { ListingType } from "@/lib/types"

const validTypes: (ListingType | "all")[] = ["all", "hotel", "tour", "event", "flight"]

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string }>
}) {
  const params = await searchParams
  const initialQuery = params.q ?? ""
  const rawType = params.type ?? "all"
  const initialType = (validTypes.includes(rawType as ListingType | "all")
    ? rawType
    : "all") as ListingType | "all"

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <BrowseClient initialQuery={initialQuery} initialType={initialType} />
      </main>
      <SiteFooter />
    </div>
  )
}
