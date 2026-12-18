"use client"

import { ArrowUpRight } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { ProjectPreview } from "@/components/project-preview"

export type CaseStudy = {
  title: string
  year: string
  summary: string
  overview: string
  features: string[]
  impact: string
  tech: string[]
  image: string
  liveUrl?: string
  repoUrl?: string
  roles: { role: string; responsibilities: string[] }[]
}

export function CaseStudyDialog({ study, triggerLabel = "Read case study" }: { study: CaseStudy; triggerLabel?: string }) {
  return (
    <Dialog>
      <DialogTrigger className="link-underline inline-flex items-center gap-1 text-sm font-medium">
        {triggerLabel} <span aria-hidden>→</span>
      </DialogTrigger>
      <DialogContent className="max-h-[88vh] overflow-y-auto rounded-2xl border-border bg-background p-0 sm:max-w-3xl">
        <div className="border-b border-border px-6 pt-8 pb-6 md:px-10">
          <p className="eyebrow">Case study · {study.year}</p>
          <DialogTitle className="mt-3 font-serif text-3xl leading-tight font-normal md:text-5xl">{study.title}</DialogTitle>
          <DialogDescription className="mt-3 text-base text-muted-foreground">{study.summary}</DialogDescription>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {study.liveUrl && (
              <a href={study.liveUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                Visit live site <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {study.repoUrl && (
              <a href={study.repoUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                Source code <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="space-y-10 px-6 py-8 md:px-10">
          {study.liveUrl && (
            <ProjectPreview
              url={study.liveUrl}
              fallbackImage={study.image || "/placeholder.svg"}
              title={study.title}
              className="aspect-[16/10] w-full"
              interactive
            />
          )}

          <Block label="Overview">
            <p className="leading-relaxed text-pretty">{study.overview}</p>
          </Block>

          {study.roles.map((r) => (
            <Block key={r.role} label="My role">
              <p className="font-medium">{r.role}</p>
              <List items={r.responsibilities} />
            </Block>
          ))}

          <Block label="What it does">
            <List items={study.features} />
          </Block>

          <Block label="Outcome">
            <p className="leading-relaxed text-pretty">{study.impact}</p>
          </Block>

          <Block label="Stack">
            <p className="font-mono text-sm leading-relaxed text-muted-foreground">{study.tech.join("  ·  ")}</p>
          </Block>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 md:grid-cols-[9rem_1fr] md:gap-8">
      <p className="eyebrow pt-1">{label}</p>
      <div>{children}</div>
    </div>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed text-muted-foreground">
          <span aria-hidden className="mt-[0.75em] h-[1.5px] w-3 shrink-0 bg-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
