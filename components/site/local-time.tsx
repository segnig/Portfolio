"use client"

import { useEffect, useState } from "react"

const format = () =>
  new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Addis_Ababa" })

/** Current time in Adama (EAT, UTC+3). Rendered after mount to avoid a server/client mismatch. */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null)
  useEffect(() => {
    setTime(format())
    const id = setInterval(() => setTime(format()), 30_000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{time ?? "--:--"}</span>
}
