// @lsl/founders · managed by loystudiolab-ui · change upstream, not here.
import { ArrowUpRight } from "lucide-react"

import { FounderMonogram } from "@/components/lsl/brand/glyph"
import { Reveal } from "@/components/lsl/motion/reveal"
import { cn } from "@/lib/utils"

/*
  A founder: Loy monogram, "Loy · focus" label (petrol, rule C3), name, bio and a
  personal link. When the link does not exist yet, a dashed placeholder says so.
  link: { label, href } | null
*/
export function FounderCard({ name, initials, focus, bio, link, pendingLabel = "Personal link coming soon", headingLevel = 3, delay = 0, className }) {
  const H = `h${headingLevel}`
  const letters = initials ?? name.split(" ").map((p) => p[0]).join("")
  return (
    <Reveal as="article" delay={delay} className={cn("flex flex-col border-2 border-line bg-raised", className)}>
      <div className="flex items-center gap-5 border-b-2 border-line p-6 lg:p-8">
        <FounderMonogram initials={letters} name={`${name}, monogram`} className="size-20 sm:size-24" />
        <div>
          <p className="label-caps text-loy">Loy · {focus}</p>
          <H className="heading-2 mt-1">{name}</H>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-6 p-6 lg:p-8">
        <p className="text-fg-2">{bio}</p>
        <div className="mt-auto">
          {link ? (
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1">
              {link.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <span className="label-caps inline-flex items-center gap-2 border-2 border-dashed border-fg-2 px-3 py-1.5 text-fg-2">{pendingLabel}</span>
          )}
        </div>
      </div>
    </Reveal>
  )
}

// founders: [FounderCard props]
export function FounderGrid({ founders, className }) {
  return (
    <div className={cn("mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:gap-8", className)}>
      {founders.map((f, i) => (
        <FounderCard key={f.name} delay={i * 0.06} {...f} />
      ))}
    </div>
  )
}
