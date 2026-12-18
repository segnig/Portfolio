"use client"

import { useEffect, useState } from "react"
import { Loader2, Globe, ArrowUpRight } from "lucide-react"

interface ProjectPreviewProps {
  url: string
  fallbackImage: string
  title: string
  className?: string
  interactive?: boolean
}

export function ProjectPreview({
  url,
  fallbackImage,
  title,
  className = "",
  interactive = false,
}: ProjectPreviewProps) {
  const [status, setStatus] = useState<{
    loading: boolean
    isPublic: boolean
    isEmbeddable: boolean
    screenshotUrl?: string
  }>({
    loading: true,
    isPublic: false,
    isEmbeddable: false,
  })

  const [iframeLoaded, setIframeLoaded] = useState(false)

  useEffect(() => {
    let active = true

    const isLivePreviewable = (urlStr: string) => {
      if (!urlStr) return false
      const urlLower = urlStr.toLowerCase()
      
      // Exclude github links, empty links, placeholders, or localhost
      if (urlLower.includes("github.com")) return false
      if (
        urlLower === "" ||
        urlLower === "#" ||
        urlLower.includes("dummy") ||
        urlLower.includes("placeholder") ||
        urlLower.includes("localhost")
      ) {
        return false
      }
      
      return urlLower.startsWith("http://") || urlLower.startsWith("https://")
    }

    if (!isLivePreviewable(url)) {
      setStatus({
        loading: false,
        isPublic: false,
        isEmbeddable: false,
      })
      return
    }

    async function checkUrl() {
      try {
        const response = await fetch(`/api/check-link?url=${encodeURIComponent(url)}`)
        if (!response.ok) throw new Error("API call failed")
        const data = await response.json()
        if (active) {
          setStatus({
            loading: false,
            isPublic: data.isPublic,
            isEmbeddable: data.isEmbeddable,
            screenshotUrl: data.screenshotUrl,
          })
        }
      } catch (error) {
        console.error("Error checking preview status:", error)
        if (active) {
          setStatus({
            loading: false,
            isPublic: false,
            isEmbeddable: false,
          })
        }
      }
    }

    checkUrl()

    return () => {
      active = false
    }
  }, [url])

  // Get domain name for mock address bar
  const getDisplayUrl = () => {
    try {
      const parsed = new URL(url)
      return parsed.hostname + (parsed.pathname !== "/" ? parsed.pathname.slice(0, 20) + "..." : "")
    } catch {
      return url
    }
  }

  // Loading / Skeleton state
  if (status.loading) {
    return (
      <div className={`relative flex items-center justify-center rounded-xl border border-border bg-muted ${className}`}>
        <div className="flex flex-col items-center gap-2">
          <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          <span className="eyebrow">Loading live preview</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`group/preview relative flex flex-col overflow-hidden rounded-xl border border-border bg-card ${className}`}>
      {/* Mock Browser Header Bar (Adds a highly premium tech feel) */}
      {status.isPublic && (
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-border" />
            <span className="w-2 h-2 rounded-full bg-border" />
            <span className="w-2 h-2 rounded-full bg-border" />
          </div>
          <div className="flex max-w-[240px] items-center gap-1 truncate font-mono text-[11px] text-muted-foreground select-none">
            <Globe className="h-3 w-3 text-muted-foreground/75" />
            <span className="truncate">{getDisplayUrl()}</span>
          </div>
          <div className="w-12 flex justify-end">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-0.5"
            >
              <span className="hidden text-[11px] sm:inline">Visit</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative flex-1 w-full h-full overflow-hidden min-h-0">
        {status.isPublic ? (
          interactive && status.isEmbeddable ? (
            // Interactive Live iframe in detail view / modal
            <div className="w-full h-full relative">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              )}
              <iframe
                src={url}
                title={title}
                className="w-full h-full border-none bg-white"
                onLoad={() => setIframeLoaded(true)}
                sandbox="allow-scripts allow-same-origin allow-forms"
              />
            </div>
          ) : (
            // Render Screenshot of URL
            <div className="relative w-full h-full">
              {/* eslint-disable-next-line @next/next/no-img-element -- external screenshot with runtime fallback */}
              <img
                src={status.screenshotUrl || fallbackImage}
                alt={`Live preview of ${title}`}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-[1.02]"
                onError={(e) => {
                  // Fallback if screenshot fails
                  const target = e.target as HTMLImageElement
                  target.src = fallbackImage
                }}
              />
              {/* Overlay Badge for Live Preview */}
              <div className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-background/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-foreground shadow-sm backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                <span>Live Preview</span>
              </div>
            </div>
          )
        ) : (
          // Fallback static image if not public
          // eslint-disable-next-line @next/next/no-img-element -- shares styling with the screenshot above
          <img
            src={fallbackImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover/preview:scale-[1.02]"
          />
        )}
      </div>
    </div>
  )
}
