import Image from "next/image"

export function ListingGallery({ images, title }: { images: string[]; title: string }) {
  const [hero, ...rest] = images
  const thumbs = rest.slice(0, 2)

  return (
    <div className="grid gap-3 overflow-hidden rounded-2xl sm:grid-cols-[2fr_1fr]">
      <div className="relative aspect-[16/10] sm:aspect-auto">
        <Image
          src={hero || "/placeholder.svg"}
          alt={title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 66vw"
          className="object-cover"
        />
      </div>
      <div className="hidden grid-rows-2 gap-3 sm:grid">
        {thumbs.map((src, i) => (
          <div key={i} className="relative">
            <Image
              src={src || "/placeholder.svg"}
              alt={`${title} photo ${i + 2}`}
              fill
              sizes="33vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
