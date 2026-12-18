"use client"

import { useEffect, useState } from "react"

/** Cycles through words with a slide-up transition. Shows the first word only when motion is reduced. */
export function WordRotator({ words, interval = 2600, className = "", wordClassName = "" }: { words: string[]; interval?: number; className?: string; wordClassName?: string }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])

  return (
    <span className={`relative inline-grid overflow-hidden pb-[0.08em] align-bottom ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      {/* Invisible copies reserve the width of the longest word so the line doesn't jump */}
      {words.map((w) => (
        <span key={`size-${w}`} aria-hidden className={`invisible col-start-1 row-start-1 whitespace-nowrap ${wordClassName}`}>
          {w}
        </span>
      ))}
      {words.map((w, i) => (
        <span
          key={w}
          aria-hidden
          className={`col-start-1 row-start-1 whitespace-nowrap transition-all ${wordClassName} duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
            i === index ? "translate-y-0 opacity-100" : i === (index - 1 + words.length) % words.length ? "-translate-y-full opacity-0" : "translate-y-full opacity-0"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  )
}
