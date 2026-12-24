/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — the single source of truth for the entire website.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  Every piece of text, link, project, organization and achievement on the site
 *  is read from this file. Both the Story view and the Static view render from
 *  these exact arrays, so you never need to touch a component to update content.
 *
 *  HOW TO ADD SOMETHING NEW
 *  ────────────────────────
 *  • New project      → copy one object in `projects` and paste it into the array.
 *  • New organization → copy one object in `organizations` and paste it.
 *  • New achievement  → copy one object in `achievements` and paste it.
 *
 *  Optional fields (marked with `?`) can simply be omitted — the UI hides
 *  anything that isn't provided (e.g. no `liveUrl` → no "Live demo" button).
 *  Array order = display order. Put the newest / most important items first.
 */

// ─── Types ───────────────────────────────────────────────────────────────────

export type SocialPlatform = "github" | "linkedin" | "medium"

export interface SocialLink {
  platform: SocialPlatform
  /** Visible label, e.g. "GitHub" */
  label: string
  url: string
  /** Short handle shown in monospace, e.g. "@srivishnu" */
  handle?: string
}

export interface CurrentPosition {
  /** e.g. "Software Engineering Intern" */
  title: string
  /** e.g. "Acme Corp" */
  org: string
  url?: string
}

export interface Profile {
  name: string
  /** Short role used in the page title / SEO, e.g. "Software Engineer" */
  role: string
  /** Your current overall position, shown under the name, e.g. "CS Student · University of X" */
  masthead: string
  /** One or two sentences shown in the hero. */
  summary: string
  /** Longer bio paragraph (optional). */
  bio?: string
  location?: string
  email: string
  /** Positions you currently hold, listed in the hero. */
  currentPositions?: CurrentPosition[]
  /** Portrait image path, e.g. "/images/me.jpg" in /public. Leave empty to show the placeholder frame. */
  photo?: string
  /** Optional link to a resume PDF. */
  resumeUrl?: string
}

export interface Project {
  /** Unique, URL-safe id. */
  id: string
  title: string
  /** One-line summary shown in lists. */
  summary: string
  /** Display date, e.g. "2025" or "Jan – Apr 2025". */
  date: string
  /** Tech stack tags rendered in monospace. */
  tags: string[]
  /** Featured projects get a full "chapter" in Story mode. */
  featured?: boolean
  /** Your role on the project, e.g. "Solo" or "Backend lead". */
  role?: string
  /** Full description shown in the project dialog. */
  description?: string
  /** Problem statement / context. */
  problem?: string
  /** Architecture or technical approach notes. */
  architectureNotes?: string
  /** Bulleted highlights shown in the dialog. */
  highlights?: string[]
  /** Headline metric, e.g. "40% faster cold starts". */
  metrics?: string
  githubUrl?: string
  liveUrl?: string
  mediumUrl?: string
}

export interface Organization {
  id: string
  name: string
  role: string
  /** Display date range, e.g. "2024 — Present". */
  date: string
  /** e.g. "Student Org", "Research", "Engineering Team" */
  type?: string
  location?: string
  /** Concise impact bullets. */
  highlights?: string[]
  url?: string
}

export interface Achievement {
  id: string
  title: string
  /** Issuer / event, e.g. "HackMIT" */
  issuer: string
  year: string
  /** e.g. "Hackathon", "Award", "Competition", "Academic" */
  category: string
  description?: string
  /** Placement or rank, e.g. "1st of 120 teams" */
  placement?: string
  url?: string
}

// ─── Profile ─────────────────────────────────────────────────────────────────

export const profile: Profile = {
  name: "Srivishnu Vusirikala",
  role: "Software Engineer",
  masthead: "Computer Science Student · University Name",
  summary:
    "I build reliable systems and thoughtful interfaces — from distributed backends to the pixels people actually touch.",
  bio: "Currently studying computer science and shipping projects at the intersection of infrastructure, machine learning, and developer tooling. I care about clear abstractions, fast feedback loops, and writing that explains the why.",
  location: "United States",
  email: "hello@srivishnu.dev",
  currentPositions: [
    { title: "Technical Lead", org: "ACM Student Chapter" },
    { title: "Undergraduate Researcher", org: "Distributed Systems Lab" },
    { title: "Co-organizer", org: "Campus Hackathon" },
  ],
}

// ─── Social links ────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    url: "https://github.com/your-username",
    handle: "@your-username",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/your-username",
    handle: "in/your-username",
  },
  {
    platform: "medium",
    label: "Medium",
    url: "https://medium.com/@your-username",
    handle: "@your-username",
  },
]

// ─── Tech stack ──────────────────────────────────────────────────────────────
// Shown as the rotating strip on the first screen. `icon` is a Simple Icons
// slug — find one at https://simpleicons.org (e.g. "nextdotjs", "nodedotjs").

export interface TechItem {
  name: string
  /** Simple Icons slug — find one at https://simpleicons.org */
  icon: string
}

export const footerQuote = "What's life without a few laughs?"

export const techStack: TechItem[] = [
  { name: "TypeScript", icon: "typescript" },
  { name: "Python", icon: "python" },
  { name: "Go", icon: "go" },
  { name: "Rust", icon: "rust" },
  { name: "C++", icon: "cplusplus" },
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "Redis", icon: "redis" },
  { name: "Docker", icon: "docker" },
  { name: "Kubernetes", icon: "kubernetes" },
  { name: "PyTorch", icon: "pytorch" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "GraphQL", icon: "graphql" },
]

// ─── Projects ────────────────────────────────────────────────────────────────
// To add a project: copy an object below, change the `id`, and edit the fields.

export const projects: Project[] = [
  {
    id: "edge-cache",
    title: "Edgecache",
    summary: "A distributed key-value cache with consistent hashing and live rebalancing.",
    date: "2026",
    tags: ["Go", "gRPC", "Raft", "Docker"],
    featured: true,
    role: "Solo project",
    description:
      "Edgecache is a horizontally scalable in-memory cache designed to keep p99 latency flat while nodes join and leave the cluster.",
    problem:
      "Naive modulo sharding reshuffles nearly every key when the cluster changes size, causing a stampede of cache misses against the origin database.",
    architectureNotes:
      "Keys are placed on a consistent-hash ring with virtual nodes. Cluster membership is coordinated through a Raft log, and rebalancing streams only the affected key ranges between peers over gRPC.",
    highlights: [
      "Implemented consistent hashing with 256 virtual nodes per peer",
      "Zero-downtime rebalancing via streamed key-range handoff",
      "Chaos test harness that randomly kills nodes under load",
    ],
    metrics: "p99 < 2ms at 50k ops/s",
    githubUrl: "https://github.com/your-username/edgecache",
    mediumUrl: "https://medium.com/@your-username/edgecache",
  },
  {
    id: "lecture-lens",
    title: "Lecture Lens",
    summary: "Turns hour-long lecture recordings into searchable, timestamped study notes.",
    date: "2025",
    tags: ["Python", "Whisper", "Next.js", "Postgres"],
    featured: true,
    role: "Team of 3 — ML & backend",
    description:
      "Lecture Lens transcribes lecture audio, segments it by topic, and generates linked notes so students can jump straight to the moment a concept was explained.",
    problem:
      "Students rewatch entire recordings to find a single explanation. Existing transcripts are walls of text with no structure.",
    architectureNotes:
      "An async job queue transcribes audio with Whisper, then a topic-segmentation pass embeds sentence windows and splits on semantic shifts. Notes and embeddings live in Postgres with pgvector for search.",
    highlights: [
      "Semantic search across a full semester of lectures",
      "Topic segmentation with timestamp deep-links",
      "Used by 300+ students in its first term",
    ],
    metrics: "300+ active students",
    githubUrl: "https://github.com/your-username/lecture-lens",
    liveUrl: "https://lecture-lens.example.com",
  },
  {
    id: "termtype",
    title: "termtype",
    summary: "A keyboard-first typing trainer that lives entirely in your terminal.",
    date: "2025",
    tags: ["Rust", "Ratatui", "CLI"],
    role: "Solo project",
    description:
      "termtype is a minimal typing trainer built for developers, with code-snippet drills and per-key latency heatmaps.",
    architectureNotes:
      "Built on an immediate-mode TUI loop with a fixed 60fps tick. Keystroke timings are stored in a compact ring buffer to render heatmaps without allocations.",
    highlights: [
      "Code-snippet drills in 12 languages",
      "Per-key latency heatmap",
      "Published to crates.io",
    ],
    githubUrl: "https://github.com/your-username/termtype",
  },
  {
    id: "campus-transit",
    title: "Campus Transit",
    summary: "Real-time shuttle tracking with arrival predictions for a university network.",
    date: "2024",
    tags: ["TypeScript", "React Native", "Mapbox", "Redis"],
    role: "Frontend lead",
    description:
      "A mobile app that shows live shuttle positions and predicts arrival times using historical route data.",
    highlights: [
      "Live GPS updates over WebSockets",
      "Arrival predictions within ±45s on average",
    ],
    metrics: "2k weekly riders",
    liveUrl: "https://transit.example.com",
  },
]

// ─── Organizations ───────────────────────────────────────────────────────────
// To add an organization: copy an object below and edit it. Newest first.

export const organizations: Organization[] = [
  {
    id: "acm",
    name: "ACM Student Chapter",
    role: "Technical Lead",
    date: "2025 — Present",
    type: "Student Org",
    highlights: [
      "Lead a 12-person team building internal tools for 400+ members",
      "Run a weekly systems-design workshop series",
    ],
  },
  {
    id: "systems-lab",
    name: "Distributed Systems Lab",
    role: "Undergraduate Researcher",
    date: "2024 — Present",
    type: "Research",
    highlights: [
      "Researching tail-latency reduction in replicated storage",
      "Co-authoring a workshop paper on adaptive request hedging",
    ],
  },
  {
    id: "hack-club",
    name: "University Hack Club",
    role: "Co-organizer",
    date: "2023 — 2025",
    type: "Leadership",
    highlights: [
      "Organized a 300-person annual hackathon",
      "Secured sponsorships from 8 companies",
    ],
  },
]

// ─── Achievements ────────────────────────────────────────────────────────────
// To add an achievement: copy an object below and edit it. Newest first.

export const achievements: Achievement[] = [
  {
    id: "hackathon-2026",
    title: "Grand Prize",
    issuer: "Regional Hackathon",
    year: "2026",
    category: "Hackathon",
    placement: "1st of 140 teams",
    description: "Built a real-time accessibility captioning tool in 36 hours.",
  },
  {
    id: "icpc-2025",
    title: "Regional Finalist",
    issuer: "ICPC",
    year: "2025",
    category: "Competition",
    placement: "Top 10%",
    description: "Competitive programming regional contest.",
  },
  {
    id: "deans-list",
    title: "Dean’s List",
    issuer: "University",
    year: "2024",
    category: "Academic",
    description: "Recognized for academic excellence across consecutive semesters.",
  },
  {
    id: "best-infra",
    title: "Best Infrastructure Hack",
    issuer: "Campus Hackathon",
    year: "2024",
    category: "Award",
    description: "Self-healing deployment pipeline for student projects.",
  },
]

// ─── Section metadata (used for navigation & counters) ───────────────────────

export const sections = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "organizations", label: "Organizations" },
  { id: "achievements", label: "Achievements" },
] as const

export type SectionId = (typeof sections)[number]["id"]
