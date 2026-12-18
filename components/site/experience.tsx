import { ArrowUpRight } from "lucide-react"
import { experiences } from "@/data/experience"
import { toolkit } from "@/data/skills"
import { Section } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"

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
      <ol className="border-t border-border">
        {work.map((e) => (
          <li key={e.id} className="group border-b border-border">
            <Reveal className="grid gap-3 py-8 md:grid-cols-12 md:gap-6">
              <p className="eyebrow flex items-center gap-2 md:col-span-3 md:pt-2">
                <span className="bg-gradient-brand h-2 w-2 rounded-full transition-transform group-hover:scale-150" />
                {e.period}
              </p>
              <div className="md:col-span-9">
                <h3 className="font-serif text-2xl leading-tight md:text-3xl">{e.title.replace(/ — .*$/, "")}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {e.company} <span aria-hidden>·</span> {e.type}
                </p>
                <ul className="mt-5 space-y-2">
                  {e.achievements.map((a) => (
                    <li key={a} className="flex gap-3 leading-relaxed">
                      <span aria-hidden className="mt-[0.75em] h-[1.5px] w-3 shrink-0 bg-primary" />
                      <span className="text-muted-foreground">{a}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-mono text-xs text-muted-foreground">{e.technologies.join("  ·  ")}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <div className="mt-20 grid gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">Community &amp; leadership</p>
          <ul className="border-t border-border">
            {community.map((e) => (
              <li key={e.id} className="border-b border-border py-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium">
                    {"profileUrl" in e && e.profileUrl ? (
                      <a href={e.profileUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                        {e.title}
                        <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 align-[-1px]" />
                      </a>
                    ) : (
                      e.title
                    )}
                  </h3>
                  <span className="eyebrow shrink-0">{e.period.replace(" - ", "–")}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{e.company}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4">Toolkit</p>
          <dl className="border-t border-border">
            {toolkit.map((group) => (
              <div key={group.area} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-border py-5">
                <dt className="text-sm font-medium">{group.area}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
