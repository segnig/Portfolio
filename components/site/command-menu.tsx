"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { ArrowUpRight, Copy, CornerDownLeft, Hash, Moon, Search } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { EMAIL, socials } from "@/data/socials"

type Item = { group: string; label: string; hint?: string; icon: React.ReactNode; run: () => void; keywords?: string }

const SECTIONS = [
  ["top", "Home"],
  ["work", "Selected work"],
  ["experience", "Experience"],
  ["recognition", "Recognition"],
  ["writing", "Writing"],
  ["about", "About"],
  ["contact", "Contact"],
] as const

/** ⌘K / Ctrl+K menu: jump to a section, copy the email, switch theme or open a profile. */
export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const [toast, setToast] = useState("")
  const listRef = useRef<HTMLUListElement>(null)
  const { toggleTheme } = useTheme()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener("open-command-menu", onOpen)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("open-command-menu", onOpen)
    }
  }, [])

  const items = useMemo<Item[]>(() => {
    const close = () => setOpen(false)
    const go = (id: string) => () => {
      close()
      // Wait for the dialog to release scroll lock before scrolling.
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 50)
    }
    const open = (href: string) => () => {
      close()
      window.open(href, "_blank", "noopener,noreferrer")
    }
    return [
      ...SECTIONS.map(([id, label]) => ({ group: "Go to", label, icon: <Hash className="h-4 w-4" />, run: go(id) })),
      {
        group: "Actions",
        label: "Copy email address",
        hint: EMAIL,
        icon: <Copy className="h-4 w-4" />,
        keywords: "mail contact",
        run: () => {
          navigator.clipboard?.writeText(EMAIL).then(() => {
            setToast("Email copied")
            setTimeout(() => setToast(""), 1600)
          })
          close()
        },
      },
      { group: "Actions", label: "Switch light / dark theme", icon: <Moon className="h-4 w-4" />, keywords: "dark light mode", run: () => (toggleTheme(), close()) },
      { group: "Projects", label: "nalack.com", hint: "Live site", icon: <ArrowUpRight className="h-4 w-4" />, run: open("https://nalack.com/") },
      { group: "Projects", label: "staygent.tech", hint: "Live site", icon: <ArrowUpRight className="h-4 w-4" />, run: open("https://www.staygent.tech/") },
      ...socials.map((s) => ({ group: "Profiles", label: s.name, hint: s.handle, icon: <ArrowUpRight className="h-4 w-4" />, run: open(s.href) })),
    ]
  }, [toggleTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group} ${i.keywords ?? ""}`.toLowerCase().includes(q))
  }, [items, query])

  useEffect(() => setActive(0), [query, open])
  useEffect(() => {
    if (!open) setQuery("")
  }, [open])
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" })
  }, [active])

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, filtered.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      filtered[active]?.run()
    }
  }

  let lastGroup = ""

  return (
    <>
      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            onKeyDown={onKeyDown}
            className="fixed top-[14vh] left-1/2 z-50 w-[min(92vw,36rem)] -translate-x-1/2 overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
          >
            <DialogPrimitive.Title className="sr-only">Quick menu</DialogPrimitive.Title>
            <DialogPrimitive.Description className="sr-only">Type to filter, use the arrow keys and press Enter.</DialogPrimitive.Description>
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section, copy email, open a profile…"
                aria-label="Search commands"
                aria-controls="command-list"
                aria-activedescendant={filtered[active] ? `cmd-${active}` : undefined}
                role="combobox"
                aria-expanded
                className="h-14 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">esc</kbd>
            </div>
            <ul id="command-list" role="listbox" ref={listRef} className="max-h-[50vh] overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted-foreground">No results</li>}
              {filtered.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null
                lastGroup = item.group
                return (
                  <li key={`${item.group}-${item.label}`} role="presentation">
                    {header && <p className="eyebrow px-3 pt-3 pb-1.5">{header}</p>}
                    <div
                      id={`cmd-${i}`}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      onMouseMove={() => setActive(i)}
                      onClick={item.run}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                        i === active ? "bg-muted text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      <span className={i === active ? "text-primary" : ""}>{item.icon}</span>
                      <span className="flex-1 text-foreground">{item.label}</span>
                      {item.hint && <span className="truncate font-mono text-xs">{item.hint}</span>}
                      {i === active && <CornerDownLeft className="h-3.5 w-3.5" />}
                    </div>
                  </li>
                )
              })}
            </ul>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-sm text-background shadow-lg transition-all ${
          toast ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        {toast}
      </div>
    </>
  )
}

/** Header button that opens the menu (shows the shortcut on desktop). */
export function CommandMenuButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-command-menu"))}
      aria-label="Open quick menu"
      className="hidden items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground lg:inline-flex"
    >
      <Search className="h-3.5 w-3.5" />
      <span>Search</span>
      <kbd className="font-mono text-[10px]">⌘K</kbd>
    </button>
  )
}
