// @lsl/timeline · managed by loystudiolab-ui · change upstream, not here.
import { cn } from "@/lib/utils"

/*
  Vertical timeline: a ruled line with square markers (circles mean Loy, S2).
  items: [{ date, title, body?, current? }]  The current item gets a solid marker.
*/
export function Timeline({ items, headingLevel = 3, className }) {
  const H = `h${headingLevel}`
  return (
    <ol className={cn("relative border-l-2 border-line pl-8", className)}>
      {items.map((it) => (
        <li key={`${it.date}-${it.title}`} className="relative pb-10 last:pb-0">
          <span
            aria-hidden="true"
            className={cn("absolute -left-[calc(2rem+7px)] top-1.5 size-3 border-2 border-line", it.current ? "bg-fg" : "bg-surface")}
          />
          <p className="label-caps text-fg-2">
            {it.date}
            {it.current && <span className="ml-2 text-fg">Now</span>}
          </p>
          <H className="heading-3 mt-1">{it.title}</H>
          {it.body && <p className="mt-2 max-w-prose text-fg-2">{it.body}</p>}
        </li>
      ))}
    </ol>
  )
}
