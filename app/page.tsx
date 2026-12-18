import { SiteHeader } from "@/components/site/site-header"
import { Hero } from "@/components/site/hero"
import { Marquee } from "@/components/site/marquee"
import { Work } from "@/components/site/work"
import { Experience } from "@/components/site/experience"
import { Recognition } from "@/components/site/recognition"
import { Writing } from "@/components/site/writing"
import { About } from "@/components/site/about"
import { Contact } from "@/components/site/contact"
import { SiteFooter } from "@/components/site/site-footer"
import { CommandMenu } from "@/components/site/command-menu"
import { Spotlight } from "@/components/site/spotlight"

export default function Home() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Experience />
        <Recognition />
        <Writing />
        <About />
        <Contact />
      </main>
      <SiteFooter />
      <CommandMenu />
      <Spotlight />
    </>
  )
}
