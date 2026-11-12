// @lsl/case-study · managed by loystudiolab-ui · change upstream, not here.
import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

import { Glyph } from "@/components/lsl/brand/glyph"
import { Breadcrumbs } from "@/components/lsl/navigation/breadcrumbs"
import { Reveal } from "@/components/lsl/motion/reveal"
import { cn } from "@/lib/utils"

/*
  Case study header: breadcrumbs, layer tag, h1, summary, a facts table and a cover with
  caption. facts: [{ term, detail }]   tag: usually <LayerTag>
*/
export function CaseHeader({ breadcrumbs, tag, title, summary, facts = [], cover, caption, className }) {
  return (
    <header className={cn("border-b-2 border-ink", className)}>
      <div className="container-site pt-8 md:pt-10">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className="grid gap-10 py-10 md:py-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            {tag}
            <h1 className="display-1 mt-6">{title}</h1>
            {summary && <p className="lead mt-6 max-w-[38rem]">{summary}</p>}
          </div>
          {facts.length > 0 && <FactTable items={facts} className="self-end lg:col-span-5" />}
        </div>
      </div>
      {cover && (
        <div className="container-site pb-12 md:pb-16">
          <div className="border-2 border-ink bg-paper-alt">
            <div className="mx-auto max-w-3xl">{cover}</div>
          </div>
          {caption && <p className="mt-3 text-sm text-fg-2">{caption}</p>}
        </div>
      )}
    </header>
  )
}

// Facts as a ruled two-column table: term on paper-alt, value beside it.
export function FactTable({ items, className }) {
  return (
    <dl className={cn("border-2 border-line", className)}>
      {items.map((it) => (
        <div key={it.term} className="grid grid-cols-[8.5rem_1fr] border-b-2 border-line last:border-b-0">
          <dt className="label-caps border-r-2 border-line bg-paper-alt px-4 py-3 text-fg-2">{it.term}</dt>
          <dd className="px-4 py-3 font-medium [overflow-wrap:anywhere]">{it.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

// One block of a case study: label in the left column, content on the right.
export function CaseBlock({ label, children, level = 2, className }) {
  const H = `h${level}`
  return (
    <Reveal className={cn("grid gap-4 border-t-2 border-line py-10 lg:grid-cols-12 lg:gap-10 lg:py-14", className)}>
      <H className="eyebrow lg:col-span-3 lg:pt-1">{label}</H>
      <div className="lg:col-span-9">{children}</div>
    </Reveal>
  )
}

// Numbered steps or points in a ruled grid. items: string[] (or nodes)
export function RuledList({ items, cols = 2, numbered = true, className }) {
  const Tag = numbered ? "ol" : "ul"
  return (
    <Tag className={cn("grid-ruled grid", cols === 1 ? "" : cols === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2", className)}>
      {items.map((d, i) => (
        <li key={typeof d === "string" ? d : i} className="flex gap-4 bg-raised p-5">
          {numbered && <span className="label-caps pt-1 text-fg-2">{String(i + 1).padStart(2, "0")}</span>}
          <p>{d}</p>
        </li>
      ))}
    </Tag>
  )
}

// Plain ruled tags for methods, tools, skills. Not Loy/Studio/Lab (use LayerTag).
export function TagList({ items, className }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {items.map((m) => (
        <li key={m} className="border-2 border-line px-3 py-1.5 text-sm font-medium">
          {m}
        </li>
      ))}
    </ul>
  )
}

/*
  "Next case" footer: label with the next case's layer glyph, a link back to all work, and
  the next case's card (children, usually a CaseCard).
*/
export function NextCase({ layer, allHref = "/#work", allLabel = "All work", label = "Next case", children, className }) {
  return (
    <section aria-labelledby="next-case-title" className={cn("py-14 md:py-20", className)}>
      <div className="container-site">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 id="next-case-title" className="eyebrow flex items-center gap-3">
            {layer && <Glyph layer={layer} size={12} />}
            {label}
          </h2>
          <Link to={allHref} className="link-u inline-flex items-center gap-1 text-sm">
            <ArrowLeft aria-hidden="true" className="size-4" /> {allLabel}
          </Link>
        </div>
        <div className="max-w-2xl">{children}</div>
      </div>
    </section>
  )
}
