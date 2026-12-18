"use client"

import { useEffect, useState } from "react"

type Line = { prompt?: boolean; text: string; tone?: "ok" | "muted" }

/** A small terminal that types out a few lines once. Static when motion is reduced. */
export function TerminalCard({ lines, className = "" }: { lines: Line[]; className?: string }) {
  const full = lines.map((l) => l.text)
  const [typed, setTyped] = useState<string[]>(full)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setTyped(full.map(() => ""))
    let line = 0
    let char = 0
    const id = setInterval(() => {
      if (line >= full.length) return clearInterval(id)
      char++
      // Capture the values now: the state updater runs later, after line/char have moved on.
      const current = line
      const text = full[line].slice(0, char)
      setTyped((t) => t.map((s, i) => (i === current ? text : s)))
      if (char >= full[line].length) {
        line++
        char = 0
      }
    }, 28)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- type once on mount
  }, [])

  const activeLine = typed.findIndex((t, i) => t.length < full[i].length)

  return (
    <div className={`overflow-hidden rounded-xl border border-white/10 bg-[#141312] font-mono text-[12px] leading-relaxed text-[#ece8e1] shadow-2xl ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f56]" />
        <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
        <span className="h-2 w-2 rounded-full bg-[#27c93f]" />
        <span className="ml-2 text-[10px] text-white/60">zsh — api</span>
      </div>
      <div className="space-y-1 px-4 py-3">
        <p className="sr-only">{full.join(". ")}</p>
        {lines.map((l, i) => (
          <p
            key={i}
            aria-hidden
            className={`min-h-[1.4em] whitespace-pre ${l.tone === "ok" ? "text-emerald-400" : l.tone === "muted" ? "text-white/60" : ""} ${
              i === activeLine ? "caret" : ""
            }`}
          >
            {l.prompt && <span className="text-[#fb923c]">$ </span>}
            {typed[i]}
          </p>
        ))}
      </div>
    </div>
  )
}
