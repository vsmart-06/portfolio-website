"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { profile, sections, socialLinks, type SectionId } from "@/src/data/portfolio"
import { ModeToggle, type ViewMode } from "./ModeToggle"

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>(ids[0])

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return active as SectionId
}

const sectionIds = sections.map((s) => s.id)

export function Navbar({ mode, onModeChange }: { mode: ViewMode; onModeChange: (mode: ViewMode) => void }) {
  const active = useActiveSection(sectionIds)

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:gap-6 md:px-6">
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="font-mono text-sm font-medium tracking-tight text-foreground">
            {profile.name.split(" ").join("").toLowerCase()}
            <span className="text-primary">.</span>
            {"me"}
          </a>
          <ModeToggle mode={mode} onChange={onModeChange} className="md:hidden" />
        </div>

        <nav aria-label="Sections" className="-mx-1 overflow-x-auto">
          <ul className="flex items-center gap-1">
            {sections.map((section, i) => {
              const isActive = active === section.id
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 font-mono text-xs transition-colors focus-visible:outline-2 focus-visible:outline-ring",
                      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span aria-hidden="true" className={isActive ? "text-primary" : "text-muted-foreground/60"}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {section.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <ul className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <li key={link.platform}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <ModeToggle mode={mode} onChange={onModeChange} />
        </div>
      </div>
    </header>
  )
}
