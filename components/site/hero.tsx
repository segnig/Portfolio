import { existsSync } from "node:fs"
import path from "node:path"
import Image from "next/image"
import { ArrowDown, ArrowUpRight, Trophy } from "lucide-react"
import { getLeetCodeStats } from "@/lib/coding-stats"
import { Reveal } from "@/components/site/reveal"
import { WordRotator } from "@/components/site/word-rotator"
import { CountUp } from "@/components/site/count-up"
import { TerminalCard } from "@/components/site/terminal-card"
import { Tilt } from "@/components/site/tilt"

// Drop your résumé at public/cv.pdf and a "Download CV" link appears automatically.
const CV_PATH = "/cv.pdf"
const hasCv = existsSync(path.join(process.cwd(), "public", CV_PATH))

export async function Hero() {
  const leetcode = await getLeetCodeStats()

  return (
    <section id="top" className="relative -mt-16 overflow-hidden pt-16">
      {/* Background: drifting color glow over a faint dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="aurora aurora-a -top-24 right-[8%] h-[26rem] w-[26rem] bg-[var(--grad-1)]" />
        <div className="aurora aurora-b top-40 right-[28%] h-[22rem] w-[22rem] bg-[var(--grad-2)]" />
        <div className="aurora aurora-c top-10 -right-24 h-[24rem] w-[24rem] bg-[var(--grad-3)]" />
        <div className="dot-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-7">
            <a
              href="#work"
              className="ring-gradient group inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Software Engineer &amp; Data Scientist · Adama, Ethiopia
              <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <h1 className="mt-8 font-serif text-[2.9rem] leading-[1.02] font-light tracking-tight sm:text-6xl md:text-7xl lg:text-[5rem]">
              I build
              <br />
              <WordRotator
                words={["scalable backends", "data pipelines", "ML systems", "AI assistants"]}
                wordClassName="text-gradient italic"
              />
              <br />
              that ship.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Backend engineer behind the{" "}
              <a href="https://nalack.com/" target="_blank" rel="noopener noreferrer" className="link-underline font-medium text-foreground">
                nalack.com
              </a>{" "}
              commerce platform and{" "}
              <a href="https://www.staygent.tech/" target="_blank" rel="noopener noreferrer" className="link-underline font-medium text-foreground">
                staygent.tech
              </a>
              , backend team lead for the ShopAlly AI shopping assistant, and a competitive programmer who likes hard problems.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background shadow-lg shadow-black/10 transition-transform hover:-translate-y-0.5"
              >
                <span className="bg-gradient-brand absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="relative">See selected work</span>
                <ArrowDown className="relative h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3.5 text-sm font-medium backdrop-blur transition-colors hover:border-foreground/30"
              >
                Get in touch
              </a>
              {hasCv && (
                <a href={CV_PATH} download="Segni-Girma-CV.pdf" className="link-underline ml-2 inline-flex items-center gap-1 text-sm font-medium">
                  Download CV <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </Reveal>

          {/* Visual: live project screenshot, terminal and award chip */}
          <Reveal className="relative lg:col-span-5" delay={150}>
            <div className="relative mx-auto max-w-md pb-24 lg:max-w-none">
              <Tilt className="rounded-2xl">
                <a
                  href="https://nalack.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open nalack.com"
                  className="block overflow-hidden rounded-2xl border border-border bg-card shadow-[0_30px_60px_-20px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="ml-3 flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> nalack.com · live
                    </span>
                  </div>
                  <Image
                    src="/projects/nalack.webp"
                    alt="The nalack.com storefront"
                    width={1600}
                    height={1000}
                    sizes="(min-width: 1024px) 460px, 90vw"
                    priority
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </a>
              </Tilt>

              <TerminalCard
                className="float-slow absolute -bottom-2 -left-4 w-[78%] sm:-left-10"
                lines={[
                  { prompt: true, text: "whoami" },
                  { text: "segni — backend & data engineer", tone: "muted" },
                  { prompt: true, text: "ls ./shipped" },
                  { text: "nalack.com  staygent.tech  shopally", tone: "muted" },
                  { prompt: true, text: "leetcode --solved" },
                  { text: `${leetcode.solved} ✓`, tone: "ok" },
                ]}
              />

              <div className="float-slower ring-gradient absolute -top-5 -right-2 flex items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl sm:-right-6">
                <span className="bg-gradient-brand flex h-8 w-8 items-center justify-center rounded-full text-white">
                  <Trophy className="h-4 w-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-semibold">Best A2SVian</span>
                  <span className="block text-xs text-muted-foreground">of the Year 2025</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Key numbers */}
        <dl className="mt-16 grid grid-cols-2 gap-3 md:mt-20 md:grid-cols-4">
          <Fact label="LeetCode problems solved">
            <CountUp value={leetcode.solved} suffix="+" />
          </Fact>
          <Fact label="ICPC Ethiopia 2024">8th place</Fact>
          <Fact label="Zindi credit scoring, of 900">19th</Fact>
          <Fact label="Production platforms shipped">
            <CountUp value={2} />
          </Fact>
        </dl>
      </div>
    </section>
  )
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-border bg-card/70 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-6">
      <dt className="order-2 mt-1 text-sm text-muted-foreground">{label}</dt>
      <dd className="order-1 font-serif text-3xl md:text-4xl">
        <span className="group-hover:text-gradient">{children}</span>
      </dd>
    </div>
  )
}
