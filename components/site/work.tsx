import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/data/projects"
import { Section } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"
import { CaseStudyDialog, type CaseStudy } from "@/components/site/case-study-dialog"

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
          Systems in production, <em className="text-muted-foreground">not just on GitHub.</em>
        </>
      }
      intro="Platforms I've built end to end, from schema and APIs to deployment, followed by data and ML projects."
    >
      <div className="space-y-20 md:space-y-28">
        {featured.map((p, i) => {
          const study = toCaseStudy(p)
          const tagline = p.title.split(" - ")[1]
          return (
            <Reveal key={p.id}>
              <article className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
                <div className={`md:col-span-7 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  <Cover study={study} />
                </div>
                <div className={`md:col-span-5 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                  <p className="eyebrow">
                    <span className="text-primary">{String(i + 1).padStart(2, "0")}</span>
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
                  <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">{p.tech.slice(0, 6).join("  ·  ")}</p>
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

      <div className="mt-24">
        <p className="eyebrow mb-4">More projects · data &amp; machine learning</p>
        <ul className="border-t border-border">
          {more.map((p) => {
            const study = toCaseStudy(p)
            return (
              <li key={p.id} className="group border-b border-border">
                <div className="grid gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6">
                  <p className="eyebrow md:col-span-1">{p.date}</p>
                  <div className="md:col-span-8">
                    <h3 className="font-serif text-2xl leading-snug transition-colors group-hover:text-primary">{study.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                    <p className="mt-3 font-mono text-xs text-muted-foreground">{p.tech.slice(0, 5).join("  ·  ")}</p>
                  </div>
                  <div className="mt-2 flex gap-5 md:col-span-3 md:mt-0 md:justify-end">
                    <CaseStudyDialog study={study} triggerLabel="Details" />
                    {study.repoUrl && <ExtLink href={study.repoUrl}>Code</ExtLink>}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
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
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_0_rgba(0,0,0,0.03),0_24px_48px_-24px_rgba(0,0,0,0.25)]">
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
        <div className="relative flex aspect-[16/10] flex-col justify-between overflow-hidden bg-muted p-5 sm:p-8 md:p-10">
          <div aria-hidden className="dot-grid absolute inset-0 opacity-70" />
          <p className="eyebrow relative hidden sm:block">{study.roles.map((r) => r.role).join(" · ")}</p>
          <div className="relative mt-auto">
            <p className="font-serif text-4xl leading-none sm:text-5xl md:text-7xl">{study.title}</p>
            <p className="mt-3 max-w-md font-mono text-[11px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-xs">{study.tech.slice(0, 8).join(" · ")}</p>
          </div>
        </div>
      )}
    </div>
  )
}
