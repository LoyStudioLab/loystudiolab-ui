// @lsl/accordion · managed by loystudiolab-ui · change upstream, not here.
import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"

/*
  Ruled accordion for questions and details. A plus that turns into a cross, not a chevron
  triangle. Content stays in the DOM order, so it reads well without JavaScript styling.
*/
const Accordion = AccordionPrimitive.Root

const AccordionItem = React.forwardRef(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item ref={ref} className={cn("border-b-2 border-line first:border-t-2", className)} {...props} />
))
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef(({ className, children, level = 3, ...props }, ref) => (
  <AccordionPrimitive.Header asChild>
    {React.createElement(
      `h${level}`,
      { className: "flex" },
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cn(
          "group flex min-h-11 flex-1 items-center justify-between gap-4 py-5 text-left font-display text-lg font-semibold text-fg transition-colors hover:text-fg-2",
          className
        )}
        {...props}
      >
        {children}
        <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform duration-base group-data-[state=open]:rotate-45" />
      </AccordionPrimitive.Trigger>
    )}
  </AccordionPrimitive.Header>
))
AccordionTrigger.displayName = "AccordionTrigger"

const AccordionContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-fg-2 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("max-w-prose pb-6", className)}>{children}</div>
  </AccordionPrimitive.Content>
))
AccordionContent.displayName = "AccordionContent"

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
