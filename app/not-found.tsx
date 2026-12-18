import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <main className="relative flex min-h-dvh items-center overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="aurora aurora-a top-10 right-[10%] h-96 w-96 bg-[var(--grad-1)]" />
        <div className="aurora aurora-c bottom-0 left-[10%] h-96 w-96 bg-[var(--grad-3)]" />
        <div className="dot-grid absolute inset-0 opacity-60" />
      </div>
      <div className="relative mx-auto w-full max-w-3xl px-6">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 font-serif text-7xl leading-none font-light md:text-9xl">
          <span className="text-gradient italic">Lost</span> in the
          <br />
          stack trace.
        </h1>
        <p className="mt-8 max-w-md text-lg text-muted-foreground">This page doesn&apos;t exist, or it moved. The rest of the site is still running fine.</p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" /> Back to the homepage
        </Link>
      </div>
    </main>
  )
}
