"use client"

import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"
import { sections, socialLinks, type SectionId } from "@/src/data/portfolio"

export function SectionCounter({ id, className }: { id: SectionId; className?: string }) {
  const index = sections.findIndex((s) => s.id === id) + 1
  const total = String(sections.length).padStart(2, "0")
  const label = sections[index - 1]?.label ?? ""
  return (
    <p className={cn("flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground", className)}>
      <span className="text-primary">{`[ ${String(index).padStart(2, "0")} / ${total} ]`}</span>
      <span aria-hidden="true" className="h-px w-8 bg-border" />
      <span>{label}</span>
    </p>
  )
}

export function SocialLinkList({ className, showHandles = false }: { className?: string; showHandles?: boolean }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socialLinks.map((link) => (
        <li key={link.platform}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border border-border bg-card px-3 py-2 font-mono text-xs uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span>{link.label}</span>
            {showHandles && link.handle ? (
              <span className="normal-case tracking-normal text-muted-foreground">{link.handle}</span>
            ) : null}
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-2 border border-primary bg-primary px-3 py-2 font-mono text-xs text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      {copied ? <Check aria-hidden="true" className="size-3.5" /> : <Copy aria-hidden="true" className="size-3.5" />}
      <span>{copied ? "Copied to clipboard" : email}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied" : ""}
      </span>
    </button>
  )
}

export function TagList({ tags, className }: { tags: string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Tech stack">
      {tags.map((tag) => (
        <li key={tag} className="border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
          {tag}
        </li>
      ))}
    </ul>
  )
}

export function CurrentPositions({
  positions,
  className = "",
}: {
  positions: { title: string; org: string; url?: string }[]
  className?: string
}) {
  if (positions.length === 0) return null
  return (
    <div className={`flex w-full flex-col border border-border bg-card ${className}`}>
      <p className="flex items-center gap-2 border-b border-border px-3 py-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        <span className="relative flex size-2" aria-hidden="true">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2 rounded-full bg-primary" />
        </span>
        Currently
      </p>
      <ul className="flex flex-col">
        {positions.map((p) => (
          <li
            key={`${p.title}-${p.org}`}
            className="flex flex-col gap-0.5 border-b border-border px-3 py-2 last:border-b-0"
          >
            <span className="text-sm text-foreground">{p.title}</span>
            {p.url ? (
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-primary underline-offset-4 hover:underline"
              >
                {p.org}
              </a>
            ) : (
              <span className="font-mono text-xs text-primary">{p.org}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
