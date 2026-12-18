import { existsSync } from "node:fs"
import path from "node:path"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { getLeetCodeStats } from "@/lib/coding-stats"
import { Reveal } from "@/components/site/reveal"

// Drop your résumé at public/cv.pdf and a "Download CV" link appears automatically.
const CV_PATH = "/cv.pdf"
const hasCv = existsSync(path.join(process.cwd(), "public", CV_PATH))

export async function Hero() {
  const leetcode = await getLeetCodeStats()

  const facts = [
    { value: `${leetcode.solved.toLocaleString("en-US")}+`, label: "LeetCode problems solved" },
    { value: "Best A2SVian", label: "of the Year 2025, A2SV" },
    { value: "8th place", label: "ICPC Ethiopia 2024" },
    { value: "19th / 900", label: "Zindi African Credit Scoring" },
  ]

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_65%)]"
      />
      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-16 md:pt-28 md:pb-24">
        <Reveal>
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Software Engineer &amp; Data Scientist
            </span>
            <span aria-hidden>·</span>
            <span>Adama, Ethiopia</span>
          </p>

          <h1 className="mt-8 max-w-5xl font-serif text-[2.75rem] leading-[1.02] font-light tracking-tight text-balance sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            I build production backends and <em className="whitespace-nowrap text-primary">data-driven</em> products.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl text-pretty">
            Backend engineer behind the{" "}
            <a href="https://nalack.com/" target="_blank" rel="noopener noreferrer" className="link-underline text-foreground">
              nalack.com
            </a>{" "}
            commerce platform and{" "}
            <a href="https://www.staygent.tech/" target="_blank" rel="noopener noreferrer" className="link-underline text-foreground">
              staygent.tech
            </a>
            , backend team lead for the ShopAlly AI shopping assistant, and a competitive programmer who likes hard problems.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              See selected work
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href="#contact" className="link-underline text-sm font-medium">
              Get in touch
            </a>
            {hasCv && (
              <a href={CV_PATH} download="Segni-Girma-CV.pdf" className="link-underline inline-flex items-center gap-1 text-sm font-medium">
                Download CV <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </Reveal>

        <dl className="mt-20 grid grid-cols-2 border-t border-border md:mt-28 md:grid-cols-4">
          {facts.map((fact, i) => (
            <div
              key={fact.label}
              className={`flex flex-col border-border py-6 pr-4 ${i % 2 === 1 ? "pl-4 border-l md:pl-6" : ""} ${i === 2 ? "md:border-l md:pl-6" : ""} ${
                i >= 2 ? "border-t md:border-t-0" : ""
              }`}
            >
              <dt className="order-2 mt-1 text-sm text-muted-foreground">{fact.label}</dt>
              <dd className="order-1 font-serif text-2xl sm:text-3xl md:text-4xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
