import Image from "next/image"
import { UserRound } from "lucide-react"
import { cn } from "@/lib/utils"

const corners = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
]

export function PhotoFrame({ src, alt, className }: { src?: string; alt: string; className?: string }) {
  return (
    <figure className={cn("relative aspect-[4/5] w-full p-2", className)}>
      {corners.map((pos) => (
        <span key={pos} aria-hidden="true" className={cn("absolute size-4 border-primary", pos)} />
      ))}
      <div className="relative h-full w-full overflow-hidden border border-border bg-card">
        {src ? (
          <Image src={src} alt={alt} fill sizes="(min-width: 768px) 320px, 100vw" className="object-cover" priority />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed border-muted-foreground/30 text-muted-foreground">
            <UserRound aria-hidden="true" className="size-8" strokeWidth={1.25} />
            <span className="font-mono text-xs uppercase tracking-widest">Photo · 4:5</span>
            <span className="sr-only">Photo placeholder</span>
          </div>
        )}
      </div>
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  )
}
