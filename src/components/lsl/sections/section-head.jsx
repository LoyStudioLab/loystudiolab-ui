// @lsl/section-head · managed by loystudiolab-ui · change upstream, not here.
import { Reveal } from "@/components/lsl/motion/reveal"
import { cn } from "@/lib/utils"

/*
  Section header: an index number and label in a left column (like a drawing's title
  block), the statement and lead on the right. The heading takes focus after an in-page
  jump (tabIndex -1, data-section-heading), so pass its `id` to the Section's
  aria-labelledby.
*/
export function SectionHead({ index, label, title, lead, id, level = 2, className }) {
  const H = `h${level}`
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-10", className)}>
      <div className="lg:col-span-3">
        <p className="eyebrow flex items-center gap-3">
          {index != null && (
            <span className="inline-flex h-8 min-w-8 items-center justify-center border-2 border-line px-1.5 font-body text-xs tracking-normal text-fg">
              {index}
            </span>
          )}
          {label}
        </p>
      </div>
      <Reveal className="lg:col-span-9">
        <H id={id} tabIndex={-1} data-section-heading className="heading-1 max-w-[22ch] text-fg focus:outline-none">
          {title}
        </H>
        {lead && <p className="lead mt-5 max-w-prose">{lead}</p>}
      </Reveal>
    </div>
  )
}
