// @lsl/cta-band · managed by loystudiolab-ui · change upstream, not here.
import { cn } from "@/lib/utils"

/*
  Closing call to action on an ink band: heading, one line, one action. On pages whose
  main goal is this action, the action is the page's accent button (rule C1).
*/
export function CtaBand({ id = "cta", title, children, action, className }) {
  return (
    <section aria-labelledby={`${id}-title`} className={cn("surface-ink border-y-2 border-ink", className)}>
      <div className="container-site flex flex-col gap-6 py-12 md:flex-row md:items-center md:justify-between md:py-16">
        <div>
          <h2 id={`${id}-title`} className="heading-1 max-w-[18ch]">
            {title}
          </h2>
          {children && <p className="mt-3 max-w-prose text-fg/85">{children}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </section>
  )
}
