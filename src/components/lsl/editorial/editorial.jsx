// @lsl/editorial · managed by loystudiolab-ui · change upstream, not here.
import { useActiveSection, useGoToSection } from "@/hooks/use-section-nav"
import { cn } from "@/lib/utils"

/*
  Prose: long-form text (case write-ups, articles, rendered markdown). Styles the HTML
  inside it: headings, paragraphs, lists, links, quotes, code, rules, tables, figures.
  Keeps a reading measure of about 65 characters.
*/
export function Prose({ as: Tag = "div", className, ...props }) {
  return (
    <Tag
      className={cn(
        "max-w-prose text-[1.0625rem] leading-[1.7] text-fg",
        "[&>*+*]:mt-5 [&_h2]:heading-2 [&_h2]:mt-12 [&_h3]:heading-3 [&_h3]:mt-10 [&_h4]:font-display [&_h4]:text-lg [&_h4]:font-semibold",
        "[&_a]:font-semibold [&_a]:underline [&_a]:decoration-butter [&_a]:decoration-2 [&_a]:underline-offset-4 hover:[&_a]:decoration-[5px]",
        "[&_ul]:list-[square] [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li+li]:mt-2 [&_li]:pl-1",
        "[&_blockquote]:border-l-[6px] [&_blockquote]:border-line [&_blockquote]:pl-5 [&_blockquote]:text-fg-2",
        "[&_code]:bg-tint [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.9em] [&_pre]:overflow-x-auto [&_pre]:border-2 [&_pre]:border-line [&_pre]:bg-ink [&_pre]:p-4 [&_pre]:text-paper [&_pre_code]:bg-transparent [&_pre_code]:p-0",
        "[&_hr]:h-[2px] [&_hr]:border-0 [&_hr]:bg-line [&_strong]:font-semibold [&_figcaption]:mt-2 [&_figcaption]:text-sm [&_figcaption]:text-fg-2 [&_img]:border-2 [&_img]:border-line",
        "[&_table]:w-full [&_table]:border-2 [&_table]:border-line [&_td]:border-t-2 [&_td]:border-divider [&_td]:px-3 [&_td]:py-2 [&_th]:bg-paper-alt [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:label-caps",
        className
      )}
      {...props}
    />
  )
}

// A quote pulled out of the text: real words from a real person only (W5).
export function PullQuote({ children, cite, role, className }) {
  return (
    <figure className={cn("border-l-[6px] border-line py-2 pl-6", className)}>
      <blockquote className="font-display text-2xl font-medium leading-snug text-fg md:text-3xl">{children}</blockquote>
      {cite && (
        <figcaption className="mt-4 text-sm text-fg-2">
          <span className="font-semibold text-fg">{cite}</span>
          {role && <>, {role}</>}
        </figcaption>
      )}
    </figure>
  )
}

// A keyboard key.
export function Kbd({ className, ...props }) {
  return <kbd className={cn("inline-block min-w-[1.5em] border-2 border-line bg-raised px-1.5 py-0.5 text-center font-mono text-[0.8em] leading-none", className)} {...props} />
}

/*
  Article header: eyebrow (section or date), h1, standfirst, byline.
*/
export function ArticleHeader({ eyebrow, title, standfirst, byline, className }) {
  return (
    <header className={cn("flex max-w-[48rem] flex-col gap-5", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="heading-1">{title}</h1>
      {standfirst && <p className="lead">{standfirst}</p>}
      {byline && <p className="label-caps border-t-2 border-divider pt-4 text-fg-2">{byline}</p>}
    </header>
  )
}

/*
  Table of contents for long pages. Highlights the section in view and moves focus to
  its heading on click. items: [{ id, label }]
*/
export function TableOfContents({ items, title = "On this page", className }) {
  const active = useActiveSection(items.map((i) => i.id))
  const go = useGoToSection()
  return (
    <nav aria-label={title} className={cn("text-sm", className)}>
      <p className="eyebrow mb-3">{title}</p>
      <ol className="space-y-1 border-l-2 border-divider">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              onClick={(e) => go(it.id, e)}
              aria-current={active === it.id ? "location" : undefined}
              className={cn(
                "-ml-[2px] block border-l-[3px] py-1 pl-3 font-semibold",
                active === it.id ? "border-butter text-fg" : "border-transparent text-fg-2 hover:border-line hover:text-fg"
              )}
            >
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
