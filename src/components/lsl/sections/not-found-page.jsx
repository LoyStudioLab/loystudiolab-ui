// @lsl/not-found-page · managed by loystudiolab-ui · change upstream, not here.
import { cn } from "@/lib/utils"

/*
  Full 404 page body. The Loy circle and Studio square drawn dashed: the marks are
  missing, so is the page. (They keep their meaning, so this is not a decoration, S1.)
*/
export function MissingMarks({ className }) {
  return (
    <svg viewBox="0 0 120 60" className={cn("h-16 w-auto", className)} aria-hidden="true">
      <circle cx="30" cy="30" r="24" fill="none" stroke="rgb(var(--lsl-fg))" strokeWidth="3" strokeDasharray="6 6" />
      <rect x="70" y="8" width="44" height="44" fill="none" stroke="rgb(var(--lsl-fg))" strokeWidth="3" strokeDasharray="6 6" />
    </svg>
  )
}

export function NotFoundPage({
  title = "This page does not exist.",
  children = "The link may be old, or the address has a typo.",
  action,
  className,
}) {
  return (
    <section className={cn("container-site grid min-h-[60vh] place-items-center py-20", className)}>
      <div className="max-w-xl text-center">
        <MissingMarks className="mx-auto" />
        <p className="eyebrow mt-8">404</p>
        <h1 className="heading-1 mt-3">{title}</h1>
        {children && <p className="lead mt-4">{children}</p>}
        {action && <div className="mt-8">{action}</div>}
      </div>
    </section>
  )
}
