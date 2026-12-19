import type { ReactNode } from "react"
import { Reveal } from "@/components/site/reveal"

type SectionHeaderProps = {
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
}

type SectionProps = SectionHeaderProps & {
  id: string
  /** "tint" sets the section on a slightly darker band, so neighbours read as separate blocks. */
  tone?: "plain" | "tint"
  children: ReactNode
}

/** Centered section heading: numbered pill, title and optional intro. */
export function SectionHeader({ index, label, title, intro }: SectionHeaderProps) {
  return (
    <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
      <p className="eyebrow rounded-full border border-border bg-card px-4 py-1.5">
        <span className="text-primary">{index}</span>
        <span className="mx-2">/</span>
        {label}
      </p>
      <h2 className="mt-6 font-serif text-4xl leading-[1.08] font-light tracking-tight text-balance md:text-6xl">{title}</h2>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground text-balance">{intro}</p>}
    </header>
  )
}

/** Full-width section: centered heading with the content below it. */
export function Section({ id, tone = "plain", children, ...header }: SectionProps) {
  return (
    <section id={id} className={tone === "tint" ? "border-y border-border bg-secondary/60" : ""}>
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Reveal>
          <SectionHeader {...header} />
        </Reveal>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  )
}

/** A titled group inside a section, its label centered between two hairlines. */
export function SubSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="mt-20 md:mt-24">
      <div className="mb-8 flex items-center gap-5">
        <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-transparent to-border" />
        <p className="eyebrow text-center">{title}</p>
        <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-transparent to-border" />
      </div>
      {children}
    </div>
  )
}
