"use client"

import { useEffect, useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { ScrollProgress } from "@/components/site/scroll-progress"
import { CommandMenuButton } from "@/components/site/command-menu"

const nav = [
  { label: "Work", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Recognition", id: "recognition" },
  { label: "Writing", id: "writing" },
  { label: "About", id: "about" },
]

export function SiteHeader() {
  const [active, setActive] = useState("")
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const sections = [...nav.map((n) => n.id), "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => observer.observe(s))

    return () => {
      window.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "border-b border-border bg-background/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-serif text-2xl leading-none">Segni Girma</span>
          <span className="bg-gradient-brand hidden h-2 w-2 rounded-full transition-transform group-hover:scale-150 sm:inline-block" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`text-sm transition-colors hover:text-foreground ${
                active === item.id ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              <span className="relative">
                {item.label}
                <span
                  className={`bg-gradient-brand absolute -bottom-1.5 left-0 h-[2px] rounded-full transition-all duration-300 ${
                    active === item.id ? "w-full" : "w-0"
                  }`}
                />
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CommandMenuButton />
          <a
            href="#contact"
            className="hidden rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85 md:inline-flex"
          >
            Get in touch
          </a>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span className={`block h-px w-5 bg-foreground transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`block h-px w-5 bg-foreground transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      <ScrollProgress />

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border md:hidden">
          <ul className="mx-auto max-w-6xl px-6 py-4">
            {[...nav, { label: "Contact", id: "contact" }].map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-border py-3 last:border-0"
                >
                  <span className="eyebrow w-6">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-2xl">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
