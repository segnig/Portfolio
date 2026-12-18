import type React from "react"
import type { Metadata } from "next"
import { Fraunces, Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"
import { siteUrl } from "@/lib/site"
import "./globals.css"

// Fraunces for headings; Geist for text; Geist Mono for small labels.
// Two static weights instead of the full variable font: roughly half the download.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fraunces",
})
const geist = Geist({ subsets: ["latin"], display: "swap", variable: "--font-geist" })
// Labels only: not preloaded, so the headline and body fonts get the bandwidth first.
const geistMono = Geist_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-geist-mono" })

const title = "Segni Girma - Software Engineer & Data Scientist"
const description =
  "Segni Girma is a software engineer and data scientist in Adama, Ethiopia, building production backends (nalack.com, staygent.tech) and ML systems. Selected work, experience, awards and writing."

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Segni Girma",
  jobTitle: "Software Engineer & Data Scientist",
  url: siteUrl,
  address: { "@type": "PostalAddress", addressLocality: "Adama", addressCountry: "ET" },
  sameAs: [
    "https://github.com/segnig",
    "https://linkedin.com/in/validresults",
    "https://leetcode.com/u/valid_result/",
    "https://codeforces.com/profile/valid_result",
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title,
    description,
    siteName: "Segni Girma",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  description,
  verification: {
    google: "oBav_ZZ3Onu8MdGp2ICJFxUwpIYCDUztPJDvAPBUKmg",
  },
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${fraunces.variable} ${geistMono.variable}`}>
      <head>
        {/* Apply the saved or system theme before first paint to avoid a flash of the wrong theme */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <ThemeProvider>
          {children}
          {process.env.VERCEL && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}