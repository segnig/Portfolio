import type { ReactNode } from "react"
import { Reveal } from "@/components/site/reveal"

type SectionProps = {
  id: string
  index: string
  label: string
  title: ReactNode
  intro?: ReactNode
  children: ReactNode
  className?: string
}

/** Numbered editorial section: a label column on the left, content on the right. */
export function Section({ id, index, label, title, intro, children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`border-t border-border ${className}`}>
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow lg:sticky lg:top-24">
              <span className="text-primary">{index}</span>
              <span className="mx-2">/</span>
              {label}
            </p>
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <h2 className="font-serif text-4xl leading-[1.08] font-light tracking-tight text-balance md:text-5xl">{title}</h2>
              {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">{intro}</p>}
            </Reveal>
            <div className="mt-12 md:mt-16">{children}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
