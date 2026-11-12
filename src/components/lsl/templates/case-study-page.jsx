// @lsl/template-case-study · managed by loystudiolab-ui · change upstream, not here.
import { Link } from "react-router-dom"
import { ArrowRight, ArrowUpRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { LayerTag, LAYERS } from "@/components/lsl/brand/glyph"
import { CaseHeader, CaseBlock, RuledList, TagList, NextCase } from "@/components/lsl/sections/case-study"
import { CtaBand } from "@/components/lsl/sections/cta-band"
import { CaseCard } from "@/components/lsl/sections/work"

/*
  One case study: header (breadcrumbs, tag, title, summary, facts, cover), four blocks
  (situation, what we did, how it works now, methods), a closing CTA band with the page's
  one accent button, and the next case. Studio and Lab cases get different block labels.

  item = { slug, layer, title, summary, kind, year, client, role, status,
           context, did: string[], now, methods: string[], external?: { label, href } }
  next = the next case (same shape).  cover(slug) returns its diagram or image.
*/
export function CaseStudyPage({ item, next, cover, caseHref = (slug) => `/work/${slug}`, contactHref = "/#contact" }) {
  const c = item
  const isLab = c.layer === "lab"
  const facts = [
    { term: isLab ? "Origin" : "Client", detail: c.client },
    { term: "Type", detail: c.kind },
    { term: "Year", detail: c.year },
    { term: isLab ? "Who" : "Our role", detail: c.role },
    { term: "Status", detail: c.status },
  ]

  return (
    <article>
      <CaseHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/#work" }, { label: c.title }]}
        tag={<LayerTag layer={c.layer}>{LAYERS[c.layer].name} · {c.kind}</LayerTag>}
        title={c.title}
        summary={c.summary}
        facts={facts}
        cover={cover?.(c.slug)}
        caption={isLab ? "Outline diagram: Lab work is drawn open, like the Lab triangle." : "Diagram of the project, drawn in our own geometry."}
      />

      <div className="container-site py-6 md:py-10">
        <CaseBlock label={isLab ? "Where it started" : "The situation"}>
          <p className="max-w-prose text-lg leading-relaxed">{c.context}</p>
        </CaseBlock>
        <CaseBlock label={isLab ? "What we are building" : "What we did"}>
          <RuledList items={c.did} />
        </CaseBlock>
        <CaseBlock label={isLab ? "Where it stands" : "How it works now"}>
          <p className="max-w-prose text-lg leading-relaxed">{c.now}</p>
          {c.external && (
            <a href={c.external.href} target="_blank" rel="noopener noreferrer" className="link-u mt-6 inline-flex items-center gap-1">
              {c.external.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </CaseBlock>
        <CaseBlock label="Methods and tools">
          <TagList items={c.methods} />
        </CaseBlock>
      </div>

      <CtaBand
        title={isLab ? "Have a problem you live with every day?" : "Working on something similar?"}
        action={
          <Button asChild variant="accent" size="lg">
            <Link to={contactHref}>
              Start a conversation
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        }
      >
        Tell us where things stand today. A short message is enough to start.
      </CtaBand>

      {next && (
        <NextCase layer={next.layer}>
          <CaseCard
            href={caseHref(next.slug)}
            title={next.title}
            summary={next.summary}
            layer={next.layer}
            kind={next.kind}
            year={next.year}
            cover={cover?.(next.slug)}
            meta={[
              { term: next.layer === "studio" ? "Client" : "Who", detail: next.layer === "studio" ? next.client : next.role },
              { term: "Status", detail: next.status },
            ]}
          />
        </NextCase>
      )}
    </article>
  )
}
