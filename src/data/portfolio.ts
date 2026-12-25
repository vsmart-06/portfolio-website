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

export type SocialPlatform = "github" | "linkedin" | "medium" | "local"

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
  /** Display date, e.g. "2025" or "Jan - Apr 2025". */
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
  paperUrl?: string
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
  "name": "Srivishnu Vusirikala",
  "role": "Software Engineer",
  "masthead": "Computer Science · University of Illinois Urbana-Champaign",
  "summary": "I like hard problems in computer science and mathematics, from distributed systems to apps that thousands of people use.",
  "bio": "I'm an undergraduate studying computer science, with a dual degree in mathematics, at the University of Illinois Urbana-Champaign. Outside of code I love playing sports like chess, cricket, basketball, volleyball, squash, and table tennis! I also enjoy going on hikes and reading fantasy books! Welcome to my corner of the internet!",
  "location": "Champaign, Illinois",
  "email": "srivishnuvusirikala@gmail.com",
  "photo": "/profile.jpg",
  "currentPositions": [
    {
      "title": "Course Assistant: CS 341 (Systems Programming), CS 233 (Computer Architecture)",
      "org": "University of Illinois Urbana-Champaign"
    },
    {
      "title": "Research Assistant at xLab",
      "org": "University of Illinois Urbana-Champaign"
    }
  ]
}

// ─── Social links ────────────────────────────────────────────────────────────

export const socialLinks: SocialLink[] = [
  {
    "platform": "github",
    "label": "GitHub",
    "url": "https://github.com/vsmart-06",
    "handle": "@vsmart-06"
  },
  {
    "platform": "linkedin",
    "label": "LinkedIn",
    "url": "https://linkedin.com/in/srivishnu-vusirikala",
    "handle": "in/srivishnu-vusirikala"
  },
  {
    "platform": "medium",
    "label": "Medium",
    "url": "https://medium.com/@srivishnuvusirikala",
    "handle": "@srivishnuvusirikala"
  },
  {
    "platform": "local",
    "label": "CV",
    "url": "/resume.pdf",
    "handle": "cv"
  }
]

export interface TechItem {
  name: string
  /** Simple Icons slug — find one at https://simpleicons.org */
  icon: string
}

export const footerQuote = "What's life without a few laughs?"

export const techStack: TechItem[] = [
  {
    "name": "Python",
    "icon": "python"
  },
  {
    "name": "C",
    "icon": "c"
  },
  {
    "name": "C++",
    "icon": "cplusplus"
  },
  {
    "name": "Go",
    "icon": "go"
  },
  {
    "name": "Dart",
    "icon": "dart"
  },
  {
    "name": "Flutter",
    "icon": "flutter"
  },
  {
    "name": "Java",
    "icon": "openjdk"
  },
  {
    "name": "JavaScript",
    "icon": "javascript"
  },
  {
    "name": "TypeScript",
    "icon": "typescript"
  },
  {
    "name": "PHP",
    "icon": "php"
  },
  {
    "name": "Django",
    "icon": "django"
  },
  {
    "name": "Flask",
    "icon": "flask"
  },
  {
    "name": "Docker",
    "icon": "docker"
  },
  {
    "name": "Kubernetes",
    "icon": "kubernetes"
  },
  {
    "name": "MySQL",
    "icon": "mysql"
  },
  {
    "name": "PostgreSQL",
    "icon": "postgresql"
  },
  {
    "name": "Firebase",
    "icon": "firebase"
  },
  {
    "name": "React.js",
    "icon": "react"
  },
  {
    "name": "Node.js",
    "icon": "node.js"
  },
  {
    "name": "PyTorch",
    "icon": "pytorch"
  },
  {
    "name": "Laravel",
    "icon": "laravel"
  },
]

export const organizations: Organization[] = [
  {
    "id": "ca341",
    "name": "University of Illinois Urbana-Champaign",
    "role": "Infrastructure Course Assistant, CS 341: Systems Programming",
    "date": "Aug 2026 - Present",
    "type": "Teaching",
    "highlights": [
      "Held office hours for 300+ students, helping them debug C programs and master systems programming concepts",
      "Built and maintain course infrastructure, including an interview scheduling platform (React, Fastify, Postgres) for interview clinics, with Jenkins CI/CD",
      "Working under Prof. Lawrence Angrave"
    ]
  },
  {
    "id": "xlab",
    "name": "UIUC xLab",
    "role": "Research Assistant",
    "date": "May 2026 - Present",
    "type": "Research",
    "highlights": [
      "Contributing to SREGym, an open-source benchmark evaluating AI agents on production failures in distributed systems",
      "Designed an RFC-approved Kafka producer-leak fault, implementing its sidecar audit-logger injection and detection oracle",
      "Working under Prof. Tianyin Xu"
    ]
  },
  {
    "id": "ca233",
    "name": "University of Illinois Urbana-Champaign",
    "role": "Course Assistant, CS 233: Computer Architecture",
    "date": "Aug 2025 - Present",
    "type": "Teaching",
    "highlights": [
      "Led discussion sections guiding students through computer architecture concepts and assessments",
      "Held weekly office hours to provide individualized support",
      "Working under Prof. Geoffrey Herman"
    ]
  },
  {
    "id": "illini-dads",
    "name": "Illini Dads Association",
    "role": "Mobile Application Developer",
    "date": "Jan 2025 - Present",
    "type": "Engineering",
    "highlights": [
      "Built a Flutter app that helps 40,000+ parents navigate campus during Dads Weekend",
      "Integrated Google Maps and FEVO for navigation and ticket purchasing",
      "Added event scheduling, merchandise features and time-sensitive Firebase push notifications"
    ]
  },
  {
    "id": "cisco",
    "name": "Cisco",
    "role": "Software Engineer Intern",
    "date": "May 2026 - Aug 2026",
    "type": "Internship",
    "highlights": [
      "Built an AI-driven network diagnostics tool that root-causes faults on 100+ device topologies via natural language queries",
      "Created the on-prem stage that gathers CLI-based network state and obfuscated topology data, and generates fault hypotheses",
      "Designed the cloud LLM stage that assembles hypotheses into a runbook, validated across 33+ faults via a digital twin"
    ]
  },
  {
    "id": "acm",
    "name": "ACM @ UIUC",
    "role": "Infrastructure Team Member",
    "date": "Aug 2025 - Aug 2026",
    "type": "Engineering",
    "highlights": [
      "Developed open-source production backend infrastructure with Node.js, Fastify, DynamoDB and AWS",
      "Integrated Stripe ACH Push payments and built secure REST APIs to automate sponsorship workflows"
    ]
  },
  {
    "id": "parasol",
    "name": "Parasol Lab",
    "role": "Research Assistant",
    "date": "Jan 2026 - May 2026",
    "type": "Research",
    "highlights": [
      "Researched motion planning and multi-robot coordination under combinatorial and geometric constraints",
      "Studied motion planning algorithms including PRMs and RRTs",
      "Worked under Prof. Nancy Amato"
    ]
  },
  {
    "id": "ca411",
    "name": "University of Illinois Urbana-Champaign",
    "role": "Course Assistant, CS 411: Database Systems",
    "date": "Jan 2026 - May 2026",
    "type": "Teaching",
    "highlights": [
      "Facilitated weekly discussion sections for 300+ students on SQL, query optimization and data modeling",
      "Evaluated assignments and gave feedback, keeping grading consistent across a large course",
      "Worked under Prof. Abdu Alawini"
    ]
  },
  {
    "id": "ca128",
    "name": "University of Illinois Urbana-Champaign",
    "role": "Course Assistant, CS 128: Introduction to Computer Science 2 (C++)",
    "date": "Dec 2024 - May 2026",
    "type": "Teaching",
    "highlights": [
      "Ran office hours and discussion sessions for 1,000+ students",
      "Validated and stress-tested the machine problems used throughout the semester",
      "Worked under Prof. Michael Nowak"
    ]
  },
  {
    "id": "life-home",
    "name": "McKechnie Family LIFE Home",
    "role": "Research Intern",
    "date": "Jan 2025 - Dec 2025",
    "type": "Research",
    "highlights": [
      "Integrated GPT-3.5 into the Misty robot, enabling it to communicate with other robots in the lab",
      "Implemented voice-controlled navigation within the Misty robot",
      "Programmed the Stretch robot with Stretch AI to follow voice commands for object manipulation and navigation",
      "Worked under Prof. Harshal Mahajan"
    ]
  },
  {
    "id": "bricks",
    "name": "Bricks 4 Kidz",
    "role": "Software Intern",
    "date": "Jun 2025 - Aug 2025",
    "type": "Internship",
    "highlights": [
      "Built a Python reporting suite that automated analysis, reducing manual effort and making insights more accessible",
      "Migrated the backend to Laravel, improving performance and scalability, and added features for franchise operations"
    ]
  },
  {
    "id": "robotouch",
    "name": "RoboTouch Lab",
    "role": "Research Assistant",
    "date": "Jan 2025 - Apr 2025",
    "type": "Research",
    "highlights": [
      "Developed the simulation toolbox for GelSight tactile sensors",
      "Wrote a Python plugin for a custom Blender rendering environment to simulate the sensors",
      "Worked under Prof. Wenzhen Yuan"
    ]
  },
  {
    "id": "ehr",
    "name": "University of Illinois Urbana-Champaign",
    "role": "Head of Technology for EHR",
    "date": "Sep 2024 - Apr 2025",
    "type": "Engineering",
    "highlights": [
      "Created a cross-platform all-in-one health data app (Flutter, Django, PostgreSQL)",
      "Connected to national healthcare providers through India's Unified Health Interface",
      "Enabled storage of radiology reports and blood tests for doctors to access"
    ]
  },
  {
    "id": "stemist",
    "name": "STEMist Education",
    "role": "Senior Bot Developer",
    "date": "Jul 2023 - Aug 2024",
    "type": "Engineering",
    "highlights": [
      "Built out the STEMMie Discord bot in Python, hosted on Heroku",
      "Added member onboarding and offboarding, task management and workflow automation"
    ]
  },
  {
    "id": "math-club",
    "name": "Greenwood High International School",
    "role": "President, Math Club",
    "date": "Aug 2023 - Apr 2024",
    "type": "High school",
    "highlights": [
      "Held weekly problem-solving sessions on advanced math",
      "Hosted quiz sessions and organized Pi Day"
    ]
  },
  {
    "id": "ignite",
    "name": "Greenwood High International School",
    "role": "Head of Technology, IGNITE 2023",
    "date": "Aug 2023 - Nov 2023",
    "type": "High school",
    "highlights": [
      "Led a team of 4 to build the Flutter website for the annual inter-school cultural fest (1,300+ participants)",
      "Coordinated with departments on requirements"
    ]
  },
  {
    "id": "labra",
    "name": "Labra.io",
    "role": "Software Intern",
    "date": "Jun 2023 - Aug 2023",
    "type": "Internship",
    "highlights": [
      "Built Flask REST APIs collecting data from sources such as Jira to simplify management workflows",
      "Developed a dashboard showing the collected data to managers"
    ]
  },
  {
    "id": "gwhmun",
    "name": "Greenwood High International School",
    "role": "Undersecretary General of Technology, GWHMUN 2023",
    "date": "May 2023 - Aug 2023",
    "type": "High school",
    "highlights": [
      "Led a team of 4 to build the Flutter website for Bangalore's largest school-run MUN conference",
      "Coordinated with school departments and the organizing committee"
    ]
  },
    {
    "id": "awesomemath",
    "name": "AwesomeMath",
    "role": "Summer Program Participant",
    "date": "Jun 2022 - July 2022",
    "type": "High school",
    "highlights": [
      "Studied advanced mathematics in a program for gifted students",
      "Explored the Cauchy-Schwarz inequality, Newton sums and Newton's theorem, analytical trigonometry, roots of unity and more"
    ]
  },
  {
    "id": "excel-core",
    "name": "Excel Core Robotics",
    "role": "Co-Founder",
    "date": "May 2020 - Aug 2020",
    "type": "High school",
    "highlights": [
      "Created lessons teaching movement, sensing and other robotics basics with real-world examples",
      "Organized team-building activities; capstone was a floor-cleaning robot"
    ]
  }
]

export const organizationCategories: { label: string; ids: string[] }[] = [
  { label: "Internships", ids: ["cisco", "bricks", "labra"] },
  { label: "Research", ids: ["xlab", "parasol", "life-home", "robotouch"] },
  { label: "Teaching", ids: ["ca341", "ca233", "ca411", "ca128"] },
  { label: "Engineering", ids: ["illini-dads", "acm", "ehr", "stemist"] },
  { label: "High school", ids: ["math-club", "ignite", "gwhmun", "awesomemath", "excel-core"] },
]

export const projects: Project[] = [
  {
    "id": "distributed-systems",
    "title": "Distributed systems projects",
    "date": "Aug 2026 - Dec 2026",
    "summary": "A heartbeat-style failure detector, a distributed key-value store and an exactly-once and autoscaling stream processor.",
    "tags": [
      "Go",
      "Replication",
      "Fault tolerance"
    ],
    "featured": true,
    "problem": "Machines fail and messages get repeated, yet data has to stay available and results correct.",
    "architectureNotes": "A Cassandra-style key-value store and heartbeat failure detector, plus a stream processor in Go that uses idempotent tasks and checkpointing.",
    "highlights": [
      "Failure detection with and without suspicion",
      "Replication with strong and eventual consistency",
      "Autoscaling of stream processing stages"
    ],
    "githubUrl": "https://github.com/vsmart-06/distributed-systems-projects"
  },
  {
    "id": "melanoma",
    "title": "Self-supervised melanoma diagnosis",
    "date": "Mar 2023 - Aug 2023",
    "summary": "Research on whether self-supervised pre-training improves melanoma patch classification.",
    "metrics": "Increase in accuracy by ~10%",
    "tags": [
      "Machine learning",
      "Healthcare"
    ],
    "featured": true,
    "problem": "Melanoma diagnosis demands high accuracy, so even small model improvements matter.",
    "architectureNotes": "Studied self-supervision as a pre-training step for neural networks that classify melanoma patches, working with a PhD candidate from Cornell.",
    "highlights": [
      "Published in the International Journal of Science and Innovative Engineering and Technology",
      "Presented at the International Conference on Engineering and Advancements in Technology"
    ],
    "paperUrl": "https://arxiv.org/abs/2407.14628"
  },
  {
    "id": "relayroute",
    "title": "RelayRoute",
    "date": "Mar 2026",
    "summary": "A relay-delivery backend that hands orders between partners across city zones.",
    "tags": ["Python", "PostgreSQL", "Google Maps", "DBSCAN", "Dijkstra"],
    "role": "Team of 3",
    "featured": false,
    "problem": "In quick commerce, one rider usually carries an order the whole way. Splitting the trip into short, zone-based legs lets each partner stay local.",
    "architectureNotes": "Clusters restaurants into zones with DBSCAN, places drop-off points, and uses Dijkstra over neighboring zones to build each order's relay chain. Separate app and partner APIs coordinate the handoffs.",
    "highlights": [
      "Same-zone orders skip the relay and go directly",
      "Live zone load and drop-off capacity status",
      "Map demo showing zones and relay paths"
    ],
    "githubUrl": "https://github.com/vsmart-06/hackillinois-2026"
  },
  {
    "id": "polynomials",
    "title": "Solving depressed polynomials",
    "date": "Feb 2023 - Jan 2024",
    "summary": "Closed-form solutions for special families of higher-degree polynomials.",
    "tags": [
      "Math research",
      "Algebra"
    ],
    "featured": false,
    "problem": "Polynomials of degree 5 and higher have no general solution in radicals, but restricted families can still be solved.",
    "architectureNotes": "Extended the ideas in Cardano's method for cubics to restricted depressed polynomials of degrees 5 to 8, then generalized the pattern to any degree.",
    "highlights": [
      "Derived the coefficient restrictions for each family",
      "Solutions give all the roots"
    ],
    "paperUrl": "https://tinyurl.com/solving-depressed-polynomials"
  },
  {
    "id": "oral-cancer",
    "title": "Oral cancer detection",
    "date": "Oct 2022 - Jul 2023",
    "summary": "An app that screens images for oral cancer.",
    "metrics": "~80% accuracy on unseen images",
    "tags": [
      "Machine learning",
      "App"
    ],
    "featured": false,
    "problem": "Oral cancer is very common in India, and catching it from an image could help.",
    "architectureNotes": "Built an application around a trained image model, guided by Prof. Prasad Sudhakar of IISc Bangalore.",
    "highlights": [
      "A research prototype, not accurate enough for clinical use"
    ],
    "paperUrl": "https://tinyurl.com/oral-cancer-app-presentation"
  },
  {
    "id": "board-bot",
    "title": "Minesweeper Bot",
    "date": "Oct 2021 - Dec 2022",
    "summary": "A Discord bot that brings classic games to the platform.",
    "metrics": "4,000+ servers",
    "tags": [
      "Discord",
      "Games"
    ],
    "featured": false,
    "problem": "Friends on Discord had no easy way to play classic games together in chat.",
    "architectureNotes": "One bot covering Minesweeper, Connect 4, Othello, Mastermind, Battleship, Yahtzee, Hangman, Uno and more.",
    "highlights": [
      "Adopted in 4,000+ servers"
    ],
    "liveUrl": "https://minesweeper-bot.carrd.co"
  }
]

export const achievements: Achievement[] = [
  {
    "id": "college-honors",
    "title": "College Honors",
    "issuer": "University of Illinois Urbana-Champaign",
    "year": "2024-Present",
    "category": "Honors",
    "description": "Recognized for academic performance through the James Scholar honors program, the Dean's List and Tau Beta Pi, the national engineering honor society."
  },
  {
    "id": "illinois-scl",
    "title": "Illinois Engineering Achievement Scholarship",
    "issuer": "University of Illinois Urbana-Champaign",
    "year": "2025-27",
    "category": "Scholarship",
    "description": "Merit-based scholarship recognizing outstanding academic performance and success in engineering. Awarded $6,000 for the 2025-26 academic year, and $2,500 for the 2026-27 academic year."
  },
  {
    "id": "nmsqt",
    "title": "National Merit Scholarship Finalist",
    "issuer": "National Merit Scholarship Corporation",
    "year": "2024",
    "category": "Scholarship",
    "description": "Top 15,000 out of 1.5M PSAT/NMSQT candidates globally."
  },
  {
    "id": "intuit",
    "title": "Intuit Scholarship Program Winner",
    "issuer": "Intuit",
    "year": "2020-24",
    "category": "Scholarship",
    "description": "Academic scholarship awarded to the top 10% of applicants globally. Received $10,000 a year for 4 years."
  },
  {
    "id": "aime",
    "title": "American Invitational Mathematics Examination (AIME) Qualifier",
    "issuer": "Mathematical Association of America",
    "year": "2023",
    "category": "Olympiad",
    "description": "Qualified for the AIME due to superior performance in the American Mathematics Competition (AMC), top 5% globally."
  },
  {
    "id": "chess",
    "title": "7th Karnataka State School Chess Team Championship",
    "issuer": "Karnataka State",
    "year": "2023",
    "category": "Chess",
    "description": "Captained the school team to 3rd place in the U-18 category."
  },
  {
    "id": "wissen",
    "title": "Wissen School Quiz Competition 2023",
    "issuer": "Wissen",
    "year": "2023",
    "category": "Quiz",
    "description": "Placed in the top 5 out of 350+ school teams from across India."
  },
  {
    "id": "greenwood",
    "title": "Greenwood High Merit Scholarship",
    "issuer": "Greenwood High International School",
    "year": "2022",
    "category": "Scholarship",
    "description": "Awarded $5,000 for achieving 9/9 A*s in the 10th grade IGCSE board exams."
  },
  {
    "id": "inoi",
    "title": "Indian National Olympiad in Informatics (INOI) Qualifier",
    "issuer": "Indian Computing Olympiad",
    "year": "2022",
    "category": "Olympiad",
    "description": "Qualified by achieving the required cutoff in the Zonal Computing Olympiad (ZCO), top 25%."
  },
  {
    "id": "ioqm",
    "title": "Indian Olympiad Qualifier in Mathematics (IOQM)",
    "issuer": "Indian Mathematical Olympiad",
    "year": "2022",
    "category": "Olympiad",
    "description": "Awarded a merit certificate for achieving the required cutoff score."
  }
]

// ─── Section metadata (used for navigation & counters) ───────────────────────

export const sections = [
  { id: "home", label: "Home" },
  { id: "organizations", label: "Organizations" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
] as const

export type SectionId = (typeof sections)[number]["id"]
