import { ArrowUpRight, BarChart3, Code2, Globe2, Trophy } from "lucide-react"
import { achievements, certificates } from "@/data/achievements"
import { CODEFORCES_HANDLE, LEETCODE_HANDLE, getCodeforcesStats, getLeetCodeStats } from "@/lib/coding-stats"
import { Section, SubSection } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"

const fmt = (n: number) => n.toLocaleString("en-US")

// "Eighth Place …" / "Ranked 19th out of 900" → "8th" / "19th"
const WORDS: Record<string, string> = { first: "1st", second: "2nd", third: "3rd", fourth: "4th", fifth: "5th", sixth: "6th", seventh: "7th", eighth: "8th", ninth: "9th", tenth: "10th" }
function rankOf(title: string, description: string) {
  const word = title.match(/^(\w+) Place/i)?.[1]?.toLowerCase()
  if (word && WORDS[word]) return WORDS[word]
  return (title.match(/\b(\d+(?:st|nd|rd|th))\b/) ?? description.match(/\b(\d+(?:st|nd|rd|th))\b/))?.[1]
}

function iconFor(category: string) {
  if (/alumni|leadership/i.test(category)) return <Globe2 className="h-5 w-5" />
  if (/programming/i.test(category)) return <Code2 className="h-5 w-5" />
  return <BarChart3 className="h-5 w-5" />
}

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
      {/* Awards: the headline award large, the rest as cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {achievements.map((a, i) => {
          const rank = rankOf(a.title, a.description)
          if (i === 0) {
            return (
              <Reveal key={a.id} className="md:col-span-2">
                <article className="spotlight relative flex h-full flex-col overflow-hidden rounded-3xl bg-[#141312] p-7 text-[#ece8e1] md:p-10">
                  <div aria-hidden className="pointer-events-none absolute inset-0">
                    <div className="aurora -top-20 -right-10 h-72 w-72 bg-[var(--grad-2)] !opacity-40" />
                    <div className="aurora -bottom-24 left-1/3 h-72 w-72 bg-[var(--grad-1)] !opacity-30" />
                  </div>
                  <div className="relative flex items-center gap-3">
                    <span className="bg-gradient-brand flex h-11 w-11 items-center justify-center rounded-2xl text-white shadow-lg">
                      <Trophy className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-white/70 uppercase">
                      {a.category} · {a.date}
                    </span>
                  </div>
                  <h3 className="relative mt-8 max-w-lg font-serif text-3xl leading-tight font-light md:text-[2.75rem]">{a.title}</h3>
                  <p className="relative mt-4 max-w-xl leading-relaxed text-white/75">
                    {a.issuer} — {a.description}
                  </p>
                  {a.profileUrl && (
                    <div className="relative mt-auto pt-8">
                      <a
                        href={a.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur transition-colors hover:bg-white/20"
                      >
                        See the announcement <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            )
          }
          return (
            <Reveal key={a.id} delay={(i % 3) * 80}>
              <article className="spotlight group flex h-full flex-col rounded-3xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7">
                <div className="flex items-start justify-between gap-3">
                  {rank ? (
                    <span className="text-gradient font-serif text-5xl leading-none font-light">{rank}</span>
                  ) : (
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-muted text-primary">{iconFor(a.category)}</span>
                  )}
                  <span className="eyebrow pt-1 text-right">{a.date}</span>
                </div>
                <h3 className="mt-6 font-serif text-xl leading-snug">{a.title.replace(/^\S+ Place – /, "")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {a.issuer} — {a.description}
                </p>
                <div className="mt-auto flex items-center justify-between pt-6">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs">{a.category}</span>
                  {a.profileUrl && (
                    <a
                      href={a.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${a.title}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-border transition-colors hover:border-foreground/40"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          )
        })}
      </div>

      {/* Competitive programming */}
      <SubSection title="Competitive programming · updated daily">
        <div className="grid gap-4 md:grid-cols-2">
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
      </SubSection>

      {/* Certifications */}
      <SubSection title="Certifications">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c) => (
            <li key={c.id}>
              <a
                href={c.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight group flex h-full items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5 transition-transform duration-300 hover:-translate-y-1"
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
      </SubSection>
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
