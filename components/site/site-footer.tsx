export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-8 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Segni Girma · Adama, Ethiopia</p>
        <a href="#top" className="link-underline hover:text-foreground">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
