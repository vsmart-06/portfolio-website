"use client"

import { cn } from "@/lib/utils"

export type ViewMode = "story" | "static"

const options: { value: ViewMode; label: string }[] = [
  { value: "story", label: "Story" },
  { value: "static", label: "Static" },
]

export function ModeToggle({
  mode,
  onChange,
  className,
}: {
  mode: ViewMode
  onChange: (mode: ViewMode) => void
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label="Switch site view (press V)"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-card/90 p-1 font-mono text-xs backdrop-blur",
        className,
      )}
    >
      <span className="hidden pl-2 pr-1 text-muted-foreground sm:inline" aria-hidden="true">
        {"[ View:"}
      </span>
      {options.map((option) => {
        const active = mode === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full px-3 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
              active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        )
      })}
      <span className="hidden pl-1 pr-2 text-muted-foreground sm:inline" aria-hidden="true">
        {"]"}
      </span>
      <kbd className="mr-1 hidden rounded-sm border border-border px-1.5 py-0.5 text-[10px] text-muted-foreground md:inline">
        V
      </kbd>
    </div>
  )
}
