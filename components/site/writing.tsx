import { ArrowUpRight } from "lucide-react"
import { writing } from "@/data/writing"
import { Section } from "@/components/site/section"
import { Reveal } from "@/components/site/reveal"

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })

export function Writing() {
  const posts = [...writing].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <Section
      id="writing"
      index="04"
      label="Writing"
      tone="tint"
      title={
        <>
          Notes on building, <em className="text-gradient">in public.</em>
        </>
      }
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {posts.map((post, i) => (
          <li key={post.id}>
            <Reveal delay={i * 80} className="h-full">
              <a
                href={post.contentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <span aria-hidden className="bg-gradient-brand absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">{post.platform}</span>
                  <span className="eyebrow">{formatDate(post.date)}</span>
                </div>
                <h3 className="mt-5 font-serif text-xl leading-snug text-balance">{post.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <p className="mt-auto flex items-center justify-between pt-6 text-xs text-muted-foreground">
                  {post.readTime}
                  <span className="inline-flex items-center gap-1 font-medium text-foreground">
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </p>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center">
        <a
          href="https://medium.com/@segnigirma11"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground/30"
        >
          All articles on Medium <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </p>
    </Section>
  )
}
