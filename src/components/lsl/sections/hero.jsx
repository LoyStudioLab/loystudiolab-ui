// @lsl/hero · managed by loystudiolab-ui · change upstream, not here.
import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { AssemblingMark } from "@/components/lsl/brand/mark"
import { Glyph, LAYERS } from "@/components/lsl/brand/glyph"
import { Rise } from "@/components/lsl/motion/reveal"
import { cn } from "@/lib/utils"

/*
  Hero band: eyebrow, the page's only h1, a lead, actions (one may be the page's accent
  CTA, rule C1), an optional aside (usually HeroLegend) and an optional proof line.
  proof: { label, text, href, linkLabel }
*/
export function Hero({ id = "hero", eyebrow, title, lead, actions, aside, proof, className }) {
  return (
    <section aria-labelledby={`${id}-title`} className={cn("surface-paper border-b-2 border-ink", className)}>
      <div className="container-site grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className={cn("flex min-w-0 flex-col justify-center", aside ? "lg:col-span-7 xl:col-span-8" : "lg:col-span-12")}>
          {eyebrow && (
            <Rise as="p">
              <span className="eyebrow">{eyebrow}</span>
            </Rise>
          )}
          <Rise delay={0.08}>
            <h1 id={`${id}-title`} className="display-1 mt-5 max-w-[18ch]">
              {title}
            </h1>
          </Rise>
          {lead && (
            <Rise delay={0.16}>
              <p className="lead mt-6 max-w-[36rem]">{lead}</p>
            </Rise>
          )}
          {actions && (
            <Rise delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
            </Rise>
          )}
        </div>
        {aside && <div className="lg:col-span-5 lg:self-center xl:col-span-4">{aside}</div>}
      </div>

      {proof && (
        <div className="border-t-2 border-ink">
          <div className="container-site flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:gap-6">
            <span className="label-caps inline-flex items-center gap-2">
              <Glyph layer="studio" size={11} />
              {proof.label}
            </span>
            <p className="flex-1 text-fg-2">{proof.text}</p>
            {proof.href && (
              <Link to={proof.href} className="link-u inline-flex items-center gap-1 text-sm">
                {proof.linkLabel ?? "Read the case"} <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

/*
  The name, read as a diagram: the assembling mark above a legend of the three layers.
  Hovering or focusing a row dims the other two shapes. Each row links somewhere.
  items: [{ layer: "loy" | "studio" | "lab", href, onSelect?(event) }]
*/
export function HeroLegend({ caption = "The name, read as a diagram", items, layers = LAYERS, className }) {
  const [focus, setFocus] = useState(null)
  return (
    <figure className={cn("border-2 border-line bg-raised", className)}>
      <div className="grid place-items-center border-b-2 border-line bg-paper-alt px-8 py-8 sm:py-10">
        <AssemblingMark focus={focus} className="w-full max-w-[220px] sm:max-w-[260px]" />
      </div>
      <figcaption>
        <p className="label-caps border-b-2 border-line px-5 py-3 text-fg-2">{caption}</p>
        <ul onMouseLeave={() => setFocus(null)}>
          {items.map((it) => {
            const l = layers[it.layer]
            return (
              <li key={it.layer} className="border-b-2 border-line last:border-b-0">
                <Link
                  to={it.href}
                  onClick={(e) => it.onSelect?.(e)}
                  onMouseEnter={() => setFocus(it.layer)}
                  onFocus={() => setFocus(it.layer)}
                  onBlur={() => setFocus(null)}
                  className="group flex items-start gap-4 px-5 py-4 transition-colors hover:bg-paper-alt"
                >
                  <Glyph layer={it.layer} size={18} tone="mark" className="mt-1" />
                  <span className="flex-1">
                    <span className="block font-display text-lg font-semibold leading-tight">
                      {l.name}
                      <span className="font-body text-sm font-normal text-fg-2">  ·  {l.short}</span>
                    </span>
                    <span className="mt-1 block text-sm text-fg-2">{l.line}</span>
                  </span>
                  <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            )
          })}
        </ul>
      </figcaption>
    </figure>
  )
}
