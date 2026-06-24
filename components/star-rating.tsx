import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface StarRatingProps {
  rating: number
  reviewCount?: number
  size?: "sm" | "md"
  className?: string
}

export function StarRating({ rating, reviewCount, size = "sm", className }: StarRatingProps) {
  const iconSize = size === "sm" ? "size-3.5" : "size-4"
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <Star className={cn(iconSize, "fill-accent text-accent")} aria-hidden="true" />
      <span className="font-medium text-foreground">{rating.toFixed(2)}</span>
      {typeof reviewCount === "number" && (
        <span className="text-muted-foreground">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  )
}
