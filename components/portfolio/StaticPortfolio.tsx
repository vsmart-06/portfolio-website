"use client"

import { ArrowUpRight } from "lucide-react"
import { achievements, organizations, profile, projects, type Project, type SectionId } from "@/src/data/portfolio"
import { FooterQuote } from "./FooterQuote"
import { PhotoFrame } from "./PhotoFrame"
import { TechMarquee } from "./TechMarquee"
import { CopyEmailButton, SectionCounter, SocialLinkList, CurrentPositions, TagList } from "./shared"

function SectionShell({ id, title, children }: { id: SectionId; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-b border-border py-14 md:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 md:px-6">
        <div className="flex flex-col gap-3">
          <SectionCounter id={id} />
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight md:text-4xl">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  )
}

export function StaticPortfolio({ onSelectProject }: { onSelectProject: (project: Project) => void }) {
  return (
    <main>
      <section id="home" aria-labelledby="home-title" className="border-b border-border py-14 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col-reverse gap-10 px-4 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="flex flex-col gap-6 md:max-w-2xl">
          <SectionCounter id="home" />
          <div className="flex flex-col gap-3">
            <h1 id="home-title" className="text-balance text-4xl font-semibold tracking-tight md:text-6xl">
              {profile.name}
            </h1>
            <p className="font-mono text-sm text-muted-foreground">
              {profile.masthead}
              {profile.location ? ` · ${profile.location}` : ""}
            </p>
          </div>
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-foreground">{profile.summary}</p>
          {profile.bio ? (
            <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{profile.bio}</p>
          ) : null}
          {profile.currentPositions?.length ? (
            <CurrentPositions positions={profile.currentPositions} className="md:max-w-md" />
          ) : null}
          <div className="flex flex-wrap items-center gap-2">
            <SocialLinkList />
            <CopyEmailButton email={profile.email} />
          </div>
        </div>
          <PhotoFrame
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            className="max-w-48 shrink-0 md:w-64 md:max-w-none lg:w-80"
          />
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-4 md:px-6">
          <TechMarquee />
        </div>
      </section>

      <SectionShell id="organizations" title="Organizations">
        <ol className="flex flex-col border-t border-border">
          {organizations.map((org, i) => (
            <li
              key={org.id}
              className="grid gap-2 border-b border-border py-5 md:grid-cols-[4rem_1fr_12rem] md:gap-6"
            >
              <span className="font-mono text-xs text-primary">{`${String(i + 1).padStart(3, "0")}.`}</span>
              <div className="flex flex-col gap-2">
                <h3 className="font-medium">
                  {org.name}
                  <span className="text-muted-foreground">{` — ${org.role}`}</span>
                </h3>
                {org.highlights?.length ? (
                  <ul className="flex flex-col gap-1">
                    {org.highlights.map((h) => (
                      <li key={h} className="text-sm leading-relaxed text-muted-foreground">
                        {`· ${h}`}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <p className="font-mono text-xs text-muted-foreground md:text-right">
                {org.date}
                {org.type ? <span className="block">{org.type}</span> : null}
              </p>
            </li>
          ))}
        </ol>
      </SectionShell>

      <SectionShell id="projects" title="Projects">
        <ul className="grid gap-px border border-border bg-border md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} className="bg-background">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-haspopup="dialog"
                className="group flex h-full w-full flex-col gap-3 p-5 text-left transition-colors hover:bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-medium tracking-tight group-hover:text-primary">{project.title}</h3>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{project.date}</span>
                </div>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                <div className="mt-auto flex items-end justify-between gap-4 pt-2">
                  <TagList tags={project.tags} />
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </SectionShell>

      <SectionShell id="achievements" title="Achievements">
        <ul className="flex flex-col border-t border-border">
          {achievements.map((a) => (
            <li key={a.id} className="flex flex-col gap-1 border-b border-border py-4 md:flex-row md:items-baseline md:gap-6">
              <span className="w-14 shrink-0 font-mono text-xs text-primary">{a.year}</span>
              <p className="flex-1 font-medium">
                {a.title}
                <span className="text-muted-foreground">{` · ${a.issuer}`}</span>
                {a.description ? (
                  <span className="mt-1 block text-sm font-normal leading-relaxed text-muted-foreground">{a.description}</span>
                ) : null}
              </p>
              <span className="font-mono text-xs text-muted-foreground">
                {a.placement ? `${a.placement} · ` : ""}
                {a.category}
              </span>
            </li>
          ))}
        </ul>
      </SectionShell>

      <footer className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 md:px-6">
        <FooterQuote className="justify-center text-center" />
        <div className="flex flex-col gap-2 font-mono text-xs text-muted-foreground md:flex-row md:justify-between">
          <span>{`© ${new Date().getFullYear()} ${profile.name}`}</span>
          <span className="hidden md:inline">{"Tip: Ctrl / Alt + 1–4 jumps between sections"}</span>
          <a href="#home" className="hover:text-foreground">
            {"↑ Back to top"}
          </a>
        </div>
      </footer>
    </main>
  )
}
