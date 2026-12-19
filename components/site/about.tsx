import { Section, SubSection } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"

const now = [
  { label: "Building", value: "Backend systems at Eskalate, plus nalack.com and staygent.tech" },
  { label: "Community", value: "WorldQuant University & Zindi ambassador for Ethiopia" },
  { label: "Mentoring", value: "Data science at CSEC-ASTU" },
  { label: "Practising", value: "Daily problem solving on LeetCode and Codeforces" },
]

const principles = [
  { title: "Ship, then sharpen", body: "Get a working system in front of real users early, then measure and improve it." },
  { title: "Boring infrastructure", body: "Postgres, queues and clear boundaries beat clever abstractions in production." },
  { title: "Data over opinions", body: "Models and dashboards earn their place by changing a decision someone makes." },
]

export function About() {
  return (
    <Section
      id="about"
      index="05"
      label="About"
      title={
        <>
          Engineer by training, <em className="text-gradient">problem-solver by habit.</em>
        </>
      }
    >
      <Reveal>
        <p className="mx-auto max-w-4xl text-center font-serif text-2xl leading-snug font-light text-pretty md:text-[2rem]">
          I&apos;m a software engineer and data scientist in Adama, Ethiopia. Most of my work sits on the backend&nbsp;—
          designing schemas, APIs and async workers, and keeping them running reliably in production.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <Reveal className="spotlight rounded-2xl border border-border bg-card p-6 md:p-8">
          <h3 className="font-serif text-2xl">Beyond the backend</h3>
          <div className="mt-4 space-y-5 leading-relaxed text-muted-foreground">
            <p className="text-pretty">
              On the data side I build pipelines and models, from RAG assistants to fraud detection and Bayesian
              time-series analysis. Competitive programming keeps my fundamentals sharp — it&apos;s where I learned to care
              about the cost of every loop.
            </p>
            <p className="text-pretty">
              Outside of code I spend time on community work: representing WorldQuant University and Zindi in Ethiopia,
              and mentoring students who are just getting into data science.
            </p>
          </div>
        </Reveal>

        <Reveal className="spotlight rounded-2xl border border-border bg-card p-6 md:p-8" delay={100}>
          <h3 className="font-serif text-2xl">Now</h3>
          <dl className="mt-3 divide-y divide-border">
            {now.map((item) => (
              <div key={item.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 text-sm">
                <dt className="text-foreground">{item.label}</dt>
                <dd className="text-muted-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <SubSection title="How I work">
        <ol className="grid gap-4 md:grid-cols-3">
          {principles.map((p, i) => (
            <li key={p.title} className="spotlight group rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7">
              <span className="bg-gradient-brand inline-flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs text-white">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-serif text-2xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ol>
      </SubSection>
    </Section>
  )
}
