"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring, type Variants } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import {
  achievements,
  organizations,
  profile,
  projects,
  sections,
  type Project,
} from "@/src/data/portfolio"
import { ModeToggle, type ViewMode } from "./ModeToggle"
import { FooterQuote } from "./FooterQuote"
import { PhotoFrame } from "./PhotoFrame"
import { TechMarquee } from "./TechMarquee"
import { CopyEmailButton, SectionCounter, SocialLinkList, CurrentPositions, TagList } from "./shared"

const ease = [0.22, 1, 0.36, 1] as const

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

function InView({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {children}
    </motion.div>
  )
}

function StoryHeader({ mode, onModeChange }: { mode: ViewMode; onModeChange: (m: ViewMode) => void }) {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <motion.div aria-hidden="true" className="h-0.5 origin-left bg-primary" style={{ scaleX }} />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <a href="#home" className="rounded-full border border-border bg-card/90 px-4 py-2 font-mono text-xs font-medium tracking-tight text-foreground backdrop-blur transition-colors hover:border-primary">
          {profile.name.split(" ").join("").toLowerCase()}
          <span className="text-primary">.</span>
          {"me"}
        </a>
        <ModeToggle mode={mode} onChange={onModeChange} />
      </div>
    </header>
  )
}

function Hero() {
  const words = profile.name.split(" ")
  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-svh flex-col justify-end border-b border-border pt-24">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 border-x border-border px-4 pb-10 md:px-8 md:pb-14">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.6 }}>
          <SectionCounter id="home" />
        </motion.div>

        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <h1 id="hero-title" className="flex flex-col text-[clamp(3.25rem,11vw,10.5rem)] font-semibold leading-[0.85] tracking-tighter">
          {words.map((word, i) => (
            <span key={word} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, delay: 0.15 + i * 0.12, ease }}
              >
                {word}
                {i === words.length - 1 ? <span className="text-primary">.</span> : null}
              </motion.span>
            </span>
          ))}
        </h1>
          <motion.div
            className="w-40 shrink-0 lg:w-56 xl:w-64"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease }}
          >
            <PhotoFrame src={profile.photo} alt={`Portrait of ${profile.name}`} />
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-12"
          variants={stagger}
          initial="hidden"
          animate="show"
          transition={{ delayChildren: 0.6 }}
        >
          <motion.div variants={reveal} className="flex flex-col gap-2 font-mono text-xs text-muted-foreground md:col-span-3">
            <span className="text-pretty text-foreground">{profile.masthead}</span>
            {profile.location ? <span>{profile.location}</span> : null}
          </motion.div>
          <motion.div variants={reveal} className="flex flex-col gap-5 md:col-span-6">
            <p className="text-pretty text-xl leading-relaxed text-foreground md:text-2xl md:leading-snug">{profile.summary}</p>
            {profile.bio ? <p className="text-pretty leading-relaxed text-muted-foreground">{profile.bio}</p> : null}
          </motion.div>
          <motion.div variants={reveal} className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
            {profile.currentPositions?.length ? <CurrentPositions positions={profile.currentPositions} /> : null}
          </motion.div>
          <motion.div variants={reveal} className="flex flex-wrap items-center gap-2 md:col-span-9 md:col-start-4">
            <SocialLinkList />
            <CopyEmailButton email={profile.email} />
          </motion.div>
          <motion.div variants={reveal} className="md:col-span-12">
            <TechMarquee />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function SectionIntro({ id, title, kicker }: { id: (typeof sections)[number]["id"]; title: string; kicker: string }) {
  return (
    <InView className="grid gap-6 border-b border-border py-14 md:grid-cols-12 md:py-20">
      <motion.div variants={reveal} className="md:col-span-3">
        <SectionCounter id={id} />
      </motion.div>
      <motion.div variants={reveal} className="flex flex-col gap-4 md:col-span-9">
        <h2 id={`${id}-title`} className="text-balance text-5xl font-semibold leading-[0.95] tracking-tighter md:text-7xl">
          {title}
        </h2>
        <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">{kicker}</p>
      </motion.div>
    </InView>
  )
}

function FeaturedChapter({
  project,
  index,
  total,
  onSelect,
}: {
  project: Project
  index: number
  total: number
  onSelect: (p: Project) => void
}) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 50%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  return (
    <article ref={ref} className="grid gap-10 border-b border-border py-16 md:grid-cols-12 md:py-24">
      <div className="md:col-span-5">
        <div className="flex gap-5 md:sticky md:top-28">
          <div aria-hidden="true" className="relative hidden w-px self-stretch bg-border md:block">
            <motion.div className="absolute inset-0 origin-top bg-primary" style={{ scaleY: progress }} />
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              <span className="text-primary">{`Chapter ${String(index + 1).padStart(2, "0")}`}</span>
              {` / ${String(total).padStart(2, "0")} — ${project.date}`}
            </p>
            <h3 className="text-balance text-4xl font-semibold leading-none tracking-tighter md:text-6xl">{project.title}</h3>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
            <TagList tags={project.tags} />
          </div>
        </div>
      </div>

      <InView className="flex flex-col gap-8 md:col-span-6 md:col-start-7 md:pt-24">
        {project.metrics ? (
          <motion.div variants={reveal} className="flex items-baseline justify-between gap-4 border-y border-border py-4">
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Result</span>
            <span className="text-right text-2xl font-medium tracking-tight md:text-3xl">{project.metrics}</span>
          </motion.div>
        ) : null}
        {project.problem ? (
          <motion.div variants={reveal} className="flex flex-col gap-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-primary">The problem</h4>
            <p className="text-pretty text-lg leading-relaxed">{project.problem}</p>
          </motion.div>
        ) : null}
        {project.architectureNotes ? (
          <motion.div variants={reveal} className="flex flex-col gap-2">
            <h4 className="font-mono text-xs uppercase tracking-widest text-primary">The approach</h4>
            <p className="text-pretty leading-relaxed text-muted-foreground">{project.architectureNotes}</p>
          </motion.div>
        ) : null}
        <motion.div variants={reveal}>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => onSelect(project)}
            className="group inline-flex items-center gap-2 border border-foreground px-4 py-3 font-mono text-xs uppercase tracking-wider transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {"Open case file"}
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </motion.div>
      </InView>
    </article>
  )
}

function ProjectIndex({ items, onSelect }: { items: Project[]; onSelect: (p: Project) => void }) {
  if (!items.length) return null
  return (
    <div className="flex flex-col gap-6 py-16 md:py-20">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{"Also built —"}</p>
      <InView>
        <ul className="border-t border-border">
          {items.map((project) => (
            <motion.li key={project.id} variants={reveal}>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => onSelect(project)}
                className="group grid w-full gap-3 border-b border-border py-6 text-left transition-colors hover:bg-card focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:grid-cols-12 md:items-center md:gap-6 md:px-2"
              >
                <span className="font-mono text-xs text-muted-foreground md:col-span-1">{project.date}</span>
                <span className="text-3xl font-semibold tracking-tight transition-colors group-hover:text-primary md:col-span-4 md:text-4xl">
                  {project.title}
                </span>
                <span className="text-pretty leading-relaxed text-muted-foreground md:col-span-4">{project.summary}</span>
                <span className="flex items-center justify-between gap-4 md:col-span-3">
                  <TagList tags={project.tags} />
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground transition-all group-hover:rotate-45 group-hover:text-primary" />
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </InView>
    </div>
  )
}

export function MotionPortfolio({
  mode,
  onModeChange,
  onSelectProject,
}: {
  mode: ViewMode
  onModeChange: (m: ViewMode) => void
  onSelectProject: (p: Project) => void
}) {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <>
      <StoryHeader mode={mode} onModeChange={onModeChange} />
      <main>
        <Hero />

        <section id="organizations" aria-labelledby="organizations-title">
          <div className="mx-auto max-w-7xl border-x border-border px-4 md:px-8">
            <SectionIntro
              id="organizations"
              title="Teams & organizations"
              kicker="Where I've led, researched, and built alongside other people."
            />
            <InView>
              <ol className="pb-16 md:pb-24">
                {organizations.map((org, i) => (
                  <motion.li
                    key={org.id}
                    variants={reveal}
                    className="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:gap-6"
                  >
                    <span className="font-mono text-sm text-primary md:col-span-1">{`${String(i + 1).padStart(3, "0")}.`}</span>
                    <div className="flex flex-col gap-1 md:col-span-5">
                      <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{org.name}</h3>
                      <p className="text-muted-foreground">{org.role}</p>
                    </div>
                    <ul className="flex flex-col gap-2 md:col-span-4">
                      {org.highlights?.map((h) => (
                        <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span aria-hidden="true" className="font-mono text-primary">
                            {"→"}
                          </span>
                          {h}
                        </li>
                      ))}
                    </ul>
                    <p className="flex flex-col gap-1 font-mono text-xs text-muted-foreground md:col-span-2 md:text-right">
                      <span className="text-foreground">{org.date}</span>
                      {org.type ? <span>{org.type}</span> : null}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </InView>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="border-t border-border">
          <div className="mx-auto max-w-7xl border-x border-border px-4 md:px-8">
            <SectionIntro
              id="projects"
              title="Selected work"
              kicker="Research, systems and one very popular Discord bot."
            />
            {featured.map((project, i) => (
              <FeaturedChapter key={project.id} project={project} index={i} total={featured.length} onSelect={onSelectProject} />
            ))}
            <ProjectIndex items={rest} onSelect={onSelectProject} />
          </div>
        </section>

        <section id="achievements" aria-labelledby="achievements-title" className="border-t border-border">
          <div className="mx-auto max-w-7xl border-x border-border px-4 md:px-8">
            <SectionIntro id="achievements" title="Honor roll" kicker="Competitions, awards, and academic honors." />
            <InView className="pb-16 md:pb-24">
              <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
                {achievements.map((a) => (
                  <motion.li key={a.id} variants={reveal} className="flex flex-col gap-6 bg-background p-6 md:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <span className="border border-primary px-2 py-0.5 font-mono text-xs text-primary">{a.year}</span>
                      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{a.category}</span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="text-balance text-3xl font-semibold leading-none tracking-tight">{a.title}</h3>
                      <p className="font-mono text-xs text-muted-foreground">
                        {a.issuer}
                        {a.placement ? ` · ${a.placement}` : ""}
                      </p>
                    </div>
                    {a.description ? <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{a.description}</p> : null}
                  </motion.li>
                ))}
              </ul>
            </InView>
          </div>
        </section>

        <footer className="border-t border-border">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 border-x border-border px-4 py-16 md:px-8 md:py-24">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{"[ End ] — Say hello"}</p>
            <a
              href={`mailto:${profile.email}`}
              className="text-balance break-all text-4xl font-semibold tracking-tighter transition-colors hover:text-primary md:text-7xl"
            >
              {profile.email}
            </a>
            <FooterQuote className="justify-end" />
            <div className="flex flex-col gap-4 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
              <SocialLinkList />
              <span className="hidden font-mono text-xs text-muted-foreground md:inline">{"Tip: Ctrl / Alt + 1–4 jumps between sections"}</span>
              <span className="font-mono text-xs text-muted-foreground">{`© ${new Date().getFullYear()} ${profile.name}`}</span>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
