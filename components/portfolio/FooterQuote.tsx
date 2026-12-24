import { footerQuote } from "@/src/data/portfolio"
import { cn } from "@/lib/utils"

export function FooterQuote({ className }: { className?: string }) {
  return (
    <figure className={cn("flex", className)}>
      <blockquote className="text-pretty font-script text-3xl leading-snug text-primary md:text-5xl">
        <p>{footerQuote}</p>
      </blockquote>
    </figure>
  )
}
