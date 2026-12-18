import { ArrowUpRight } from "lucide-react"
import { writing } from "@/data/writing"
import { Section } from "@/components/site/section"

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })

export function Writing() {
  const posts = [...writing].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <Section
      id="writing"
      index="04"
      label="Writing"
      title={
        <>
          Notes on building, <em className="text-muted-foreground">in public.</em>
        </>
      }
    >
      <ul className="border-t border-border">
        {posts.map((post) => (
          <li key={post.id} className="border-b border-border">
            <a
              href={post.contentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <p className="eyebrow md:col-span-2">{formatDate(post.date)}</p>
              <div className="md:col-span-10">
                <h3 className="font-serif text-xl leading-snug text-balance transition-colors group-hover:text-primary md:text-2xl">
                  {post.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                <p className="mt-3 inline-flex items-center gap-1 text-xs text-muted-foreground">
                  {post.platform} · {post.readTime}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </p>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <a
        href="https://medium.com/@segnigirma11"
        target="_blank"
        rel="noopener noreferrer"
        className="link-underline mt-8 inline-flex items-center gap-1 text-sm font-medium"
      >
        All articles on Medium <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    </Section>
  )
}
