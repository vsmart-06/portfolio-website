"use client"

import { useCallback, useEffect, useState } from "react"
import { MotionConfig } from "framer-motion"
import { sections, type Project } from "@/src/data/portfolio"
import type { ViewMode } from "./ModeToggle"
import { MotionPortfolio } from "./MotionPortfolio"
import { Navbar } from "./Navbar"
import { ProjectDialog } from "./ProjectDialog"
import { StaticPortfolio } from "./StaticPortfolio"

export function PortfolioShell() {
  const [mode, setMode] = useState<ViewMode>("story")
  const [project, setProject] = useState<Project | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const changeMode = useCallback((next: ViewMode) => {
    setMode(next)
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [])

  const openProject = useCallback((p: Project) => {
    setProject(p)
    setDialogOpen(true)
  }, [])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const digit = /^Digit([1-9])$/.exec(e.code)
      if (digit && !dialogOpen && (e.ctrlKey || e.altKey) && !e.metaKey && !e.shiftKey) {
        const section = sections[Number(digit[1]) - 1]
        const el = section && document.getElementById(section.id)
        if (!el) return
        e.preventDefault()
        el.scrollIntoView({ block: "start" })
        history.replaceState(null, "", `#${section.id}`)
        return
      }
      if (e.key.toLowerCase() !== "v" || e.metaKey || e.ctrlKey || e.altKey || dialogOpen) return
      const target = e.target as HTMLElement | null
      if (target && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return
      changeMode(mode === "story" ? "static" : "story")
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [mode, dialogOpen, changeMode])

  return (
    <MotionConfig reducedMotion="user">
      {mode === "story" ? (
        <MotionPortfolio mode={mode} onModeChange={changeMode} onSelectProject={openProject} />
      ) : (
        <>
          <Navbar mode={mode} onModeChange={changeMode} />
          <StaticPortfolio onSelectProject={openProject} />
        </>
      )}
      <ProjectDialog project={project} open={dialogOpen} onOpenChange={setDialogOpen} />
    </MotionConfig>
  )
}
