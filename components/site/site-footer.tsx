import { ArrowUp } from "lucide-react"
import { EMAIL } from "@/data/socials"
import { LocalTime } from "@/components/site/local-time"

const nav = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Recognition", href: "#recognition" },
  { label: "Writing", href: "#writing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-6">
            <p className="max-w-md font-serif text-2xl leading-snug text-balance">
              Backend systems, data products and the occasional <em className="text-gradient">hard problem.</em>
            </p>
            <a href={`mailto:${EMAIL}`} className="link-underline mt-5 inline-block text-sm font-medium">
              {EMAIL}
            </a>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-8">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-2">
            <p className="eyebrow mb-4">Local time</p>
            <p className="font-serif text-3xl">
              <LocalTime />
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Adama · EAT (UTC+3)</p>
          </div>
        </div>
      </div>

      {/* Oversized wordmark */}
      <p
        aria-hidden
        className="text-gradient pointer-events-none mx-auto max-w-6xl px-6 pb-[0.12em] font-serif text-[14.5vw] leading-[0.9] font-light tracking-tight whitespace-nowrap opacity-90 select-none lg:text-[11.5rem]"
      >
        Segni Girma
      </p>

      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-border px-6 py-6 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Segni Girma · Built with Next.js and Tailwind</p>
        <a href="#top" className="group inline-flex items-center gap-1.5 hover:text-foreground">
          Back to top <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  )
}
