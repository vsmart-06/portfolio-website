"use client"

import { ArrowUpRight } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import type { Project } from "@/src/data/portfolio"
import { TagList } from "./shared"

function DetailBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2 border-t border-border pt-4">
      <h3 className="font-mono text-[11px] uppercase tracking-widest text-primary">{label}</h3>
      {children}
    </section>
  )
}

export function ProjectDialog({
  project,
  open,
  onOpenChange,
}: {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const links = project
    ? [
        project.paperUrl && { label: "Paper/write-up", url: project.paperUrl },
        project.githubUrl && { label: "GitHub repo", url: project.githubUrl },
        project.liveUrl && { label: "Live demo", url: project.liveUrl },
        project.mediumUrl && { label: "Medium write-up", url: project.mediumUrl },
      ].filter((l): l is { label: string; url: string } => Boolean(l))
    : []

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] gap-5 overflow-y-auto rounded-sm border border-border bg-card p-6 ring-0 sm:max-w-2xl sm:p-8">
        {project ? (
          <>
            <DialogHeader className="gap-3 pr-8">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                <span className="text-primary">{project.date}</span>
                {project.role ? (
                  <>
                    <span aria-hidden="true">/</span>
                    <span>{project.role}</span>
                  </>
                ) : null}
              </p>
              <DialogTitle className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {project.title}
              </DialogTitle>
              <DialogDescription className="text-pretty text-base leading-relaxed text-muted-foreground">
                {project.description ?? project.summary}
              </DialogDescription>
              <TagList tags={project.tags} className="pt-1" />
            </DialogHeader>

            {project.metrics ? (
              <div className="flex items-baseline justify-between gap-4 border border-border bg-background px-4 py-3">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Metric</span>
                <span className="font-mono text-sm text-foreground">{project.metrics}</span>
              </div>
            ) : null}

            {project.problem ? (
              <DetailBlock label="Problem">
                <p className="text-pretty text-sm leading-relaxed text-foreground">{project.problem}</p>
              </DetailBlock>
            ) : null}

            {project.architectureNotes ? (
              <DetailBlock label="Architecture">
                <p className="text-pretty text-sm leading-relaxed text-foreground">{project.architectureNotes}</p>
              </DetailBlock>
            ) : null}

            {project.highlights?.length ? (
              <DetailBlock label="Highlights">
                <ul className="flex flex-col gap-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm leading-relaxed text-foreground">
                      <span aria-hidden="true" className="font-mono text-primary">
                        {"→"}
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </DetailBlock>
            ) : null}

            {links.length ? (
              <div className="flex flex-wrap gap-2 border-t border-border pt-5">
                {links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-foreground px-3 py-2 font-mono text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ))}
              </div>
            ) : null}
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
