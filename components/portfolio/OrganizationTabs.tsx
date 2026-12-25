"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { organizationCategories, organizations } from "@/src/data/portfolio"

// Labels, order and membership are all set in portfolio.ts.
const categories = organizationCategories.map(({ label, ids }) => ({
  label,
  items: organizations.filter((o) => ids.includes(o.id)),
}))

export function OrganizationTabs() {
  const [active, setActive] = useState(categories[0]?.label)
  const items = categories.find((c) => c.label === active)?.items ?? []

  return (
    <div className="grid grid-cols-1 gap-6 pb-16 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10 md:pb-24">
      <nav aria-label="Organization categories" className="self-start md:sticky md:top-24">
        <ul className="flex flex-wrap gap-2 md:flex-col md:gap-0 md:border-t md:border-border">
          {categories.map(({ label: c, items: inCategory }) => (
            <li key={c}>
              <button
                type="button"
                aria-pressed={c === active}
                onClick={() => setActive(c)}
                className="flex w-full items-center justify-between gap-3 border border-border px-3 py-2 text-left font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:bg-card hover:text-foreground aria-pressed:bg-card aria-pressed:text-primary md:border-x-0 md:border-t-0 md:py-4"
              >
                {c}
                <span>{inCategory.length}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <motion.ol
        key={active}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="border-t border-border"
      >
        {items.map((org) => (
          <li key={org.id} className="flex flex-col gap-4 border-b border-border py-8">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{org.name}</h3>
                <p className="text-muted-foreground">{org.role}</p>
              </div>
              <p className="shrink-0 font-mono text-xs text-foreground">{org.date}</p>
            </div>
            <ul className="flex flex-col gap-2">
              {org.highlights?.map((h) => (
                <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden="true" className="font-mono text-primary">→</span>
                  {h}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </motion.ol>
    </div>
  )
}
