const items = [
  "Go",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "RabbitMQ",
  "Docker",
  "Next.js",
  "Python",
  "PyTorch",
  "LangChain",
  "MongoDB",
  "Microservices",
]

/** Infinite scrolling strip of the stack. Pauses on hover; static when motion is reduced. */
export function Marquee() {
  const all = items
  return (
    <div className="marquee-wrap relative overflow-hidden border-y border-border bg-card/50 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <p className="sr-only">Stack: {all.join(", ")}</p>
      <div className="marquee" aria-hidden>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex shrink-0 items-center">
            {all.map((item) => (
              <li key={`${copy}-${item}`} className="flex items-center">
                <span className="px-6 font-serif text-2xl font-light italic md:text-3xl">{item}</span>
                <span className="text-gradient text-xl">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
