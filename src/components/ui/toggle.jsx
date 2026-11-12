// @lsl/toggle · managed by loystudiolab-ui · change upstream, not here.
import * as React from "react"
import * as TogglePrimitive from "@radix-ui/react-toggle"
import { cva } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Pressed state inverts to the surface's fg. Uppercase label, like Button.
const toggleVariants = cva(
  "inline-flex items-center justify-center gap-2 font-body text-xs font-semibold uppercase tracking-[0.08em] text-fg transition-colors duration-fast hover:bg-tint disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-fg data-[state=on]:text-surface [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-2 border-line bg-transparent",
      },
      size: {
        default: "min-h-11 px-4",
        lg: "min-h-12 px-5",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

const Toggle = React.forwardRef(({ className, variant, size, ...props }, ref) => (
  <TogglePrimitive.Root ref={ref} className={cn(toggleVariants({ variant, size, className }))} {...props} />
))
Toggle.displayName = TogglePrimitive.Root.displayName

export { Toggle, toggleVariants }
