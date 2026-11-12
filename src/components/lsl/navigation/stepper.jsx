// @lsl/stepper · managed by loystudiolab-ui · change upstream, not here.
import { StatusIcon } from "@/components/lsl/feedback/status-icon"
import { cn } from "@/lib/utils"

/*
  Progress through a multi-step flow (onboarding, a long form). Shows where you are and
  what is done; it is not navigation unless you pass onStepClick.
  steps: string[]   current: index of the current step (0-based)
*/
export function Stepper({ steps, current = 0, onStepClick, label = "Progress", className }) {
  return (
    <nav aria-label={label} className={className}>
      <ol className="grid-ruled grid grid-cols-1 sm:grid-flow-col sm:auto-cols-fr">
        {steps.map((s, i) => {
          const state = i < current ? "done" : i === current ? "current" : "todo"
          const content = (
            <>
              <span className="label-caps flex items-center gap-2 text-fg-2">
                {state === "done" ? <StatusIcon status="success" size={14} /> : <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>}
                {state === "done" ? "Done" : state === "current" ? "Now" : "Next"}
              </span>
              <span className="mt-1 block font-semibold">{s}</span>
            </>
          )
          return (
            <li key={s} aria-current={state === "current" ? "step" : undefined} className={cn("bg-raised", state === "current" && "bg-ink text-paper [&_.label-caps]:text-rule")}>
              {onStepClick && state === "done" ? (
                <button type="button" onClick={() => onStepClick(i)} className="block min-h-11 w-full p-4 text-left hover:bg-tint">
                  {content}
                </button>
              ) : (
                <div className="p-4">{content}</div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
