// @lsl/process · managed by loystudiolab-ui · change upstream, not here.
import { useState } from "react"

import { Reveal } from "@/components/lsl/motion/reveal"
import { cn } from "@/lib/utils"

/*
  The Double Diamond as four half-diamonds: diverge, converge, diverge, converge.
  It is a method diagram, not a brand shape: it never stands for Loy, Studio or Lab.
  `active` (0-3) fills one half. `labels` (4 strings) prints the phase names inside.
*/
const HALVES = ["0,60 120,0 120,120", "120,0 240,60 120,120", "240,60 360,0 360,120", "360,0 480,60 360,120"]

export function DoubleDiamond({ active = null, labels = null, title, className }) {
  return (
    <svg viewBox="-4 -4 488 128" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      {HALVES.map((pts, i) => (
        <polygon
          key={pts}
          points={pts}
          fill={active === i ? "rgb(var(--lsl-fg))" : "rgb(var(--lsl-raised))"}
          stroke="rgb(var(--lsl-fg))"
          strokeWidth={labels ? 2.5 : 6}
          strokeLinejoin="miter"
          style={{ transition: "fill 200ms ease" }}
        />
      ))}
      {labels &&
        labels.map((label, i) => (
          <text
            key={label}
            x={i * 120 + (i % 2 === 0 ? 76 : 44)}
            y="65"
            textAnchor="middle"
            fontFamily="var(--lsl-font-body)"
            fontWeight="600"
            fontSize="10"
            letterSpacing="1"
            fill={active === i ? "rgb(var(--lsl-raised))" : "rgb(var(--lsl-fg))"}
            style={{ transition: "fill 200ms ease" }}
          >
            {label.toUpperCase()}
          </text>
        ))}
    </svg>
  )
}

/*
  Process: the Double Diamond (wide screens) above four numbered steps. Hovering a step
  fills its half of the diamond.
  steps: [{ phase, title, body }] (four, in Double Diamond order)
  captions: labels under the diagram's two diamonds
*/
export function ProcessSteps({ steps, captions = ["The problem", "The solution"], stepLevel = 3, className }) {
  const [active, setActive] = useState(null)
  const H = `h${stepLevel}`
  return (
    <div className={className}>
      <Reveal className="mt-12 hidden border-2 border-line bg-raised p-6 md:mt-16 md:block lg:p-10">
        <DoubleDiamond active={active} labels={steps.map((s) => s.phase)} className="mx-auto w-full max-w-4xl" />
        <div className="label-caps mx-auto mt-4 grid max-w-4xl grid-cols-2 text-center text-fg-2">
          {captions.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </Reveal>
      <ol className="grid-ruled mt-8 grid bg-raised sm:grid-cols-2 lg:grid-cols-4" onMouseLeave={() => setActive(null)}>
        {steps.map((s, i) => (
          <li
            key={s.phase}
            onMouseEnter={() => setActive(i)}
            className={cn("flex flex-col gap-3 p-6 transition-colors lg:p-8", active === i ? "bg-paper-alt" : "bg-raised")}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="label-caps text-fg-2">
                {String(i + 1).padStart(2, "0")} · {s.phase}
              </span>
              <DoubleDiamond active={i} className="h-4 w-16 shrink-0" />
            </div>
            <H className="heading-3">{s.title}</H>
            <p className="text-fg-2">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

/*
  A short set of named points in a ruled grid: values, principles, the parts of a service.
  layout "side":    heading on the left (4 of 12 columns), points on the right
  layout "stacked": eyebrow heading above, points numbered
  items: [{ name, body }]
*/
export function PointsGrid({ heading, items, layout = "stacked", headingLevel = 3, cols, className }) {
  const H = `h${headingLevel}`
  if (layout === "side") {
    return (
      <Reveal className={cn("mt-16 grid gap-8 lg:grid-cols-12 lg:gap-10", className)}>
        <H className="heading-2 lg:col-span-4">{heading}</H>
        <ul className={cn("grid-ruled grid bg-raised lg:col-span-8", cols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3")}>
          {items.map((t) => (
            <li key={t.name} className="p-6">
              <p className="font-display text-xl font-semibold">{t.name}</p>
              <p className="mt-2 text-fg-2">{t.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    )
  }
  return (
    <Reveal className={cn("mt-16", className)}>
      {heading && <H className="eyebrow mb-6">{heading}</H>}
      <ul className={cn("grid-ruled grid", cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4")}>
        {items.map((v, i) => (
          <li key={v.name} className="bg-raised p-6">
            <span className="label-caps text-fg-2">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-3 font-display text-xl font-semibold leading-snug">{v.name}</p>
            <p className="mt-2 text-fg-2">{v.body}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
