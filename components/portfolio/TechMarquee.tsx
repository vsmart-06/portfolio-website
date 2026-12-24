import { techStack, type TechItem } from "@/src/data/portfolio"
import { cn } from "@/lib/utils"

function TechRow({ items, hidden }: { items: TechItem[]; hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li
          key={item.name}
          className="flex shrink-0 items-center gap-2.5 border-r border-border px-5 py-3 font-mono text-xs uppercase tracking-wider text-muted-foreground"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- remote SVG logos from the Simple Icons CDN */}
          <img
            src={`https://cdn.simpleicons.org/${item.icon}/d4d4d8`}
            alt=""
            width={18}
            height={18}
            loading="lazy"
            className="size-[18px]"
          />
          <span className="text-foreground/90">{item.name}</span>
        </li>
      ))}
    </ul>
  )
}

export function TechMarquee({ className }: { className?: string }) {
  return (
    <div
      className={cn("marquee relative overflow-hidden border-y border-border", className)}
      aria-label="Languages and frameworks"
      role="region"
    >
      <div className="marquee-track flex w-max">
        <TechRow items={techStack} />
        <TechRow items={techStack} hidden />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent"
      />
    </div>
  )
}
