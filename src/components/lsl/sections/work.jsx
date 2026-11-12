// @lsl/work · managed by loystudiolab-ui · change upstream, not here.
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Glyph, LayerTag, LAYERS } from "@/components/lsl/brand/glyph"
import { MetaList } from "@/components/lsl/data-display/data-display"
import { Reveal } from "@/components/lsl/motion/reveal"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"

/*
  One case as a card: cover, layer tag, title (the whole card is the link), summary,
  two facts and a "read the case" cue. Studio work is solid, Lab work is drawn open:
  pass a cover that follows that rule (see DiagramKit).
  meta: [{ term, detail }] (two items read best)
*/
export function CaseCard({ href, title, summary, layer, kind, year, meta = [], cover, linkLabel = "Read the case", headingLevel = "h3", className }) {
  const H = headingLevel
  return (
    <article className={cn("group relative flex h-full flex-col border-2 border-line bg-raised", className)}>
      {cover && (
        <div className="overflow-hidden border-b-2 border-line">
          <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100">{cover}</div>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <LayerTag layer={layer}>
            {LAYERS[layer]?.name ?? layer}
            {kind ? ` · ${kind}` : ""}
          </LayerTag>
          {year && <span className="label-caps text-fg-2">{year}</span>}
        </div>
        <H className="heading-2 mt-2">
          <Link
            to={href}
            className="underline decoration-transparent decoration-[3px] underline-offset-[6px] transition-colors after:absolute after:inset-0 after:content-[''] group-hover:decoration-butter"
          >
            {title}
          </Link>
        </H>
        {summary && <p className="text-fg-2">{summary}</p>}
        {meta.length > 0 && <MetaList items={meta} className="mt-auto border-t-2 border-divider pt-4" />}
        <span aria-hidden="true" className="label-caps inline-flex items-center gap-2 pt-2">
          {linkLabel}
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  )
}

/*
  Work, grouped by layer (Studio, then Lab) with a Show filter. Controlled: keep `filter`
  in the page so other parts (e.g. HeroLegend) can set it.
  cases: [{ slug, layer, ...CaseCard props }]   renderCard(case) returns a CaseCard
*/
export function WorkGrid({ cases, filter = "all", onFilterChange, renderCard, layers = LAYERS, showLabel = "Show", className }) {
  const groups = ["studio", "lab"]
    .filter((l) => filter === "all" || filter === l)
    .map((l) => ({ layer: l, items: cases.filter((c) => c.layer === l) }))
    .filter((g) => g.items.length)
  const count = groups.reduce((n, g) => n + g.items.length, 0)
  const filters = [
    { value: "all", label: "All", n: cases.length },
    { value: "studio", label: layers.studio.name, n: cases.filter((c) => c.layer === "studio").length },
    { value: "lab", label: layers.lab.name, n: cases.filter((c) => c.layer === "lab").length },
  ]
  return (
    <div className={className}>
      <div className="mt-12 flex flex-col gap-3 border-y-2 border-line py-4 sm:flex-row sm:items-center sm:justify-between md:mt-16">
        <p id="work-filter-label" className="label-caps text-fg-2">
          {showLabel}
        </p>
        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={(v) => v && onFilterChange?.(v)}
          aria-labelledby="work-filter-label"
          className="justify-start gap-0 border-2 border-line"
        >
          {filters.map((f) => (
            <ToggleGroupItem key={f.value} value={f.value} className="gap-2 border-r-2 border-line last:border-r-0">
              {f.value !== "all" && <Glyph layer={f.value} size={11} />}
              {f.label}
              <span className="font-normal opacity-70">{f.n}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <p className="sr-only" aria-live="polite">
          Showing {count} projects
        </p>
      </div>

      <div className="mt-10 space-y-14">
        {groups.map((g) => (
          <div key={g.layer}>
            <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
              <h3 className="flex items-center gap-3 font-display text-2xl font-semibold">
                <Glyph layer={g.layer} size={18} />
                {layers[g.layer].name}
              </h3>
              <p className="text-fg-2">{layers[g.layer].line}</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
              {g.items.map((c, i) => (
                <Reveal key={c.slug ?? c.href} delay={i * 0.06} className="h-full">
                  {renderCard ? renderCard(c) : <CaseCard headingLevel="h4" {...c} />}
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
