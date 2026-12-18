import type React from "react"
import type { Metadata } from "next"
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"
import { siteUrl } from "@/lib/site"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" })
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
})
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains-mono" })

const title = "Segni Girma - Software Engineer & Data Scientist"
const description =
  "Segni Girma is a software engineer and data scientist in Adama, Ethiopia, building production backends (nalack.com, staygent.tech) and ML systems. Selected work, experience, awards and writing."

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Segni Girma",
  jobTitle: "Software Engineer & Data Scientist",
  url: siteUrl,
  image: `${siteUrl}/segni-girma.webp`,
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
    images: [{ url: "/segni-girma.webp", width: 800, height: 1275, alt: "Segni Girma" }],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/segni-girma.webp"],
  },
  description,
  icons: {
    icon: "/my-logo.png",
    shortcut: "/my-logo.png",
    apple: "/my-logo.png",
  },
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
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}>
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
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}