import Link from "next/link"
import { Globe } from "lucide-react"

const footerCols = [
  {
    title: "Explore",
    links: [
      { href: "/browse?type=hotel", label: "Hotels" },
      { href: "/browse?type=tour", label: "Tours" },
      { href: "/browse?type=event", label: "Events" },
      { href: "/browse?type=flight", label: "Flight deals" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/agencies", label: "For agencies" },
      { href: "/browse", label: "Destinations" },
      { href: "/", label: "About us" },
      { href: "/", label: "Careers" },
    ],
  },
  {
    title: "Support",
    links: [
      { href: "/", label: "Help center" },
      { href: "/", label: "Cancellation" },
      { href: "/", label: "Trust & safety" },
      { href: "/", label: "Contact" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Globe className="size-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-xl font-semibold">Voyari</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The travel marketplace where trusted agencies bring you handpicked stays, tours,
              events, and flight deals around the world.
            </p>
          </div>

          {footerCols.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link, i) => (
                  <li key={`${col.title}-${i}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Voyari Travel. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="/" className="transition-colors hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
