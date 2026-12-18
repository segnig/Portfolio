import Image from "next/image"
import { Section } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"

const now = [
  { label: "Building", value: "Backend systems at Eskalate, and nalack.com & staygent.tech" },
  { label: "Community", value: "WorldQuant University & Zindi ambassador for Ethiopia; data science mentor at CSEC-ASTU" },
]

export function About() {
  return (
    <Section
      id="about"
      index="05"
      label="About"
      title={
        <>
          Engineer by training, <em className="text-muted-foreground">problem-solver by habit.</em>
        </>
      }
    >
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <figure>
            <div className="overflow-hidden rounded-2xl border border-border bg-muted">
              <Image
                src="/segni-girma.webp"
                alt="Portrait of Segni Girma"
                width={800}
                height={1275}
                sizes="(min-width: 768px) 400px, 100vw"
                className="aspect-[4/5] w-full object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
              />
            </div>
            <figcaption className="eyebrow mt-3">Adama, Ethiopia</figcaption>
          </figure>
        </Reveal>

        <Reveal className="space-y-6 text-lg leading-relaxed md:col-span-7" delay={100}>
          <p className="text-pretty">
            I&apos;m a software engineer and data scientist. Most of my work sits on the backend: designing schemas, APIs and
            async workers, and getting them running reliably in production.
          </p>
          <p className="text-pretty text-muted-foreground">
            On the data side I build pipelines and models, from RAG assistants to fraud detection and Bayesian
            time-series analysis. Competitive programming keeps my fundamentals sharp: it&apos;s where I learned to care
            about the cost of every loop.
          </p>
          <p className="text-pretty text-muted-foreground">
            Outside of code I spend time on community work: representing WorldQuant University and Zindi in Ethiopia,
            and mentoring students who are just getting into data science.
          </p>

          <dl className="!mt-10 border-t border-border text-base">
            {now.map((item) => (
              <div key={item.label} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-4">
                <dt className="eyebrow pt-1">{item.label}</dt>
                <dd className="text-muted-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
