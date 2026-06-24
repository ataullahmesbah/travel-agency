import { Suspense } from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { CheckoutClient } from "@/components/checkout/checkout-client"

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main className="min-h-screen">
        <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-20 text-muted-foreground">Loading checkout...</div>}>
          <CheckoutClient />
        </Suspense>
      </main>
      <SiteFooter />
    </>
  )
}
