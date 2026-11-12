// @lsl/contact · managed by loystudiolab-ui · change upstream, not here.
import { Reveal } from "@/components/lsl/motion/reveal"
import { cn } from "@/lib/utils"

/*
  Contact band: numbered label, heading, lead, a short "what happens next" list and an
  email fallback on the left; the form (children, usually ContactForm) in a ruled box on
  the right. Use surface="alt" on the surrounding Section, or pass it here.
*/
export function ContactSection({ id = "contact", index, label = "Contact", title, lead, nextTitle = "What happens next", next = [], email, children, className }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("surface-alt py-16 md:py-24", className)}>
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3">
            {index != null && (
              <span className="inline-flex h-8 min-w-8 items-center justify-center border-2 border-line px-1.5 font-body text-xs tracking-normal text-fg">{index}</span>
            )}
            {label}
          </p>
          <Reveal>
            <h2 id={`${id}-title`} tabIndex={-1} data-section-heading className="heading-1 mt-6 max-w-[14ch] focus:outline-none">
              {title}
            </h2>
            {lead && <p className="lead mt-5 max-w-prose">{lead}</p>}
          </Reveal>
          {(next.length > 0 || email) && (
            <Reveal className="mt-10">
              {next.length > 0 && (
                <>
                  <h3 className="eyebrow mb-4">{nextTitle}</h3>
                  <ol className="border-2 border-line bg-raised">
                    {next.map((step, i) => (
                      <li key={step} className="flex gap-4 border-b-2 border-line p-5 last:border-b-0">
                        <span className="font-display text-2xl font-semibold leading-none">{i + 1}</span>
                        <p className="text-fg-2">{step}</p>
                      </li>
                    ))}
                  </ol>
                </>
              )}
              {email && (
                <p className="mt-6 text-fg-2">
                  Prefer email? Write to{" "}
                  <a className="link-u" href={`mailto:${email}`}>
                    {email}
                  </a>
                </p>
              )}
            </Reveal>
          )}
        </div>
        <div className="relative lg:col-span-7">
          <div className="border-2 border-line bg-raised p-5 sm:p-8 lg:p-10">{children}</div>
        </div>
      </div>
    </section>
  )
}
