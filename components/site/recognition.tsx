import { ArrowUpRight } from "lucide-react"
import { achievements, certificates } from "@/data/achievements"
import { CODEFORCES_HANDLE, LEETCODE_HANDLE, getCodeforcesStats, getLeetCodeStats } from "@/lib/coding-stats"
import { Section } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"

const fmt = (n: number) => n.toLocaleString("en-US")

export async function Recognition() {
  const [lc, cf] = await Promise.all([getLeetCodeStats(), getCodeforcesStats()])

  // Some awards are also listed as certificates; show each once.
  const awardTitles = new Set(achievements.map((a) => a.title))
  const certs = certificates.filter((c) => !awardTitles.has(c.title))

  const difficulty = [
    { label: "Easy", value: lc.easy, className: "bg-emerald-600/70 dark:bg-emerald-400/70" },
    { label: "Medium", value: lc.medium, className: "bg-amber-500/80 dark:bg-amber-400/70" },
    { label: "Hard", value: lc.hard, className: "bg-primary" },
  ]

  return (
    <Section
      id="recognition"
      index="03"
      label="Recognition"
      title={
        <>
          Awards, contests <em className="text-gradient">&amp; credentials.</em>
        </>
      }
    >
      {/* Awards */}
      <ol className="border-t border-border">
        {achievements.map((a) => (
          <li key={a.id} className="group border-b border-border transition-colors hover:bg-card/80">
            <Reveal className="grid gap-2 px-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6 md:px-4">
              <p className="eyebrow md:col-span-3">{a.date}</p>
              <div className="md:col-span-7">
                <h3 className="font-serif text-xl leading-snug transition-colors group-hover:text-primary md:text-2xl">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {a.issuer} — {a.description}
                </p>
              </div>
              <div className="md:col-span-2 md:text-right">
                {a.profileUrl && (
                  <a href={a.profileUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 text-sm">
                    View <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      {/* Competitive programming */}
      <div className="mt-20">
        <p className="eyebrow mb-6">Competitive programming · updated daily</p>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="spotlight rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8">
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-3xl">LeetCode</h3>
              <a href={`https://leetcode.com/u/${LEETCODE_HANDLE}/`} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                @{LEETCODE_HANDLE} <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              <Stat label="Solved" value={fmt(lc.solved)} />
              {lc.contestRating && <Stat label="Contest rating" value={fmt(lc.contestRating)} />}
              {lc.ranking && <Stat label="Global rank" value={`#${fmt(lc.ranking)}`} />}
            </dl>
            <div className="mt-8">
              <div className="flex h-1.5 overflow-hidden rounded-full bg-muted" role="img" aria-label={`${lc.easy} easy, ${lc.medium} medium, ${lc.hard} hard`}>
                {difficulty.map((d) => (
                  <div key={d.label} className={d.className} style={{ width: `${(d.value / Math.max(lc.solved, 1)) * 100}%` }} />
                ))}
              </div>
              <div className="mt-3 flex gap-5 font-mono text-xs text-muted-foreground">
                {difficulty.map((d) => (
                  <span key={d.label} className="inline-flex items-center gap-1.5">
                    <span className={`h-1.5 w-1.5 rounded-full ${d.className}`} />
                    {d.label} {d.value}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal className="spotlight rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1 md:p-8" delay={100}>
            <div className="flex items-baseline justify-between">
              <h3 className="font-serif text-3xl">Codeforces</h3>
              <a href={`https://codeforces.com/profile/${CODEFORCES_HANDLE}`} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                @{CODEFORCES_HANDLE} <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              <Stat label="Solved" value={fmt(cf.solved)} />
              <Stat label="Rated contests" value={fmt(cf.contests)} />
            </dl>
            <p className="mt-8 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">
              Also: 8th place at the 2024 ICPC Ethiopian Collegiate Programming Contest, and Most Consistent Problem
              Solver at A2SV G6.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Certifications */}
      <div className="mt-20">
        <p className="eyebrow mb-4">Certifications</p>
        <ul className="grid border-t border-border md:grid-cols-2 md:gap-x-10">
          {certs.map((c) => (
            <li key={c.id} className="border-b border-border">
              <a
                href={c.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 py-5"
              >
                <span>
                  <span className="block font-medium leading-snug transition-colors group-hover:text-primary">{c.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {c.issuer} · {c.date}
                  </span>
                </span>
                <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <dt className="order-2 mt-1 text-xs text-muted-foreground">{label}</dt>
      <dd className="order-1 font-serif text-2xl tabular-nums lg:text-3xl">{value}</dd>
    </div>
  )
}
