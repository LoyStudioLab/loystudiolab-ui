// @lsl/services · managed by loystudiolab-ui · change upstream, not here.
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Reveal } from "@/components/lsl/motion/reveal"
import { cn } from "@/lib/utils"

/*
  What we do: services as an exposed, ruled grid. Each cell is numbered.
  items: [{ key, title, tagline?, body, goodFor?, example?: { label, href } }]
  Place under a SectionHead inside a Section.
*/
export function ServicesGrid({ items, goodForLabel = "Good for", itemLevel = 3, className }) {
  const H = `h${itemLevel}`
  return (
    <Reveal className={cn("grid-ruled mt-12 grid md:mt-16 md:grid-cols-2", className)}>
      {items.map((s, i) => (
        <article key={s.key ?? s.title} className="flex flex-col bg-raised p-6 transition-colors hover:bg-paper-alt md:p-8 lg:p-10">
          <span className="label-caps text-fg-2">{String(i + 1).padStart(2, "0")}</span>
          <H className="heading-2 mt-4">{s.title}</H>
          {s.tagline && <p className="mt-2 font-display text-lg font-medium text-fg">{s.tagline}</p>}
          <p className="mt-4 max-w-prose text-fg-2">{s.body}</p>
          <div className="mt-auto flex flex-col gap-3 pt-6">
            {s.goodFor && (
              <p className="border-t-2 border-divider pt-4 text-sm text-fg-2">
                <span className="label-caps mr-2 text-fg">{goodForLabel}</span>
                {s.goodFor}
              </p>
            )}
            {s.example && (
              <Link to={s.example.href} className="link-u inline-flex w-fit items-center gap-1 text-sm">
                Example: {s.example.label}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
        </article>
      ))}
    </Reveal>
  )
}

// A short statement on an ink band, with a label column. E.g. how we use AI.
export function NoteBand({ label, children, className }) {
  return (
    <Reveal className={cn("surface-ink mt-8 flex flex-col gap-3 border-2 border-ink p-6 md:flex-row md:items-start md:gap-10 md:p-8", className)}>
      <p className="label-caps shrink-0 text-fg md:w-40 md:pt-1">{label}</p>
      <p className="max-w-[52rem] text-lg leading-relaxed text-fg/90">{children}</p>
    </Reveal>
  )
}
