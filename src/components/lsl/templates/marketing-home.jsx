// @lsl/template-marketing-home · managed by loystudiolab-ui · change upstream, not here.
import { useState } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Section } from "@/components/lsl/layout/layout"
import { SectionHead } from "@/components/lsl/sections/section-head"
import { Hero, HeroLegend } from "@/components/lsl/sections/hero"
import { ServicesGrid, NoteBand } from "@/components/lsl/sections/services"
import { ProcessSteps, PointsGrid } from "@/components/lsl/sections/process"
import { WorkGrid, CaseCard } from "@/components/lsl/sections/work"
import { FounderGrid } from "@/components/lsl/sections/founders"
import { ContactSection } from "@/components/lsl/sections/contact"
import { useGoToSection } from "@/hooks/use-section-nav"

/*
  The studio home page: Hero (with the name read as a diagram), 01 What we do,
  02 How we work, 03 Work, 04 About, 05 Contact. All copy comes from `content`
  (keep it in src/data/content.js). The page's one accent CTA is the contact form's
  submit button, so the hero buttons stay plain (rule C1).

  content = {
    hero:     { eyebrow, title, lead, primary: { label, id }, secondary: { label, id }, proof?: { label, text, href } },
    services: { title, lead, items, note?: { label, text } },
    process:  { title, lead, steps, captions?, triad?: { title, items } },
    work:     { title, lead, cases: [{ slug, layer, title, summary, kind, year, client, role, status }] },
    about:    { title, lead, founders, valuesTitle?, values? },
    contact:  { title, lead, next, email },
  }
  cover(slug): returns the cover for a case card. caseHref(slug): its URL.
  form: the contact form element (lazy-load it if you like).
*/
export function MarketingHome({ content, cover, caseHref = (slug) => `/work/${slug}`, form }) {
  const { hero, services, process, work, about, contact } = content
  const [filter, setFilter] = useState("all")
  const go = useGoToSection()

  const legend = [
    { layer: "loy", href: "/#about", onSelect: (e) => go("about", e) },
    { layer: "studio", href: "/#work", onSelect: (e) => { setFilter("studio"); go("work", e) } },
    { layer: "lab", href: "/#work", onSelect: (e) => { setFilter("lab"); go("work", e) } },
  ]

  return (
    <>
      <Hero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        actions={
          <>
            <Button asChild size="lg">
              <Link to={`/#${hero.primary.id}`} onClick={(e) => go(hero.primary.id, e)}>
                {hero.primary.label}
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to={`/#${hero.secondary.id}`} onClick={(e) => go(hero.secondary.id, e)}>
                {hero.secondary.label}
              </Link>
            </Button>
          </>
        }
        aside={<HeroLegend items={legend} />}
        proof={hero.proof}
      />

      <Section id="what-we-do" aria-labelledby="what-we-do-title" bordered={false}>
        <SectionHead index="01" label="What we do" id="what-we-do-title" title={services.title} lead={services.lead} />
        <ServicesGrid items={services.items} />
        {services.note && <NoteBand label={services.note.label}>{services.note.text}</NoteBand>}
      </Section>

      <Section id="how-we-work" surface="alt" aria-labelledby="how-we-work-title">
        <SectionHead index="02" label="How we work" id="how-we-work-title" title={process.title} lead={process.lead} />
        <ProcessSteps steps={process.steps} captions={process.captions} />
        {process.triad && <PointsGrid layout="side" heading={process.triad.title} items={process.triad.items} />}
      </Section>

      <Section id="work" aria-labelledby="work-title">
        <SectionHead index="03" label="Work" id="work-title" title={work.title} lead={work.lead} />
        <WorkGrid
          cases={work.cases}
          filter={filter}
          onFilterChange={setFilter}
          renderCard={(c) => (
            <CaseCard
              href={caseHref(c.slug)}
              title={c.title}
              summary={c.summary}
              layer={c.layer}
              kind={c.kind}
              year={c.year}
              cover={cover?.(c.slug)}
              headingLevel="h4"
              meta={[
                { term: c.layer === "studio" ? "Client" : "Who", detail: c.layer === "studio" ? c.client : c.role },
                { term: "Status", detail: c.status },
              ]}
            />
          )}
        />
      </Section>

      <Section id="about" aria-labelledby="about-title">
        <SectionHead index="04" label="About" id="about-title" title={about.title} lead={about.lead} />
        <FounderGrid founders={about.founders} />
        {about.values && <PointsGrid heading={about.valuesTitle ?? "What we hold ourselves to"} items={about.values} />}
      </Section>

      <ContactSection index="05" title={contact.title} lead={contact.lead} next={contact.next} email={contact.email} className="border-t-2 border-ink">
        {form}
      </ContactSection>
    </>
  )
}
