import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/data/projects"
import { Section, SubSection } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"
import { CaseStudyDialog, type CaseStudy } from "@/components/site/case-study-dialog"
import { Tilt } from "@/components/site/tilt"

// A color stage per featured project (Nalack violet, Staygent orange, ShopAlly amber).
const THEMES = [
  {
    stage: "from-violet-300/70 via-fuchsia-200/60 to-rose-100/50 dark:from-violet-900/60 dark:via-fuchsia-900/30 dark:to-rose-950/20",
    chip: "bg-violet-100 text-violet-900 dark:bg-violet-950/70 dark:text-violet-200",
    dot: "bg-violet-500",
  },
  {
    stage: "from-orange-300/70 via-amber-200/60 to-rose-100/50 dark:from-orange-900/60 dark:via-amber-900/30 dark:to-rose-950/20",
    chip: "bg-orange-100 text-orange-900 dark:bg-orange-950/70 dark:text-orange-200",
    dot: "bg-orange-500",
  },
  {
    stage: "from-amber-200/80 via-yellow-100/60 to-lime-100/50 dark:from-amber-900/50 dark:via-yellow-900/25 dark:to-lime-950/20",
    chip: "bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-200",
    dot: "bg-amber-500",
  },
]

const FEATURED_COUNT = 3

type Project = (typeof projects)[number]

const isRepo = (url: string) => url.includes("github.com")

function toCaseStudy(p: Project): CaseStudy {
  const roles: CaseStudy["roles"] = []
  if ("backendRole" in p && p.backendRole) roles.push({ role: p.backendRole.role, responsibilities: p.backendRole.responsibilities })
  if ("frontendRole" in p && p.frontendRole) roles.push({ role: p.frontendRole.role, responsibilities: p.frontendRole.responsibilities })

  // Titles are stored as "Name - Tagline"; show the name as the title.
  const [name] = p.title.split(" - ")
  return {
    title: name,
    year: p.date,
    summary: p.description,
    overview: p.details.overview,
    features: p.details.features,
    impact: p.details.impact,
    tech: p.tech,
    image: p.image,
    liveUrl: p.demo && !isRepo(p.demo) ? p.demo : undefined,
    repoUrl: isRepo(p.github) ? p.github : undefined,
    roles,
  }
}

const hostOf = (url?: string) => (url ? new URL(url).hostname.replace(/^www\./, "") : undefined)

export function Work() {
  const featured = projects.slice(0, FEATURED_COUNT)
  const more = projects.slice(FEATURED_COUNT)

  return (
    <Section
      id="work"
      index="01"
      label="Selected work"
      title={
        <>
          Systems in production, <em className="text-gradient">not just on GitHub.</em>
        </>
      }
      intro="Platforms I've built end to end, from schema and APIs to deployment, followed by data and ML projects."
    >
      <div className="space-y-20 md:space-y-28">
        {featured.map((p, i) => {
          const study = toCaseStudy(p)
          const tagline = p.title.split(" - ")[1]
          const theme = THEMES[i % THEMES.length]
          return (
            <Reveal key={p.id}>
              <article className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
                <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br p-5 sm:p-8 md:p-10 ${theme.stage}`}>
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -right-3 -bottom-10 font-serif text-[9rem] leading-none font-light text-white/50 select-none md:text-[12rem] dark:text-white/[0.06]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Tilt className="relative rounded-xl">
                      <Cover study={study} />
                    </Tilt>
                  </div>
                </div>
                <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <p className="eyebrow flex flex-wrap items-center">
                    <span className={`mr-2 inline-block h-2 w-2 rounded-full ${theme.dot}`} />
                    <span className="text-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span className="mx-2">·</span>
                    {p.date}
                    {tagline && (
                      <>
                        <span className="mx-2">·</span>
                        {tagline}
                      </>
                    )}
                  </p>
                  <h3 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{study.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground text-pretty">{p.description}</p>
                  {study.roles.length > 0 && (
                    <p className="mt-4 text-sm">
                      <span className="text-muted-foreground">Role — </span>
                      {study.roles.map((r) => r.role).join(" & ")}
                    </p>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {p.tech.slice(0, 6).map((t) => (
                      <li key={t} className={`rounded-full px-2.5 py-1 text-xs font-medium ${theme.chip}`}>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <CaseStudyDialog study={study} />
                    {study.liveUrl && <ExtLink href={study.liveUrl}>{hostOf(study.liveUrl)}</ExtLink>}
                    {study.repoUrl && <ExtLink href={study.repoUrl}>Code</ExtLink>}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      <SubSection title="More projects · data &amp; machine learning">
        <ul className="grid gap-4 md:grid-cols-2">
          {more.map((p, i) => {
            const study = toCaseStudy(p)
            return (
              <li key={p.id}>
                <Reveal delay={(i % 2) * 80} className="h-full">
                  <div className="spotlight group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow">{p.date}</span>
                      <span className="font-serif text-3xl leading-none font-light text-muted-foreground/40 transition-colors group-hover:text-primary">
                        {String(i + 4).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl leading-snug">{study.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 5).map((t) => (
                        <li key={t} className="rounded-full bg-muted px-2.5 py-1 text-xs">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex gap-5 pt-6">
                      <CaseStudyDialog study={study} triggerLabel="Details" />
                      {study.repoUrl && <ExtLink href={study.repoUrl}>Code</ExtLink>}
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </SubSection>
    </Section>
  )
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-sm font-medium">
      {children}
      <ArrowUpRight className="h-3.5 w-3.5" />
    </a>
  )
}

/** Screenshot in a quiet browser frame, or a typographic cover when there is no usable screenshot. */
function Cover({ study }: { study: CaseStudy }) {
  return (
    <div className="overflow-hidden rounded-xl border border-black/5 bg-card shadow-[0_30px_60px_-25px_rgba(0,0,0,0.45)] dark:border-white/10">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="h-2 w-2 rounded-full bg-border" />
        <span className="ml-3 font-mono text-[11px] text-muted-foreground">{hostOf(study.liveUrl) ?? study.title}</span>
      </div>
      {study.image ? (
        <Image
          src={study.image}
          alt={`${study.title} screenshot`}
          width={1600}
          height={1000}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="aspect-[16/10] w-full object-cover object-top"
        />
      ) : (
        <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden bg-card p-5 sm:p-8 md:p-5 lg:p-10">
          <div aria-hidden className="dot-grid absolute inset-0 opacity-70" />
          <p className="eyebrow relative hidden sm:block md:hidden lg:block">{study.roles.map((r) => r.role).join(" · ")}</p>
          <div className="relative mt-auto">
            <p className="text-gradient pb-2 font-serif text-4xl leading-tight italic sm:text-5xl md:text-4xl lg:text-7xl">{study.title}</p>
            <p className="mt-3 max-w-md font-mono text-[11px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-xs md:mt-1 lg:mt-4">{study.tech.slice(0, 8).join(" · ")}</p>
          </div>
        </div>
      )}
    </div>
  )
}
