import { ArrowUpRight, BrainCircuit, Cloud, Code2, Database } from "lucide-react"
import { experiences } from "@/data/experience"
import { toolkit } from "@/data/skills"
import { Section } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"

const AREA_ICONS: Record<string, React.ReactNode> = {
  Languages: <Code2 className="h-4 w-4" />,
  "ML & Data": <BrainCircuit className="h-4 w-4" />,
  "Cloud & DevOps": <Cloud className="h-4 w-4" />,
  "Backend & Data": <Database className="h-4 w-4" />,
}

export function Experience() {
  // Current roles first, then the rest in their listed order.
  const work = experiences
    .filter((e) => e.kind === "work")
    .sort((a, b) => Number(!a.period.includes("Present")) - Number(!b.period.includes("Present")))
  const community = experiences.filter((e) => e.kind === "community")

  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title={
        <>
          Where I&apos;ve <em className="text-gradient">built and led.</em>
        </>
      }
    >
      {/* Timeline: a gradient rail with a node per role */}
      <ol className="relative space-y-6 pl-8 md:pl-10">
        <span aria-hidden className="bg-gradient-brand absolute top-2 bottom-2 left-[7px] w-[2px] rounded-full opacity-60 md:left-[9px]" />
        {work.map((e) => {
          const current = e.period.includes("Present")
          return (
            <li key={e.id} className="relative">
              <span
                aria-hidden
                className="absolute top-7 -left-8 flex h-4 w-4 items-center justify-center rounded-full bg-background ring-2 ring-[var(--grad-2)] md:-left-10 md:h-5 md:w-5"
              >
                <span className={`h-1.5 w-1.5 rounded-full bg-[var(--grad-2)] md:h-2 md:w-2 ${current ? "animate-pulse" : ""}`} />
              </span>
              <Reveal className="spotlight rounded-2xl border border-border bg-card p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-2xl leading-tight md:text-3xl">{e.title.replace(/ — .*$/, "")}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {e.company} <span aria-hidden>·</span> {e.type}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] tracking-wide uppercase ${
                      current ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {current && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                    {e.period}
                  </span>
                </div>
                <ul className="mt-5 space-y-2">
                  {e.achievements.map((a) => (
                    <li key={a} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="bg-gradient-brand mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full" />
                      <span className="text-muted-foreground">{a}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {e.technologies.map((t) => (
                    <li key={t} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          )
        })}
      </ol>

      <div className="mt-20">
        <p className="eyebrow mb-5">Community &amp; leadership</p>
        <ul className="grid gap-3 md:grid-cols-3">
          {community.map((e) => {
            const url = "profileUrl" in e && e.profileUrl ? e.profileUrl : undefined
            const body = (
              <>
                <span className="eyebrow">{e.period.replace(" - ", " – ")}</span>
                <h3 className="mt-3 font-serif text-xl leading-snug">{e.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.company}</p>
                {url && (
                  <ArrowUpRight className="absolute top-5 right-5 h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                )}
              </>
            )
            const cls = "spotlight group relative block h-full rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1"
            return (
              <li key={e.id}>
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" className={cls}>
                    {body}
                  </a>
                ) : (
                  <div className={cls}>{body}</div>
                )}
              </li>
            )
          })}
        </ul>
      </div>

      <div className="mt-16">
        <p className="eyebrow mb-5">Toolkit</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {toolkit.map((group) => (
            <div key={group.area} className="spotlight rounded-2xl border border-border bg-card p-6">
              <h3 className="flex items-center gap-2.5 text-sm font-semibold">
                <span className="bg-gradient-brand flex h-7 w-7 items-center justify-center rounded-lg text-white">{AREA_ICONS[group.area]}</span>
                {group.area}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full bg-muted px-3 py-1 text-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
