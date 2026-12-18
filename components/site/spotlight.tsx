"use client"

import { useEffect } from "react"

/** One listener for the page: cards with the .spotlight class get a glow that follows the pointer. */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".spotlight")
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty("--sx", `${e.clientX - r.left}px`)
      el.style.setProperty("--sy", `${e.clientY - r.top}px`)
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    return () => document.removeEventListener("pointermove", onMove)
  }, [])
  return null
}
