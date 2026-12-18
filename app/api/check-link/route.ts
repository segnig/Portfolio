import { NextResponse } from "next/server"
import { projects } from "@/data/projects"

type CheckResult = { isPublic: boolean; isEmbeddable: boolean; screenshotUrl?: string }

const NOT_AVAILABLE: CheckResult = { isPublic: false, isEmbeddable: false }

// Only URLs listed as project demos can be checked. This stops the endpoint
// from being used to make the server fetch arbitrary or internal addresses.
const normalize = (u: string) => {
  try {
    const parsed = new URL(u)
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null
    return parsed.origin + parsed.pathname.replace(/\/+$/, "")
  } catch {
    return null
  }
}
const ALLOWED = new Map(
  projects.map((p) => [normalize(p.demo), p.demo] as const).filter((e): e is [string, string] => e[0] !== null)
)

// Cache results for an hour so each visitor doesn't trigger fresh outbound requests.
const TTL_MS = 60 * 60 * 1000
const cache = new Map<string, { at: number; result: CheckResult }>()

async function check(url: string): Promise<CheckResult> {
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 8000)
  const init = {
    signal: controller.signal,
    headers: { "User-Agent": "Mozilla/5.0 (compatible; PortfolioLinkCheck/1.0)" },
    cache: "no-store" as const,
    redirect: "follow" as const,
  }

  try {
    let response = await fetch(url, { ...init, method: "HEAD" }).catch(() => null)
    if (!response || response.status === 405 || response.status === 501) {
      response = await fetch(url, { ...init, method: "GET" })
      response.body?.cancel().catch(() => {})
    }

    const xfo = (response.headers.get("x-frame-options") || "").toLowerCase()
    const csp = (response.headers.get("content-security-policy") || "").toLowerCase()
    const frameDenied = xfo.includes("deny") || xfo.includes("sameorigin")
    const cspDenied = csp.includes("frame-ancestors") && (csp.includes("'none'") || csp.includes("'self'"))

    return {
      isPublic: response.ok,
      isEmbeddable: response.ok && !frameDenied && !cspDenied,
      screenshotUrl: `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&embed=screenshot.url`,
    }
  } catch {
    return NOT_AVAILABLE
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function GET(request: Request) {
  const raw = new URL(request.url).searchParams.get("url") || ""
  const key = normalize(raw)
  const url = key ? ALLOWED.get(key) : undefined
  if (!key || !url) {
    return NextResponse.json(NOT_AVAILABLE, { status: 400 })
  }

  const hit = cache.get(key)
  if (hit && Date.now() - hit.at < TTL_MS) {
    return NextResponse.json(hit.result, { headers: { "Cache-Control": "public, s-maxage=3600" } })
  }

  const result = await check(url)
  cache.set(key, { at: Date.now(), result })
  return NextResponse.json(result, { headers: { "Cache-Control": "public, s-maxage=3600" } })
}
