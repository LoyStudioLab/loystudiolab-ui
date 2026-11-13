// Live examples for phase 2: sections, case-study parts, media, editorial, diagram kit,
// templates. Copy comes from the studio's own site (sample-content.js).
import * as React from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { LayerTag } from "@/components/lsl/brand/glyph"
import { DiagramFrame, DiagramSheet, DiagramPhone, DiagramArrow, DiagramLabel, DiagramCheckRow } from "@/components/lsl/brand/diagram-kit"
import { Section } from "@/components/lsl/layout/layout"
import { SectionHead } from "@/components/lsl/sections/section-head"
import { Hero, HeroLegend } from "@/components/lsl/sections/hero"
import { ServicesGrid, NoteBand } from "@/components/lsl/sections/services"
import { ProcessSteps, PointsGrid, DoubleDiamond } from "@/components/lsl/sections/process"
import { WorkGrid, CaseCard } from "@/components/lsl/sections/work"
import { FounderGrid } from "@/components/lsl/sections/founders"
import { ContactSection } from "@/components/lsl/sections/contact"
import { ContactForm } from "@/components/lsl/sections/contact-form"
import { CaseHeader, CaseBlock, RuledList, TagList, FactTable, NextCase } from "@/components/lsl/sections/case-study"
import { CtaBand } from "@/components/lsl/sections/cta-band"
import { NotFoundPage } from "@/components/lsl/sections/not-found-page"
import { Figure, DeviceFrame, VideoEmbed } from "@/components/lsl/media/media"
import { Prose, PullQuote, Kbd, ArticleHeader, TableOfContents } from "@/components/lsl/editorial/editorial"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/lsl/data-display/accordion"
import { Timeline } from "@/components/lsl/data-display/timeline"
import { Stepper } from "@/components/lsl/navigation/stepper"
import { MarketingHome } from "@/components/lsl/templates/marketing-home"
import { CaseStudyPage } from "@/components/lsl/templates/case-study-page"
import * as C from "./sample-content"

// Covers drawn with DiagramKit: Studio solid, Lab open.
export function SampleCover({ slug }) {
  const lab = C.CASES.find((c) => c.slug === slug)?.layer === "lab"
  return (
    <DiagramFrame label={lab ? "Outline diagram: a receipt flows into one list." : "Diagram: paper sheets become one phone app."}>
      {!lab && [0, 1, 2].map((i) => <DiagramSheet key={i} x={36 + i * 10} y={64 + i * 12} />)}
      {lab && <DiagramSheet x={46} y={70} w={70} h={110} lines={6} />}
      <DiagramLabel x={36} y={232}>{lab ? "Receipt" : "Before"}</DiagramLabel>
      <DiagramArrow x1={150} x2={186} y={140} />
      <DiagramPhone x={198} y={28} title={lab ? "UTGIFTER" : "I DAG"} open={lab}>
        {[0, 1, 2, 3, 4].map((r) => <DiagramCheckRow key={r} x={14} y={46 + r * 32} checked={r < 3} open={lab} />)}
      </DiagramPhone>
    </DiagramFrame>
  )
}

const home = {
  hero: { eyebrow: C.HERO.eyebrow, title: C.HERO.title, lead: C.HERO.lead, primary: { label: C.HERO.primary, id: "contact" }, secondary: { label: C.HERO.secondary, id: "work" }, proof: { label: C.HERO.proof.label, text: C.HERO.proof.text, href: `/work/${C.HERO.proof.slug}` } },
  services: { ...C.SERVICES_INTRO, items: C.SERVICES.map((s) => ({ ...s, example: s.example && { label: s.example.label, href: `/work/${s.example.slug}` } })), note: C.AI_NOTE },
  process: { ...C.PROCESS_INTRO, steps: C.STEPS, triad: C.TRIAD },
  work: { ...C.WORK_INTRO, cases: C.CASES },
  about: { title: C.ABOUT.title, lead: C.ABOUT.lead, founders: C.ABOUT.founders, values: C.ABOUT.values },
  contact: { ...C.CONTACT, email: C.CONTACT_EMAIL },
}
const fakeSubmit = () => new Promise((r) => setTimeout(r, 600))
const form = <ContactForm reasons={C.CONTACT.reasons} email={C.CONTACT_EMAIL} onSubmit={fakeSubmit} />

function WorkDemo() {
  const [filter, setFilter] = React.useState("all")
  return (
    <WorkGrid
      cases={C.CASES}
      filter={filter}
      onFilterChange={setFilter}
      renderCard={(c) => (
        <CaseCard href={`/work/${c.slug}`} title={c.title} summary={c.summary} layer={c.layer} kind={c.kind} year={c.year} cover={<SampleCover slug={c.slug} />} headingLevel="h4" meta={[{ term: "Status", detail: c.status }]} />
      )}
    />
  )
}

function DiamondDemo() {
  const [a, setA] = React.useState(0)
  return (
    <div className="space-y-4">
      <DoubleDiamond active={a} labels={C.STEPS.map((s) => s.phase)} className="w-full max-w-2xl" />
      <ToggleGroup type="single" value={String(a)} onValueChange={(v) => v && setA(Number(v))} aria-label="Phase" className="justify-start gap-0 border-2 border-line">
        {C.STEPS.map((s, i) => (
          <ToggleGroupItem key={s.phase} value={String(i)} className="border-r-2 border-line last:border-r-0">{s.phase}</ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

const osf = C.CASES[0]

export const EXAMPLES2 = {
  "template-marketing-home": [{ title: "The studio home page, from content", render: () => <div className="-m-6 lg:-m-8"><MarketingHome content={home} cover={(s) => <SampleCover slug={s} />} form={form} /></div> }],
  "template-case-study": [{ title: "A case study, from one case object", render: () => <div className="-m-6 lg:-m-8"><CaseStudyPage item={osf} next={C.CASES[2]} cover={(s) => <SampleCover slug={s} />} /></div> }],
  "not-found-page": [{ title: "404", render: () => <NotFoundPage action={<Button asChild><Link to="/">Go to the home page</Link></Button>} /> }],
  "section-head": [{ title: "Numbered section header", render: () => <SectionHead index="01" label="What we do" id="ex-sh" title={C.SERVICES_INTRO.title} lead={C.SERVICES_INTRO.lead} /> }],
  hero: [
    { title: "Hero with the name as a diagram", render: () => <div className="-m-6 lg:-m-8"><Hero id="ex-hero" eyebrow={C.HERO.eyebrow} title={C.HERO.title} lead={C.HERO.lead} actions={<><Button size="lg">{C.HERO.primary}<ArrowRight aria-hidden="true" /></Button><Button size="lg" variant="outline">{C.HERO.secondary}</Button></>} aside={<HeroLegend items={[{ layer: "loy", href: "/#about" }, { layer: "studio", href: "/#work" }, { layer: "lab", href: "/#work" }]} />} proof={{ label: C.HERO.proof.label, text: C.HERO.proof.text, href: "/work/osf-hub" }} /></div> },
  ],
  services: [
    { title: "Services grid and a note band", render: () => <><ServicesGrid items={home.services.items} className="!mt-0" /><NoteBand label={C.AI_NOTE.label}>{C.AI_NOTE.text}</NoteBand></> },
  ],
  process: [
    { title: "Process steps (hover a step)", surface: "alt", render: () => <ProcessSteps steps={C.STEPS} className="[&>*:first-child]:mt-0" /> },
    { title: "Double Diamond", render: () => <DiamondDemo /> },
    { title: "Points: side layout", surface: "alt", render: () => <PointsGrid layout="side" heading={C.TRIAD.title} items={C.TRIAD.items} className="!mt-0" /> },
    { title: "Points: stacked and numbered", render: () => <PointsGrid heading="What we hold ourselves to" items={C.ABOUT.values} className="!mt-0" /> },
  ],
  work: [{ title: "Work grid with filter", render: () => <WorkDemo /> }],
  founders: [{ title: "Founders", render: () => <FounderGrid founders={C.ABOUT.founders} className="!mt-0" /> }],
  contact: [{ title: "Contact section with form", render: () => <div className="-m-6 lg:-m-8"><ContactSection id="ex-contact" index="05" title={C.CONTACT.title} lead={C.CONTACT.lead} next={C.CONTACT.next} email={C.CONTACT_EMAIL}>{form}</ContactSection></div> }],
  "contact-form": [{ title: "Contact form (try sending it empty)", render: () => <div className="max-w-2xl">{form}</div> }],
  "case-study": [
    { title: "Case header", render: () => <div className="-m-6 lg:-m-8"><CaseHeader breadcrumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/#work" }, { label: osf.title }]} tag={<LayerTag layer="studio">Studio · {osf.kind}</LayerTag>} title={osf.title} summary={osf.summary} facts={[{ term: "Client", detail: osf.client }, { term: "Year", detail: osf.year }, { term: "Status", detail: osf.status }]} cover={<SampleCover slug="osf-hub" />} caption="Diagram of the project, drawn in our own geometry." /></div> },
    { title: "Blocks, ruled list, tags", render: () => <><CaseBlock label="What we did"><RuledList items={osf.did.slice(0, 4)} /></CaseBlock><CaseBlock label="Methods and tools"><TagList items={osf.methods} /></CaseBlock></> },
  ],
  "cta-band": [{ title: "Closing call to action", render: () => <div className="-m-6 lg:-m-8"><CtaBand id="ex-cta" title="Working on something similar?" action={<Button variant="accent" size="lg">Start a conversation<ArrowRight aria-hidden="true" /></Button>}>Tell us where things stand today. A short message is enough to start.</CtaBand></div> }],
  "diagram-kit": [
    { title: "Studio cover (solid)", render: () => <div className="max-w-lg border-2 border-line"><SampleCover slug="osf-hub" /></div> },
    { title: "Lab cover (open)", render: () => <div className="max-w-lg border-2 border-line"><SampleCover slug="snapticket" /></div> },
  ],
  media: [
    { title: "Device frames around a real screenshot slot", render: () => <div className="grid gap-8 md:grid-cols-2"><DeviceFrame label="Browser frame"><div className="grid aspect-video place-items-center bg-paper-alt text-sm text-ink-2">Real screenshot here</div></DeviceFrame><DeviceFrame kind="phone" label="Phone frame"><div className="grid aspect-[9/16] place-items-center bg-paper-alt text-sm text-ink-2">Real screenshot here</div></DeviceFrame></div> },
    { title: "Figure and click-to-load video", render: () => <div className="grid gap-8 md:grid-cols-2"><Figure caption="A caption says what the reader is looking at."><div className="grid aspect-[4/3] place-items-center text-sm text-ink-2">Image</div></Figure><VideoEmbed src="" title="Cocio loop for Coop OBS" /></div> },
  ],
  editorial: [
    { title: "Article header, prose and a pull quote", render: () => (
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ArticleHeader eyebrow="Notes · November 2026" title="Why the triangle stays open" standfirst="A short note on the Lab mark, and what an outline says that a fill cannot." byline="Mariana Loy" />
          <Prose className="mt-10">
            <h2 id="ex-why">The shape</h2>
            <p>A solid shape denotes a finished thing. An outline proposes a boundary that is not yet occupied. Press <Kbd>Tab</Kbd> to move through the links on this page.</p>
            <ul><li>Circle: the two of us.</li><li>Square: work with clients.</li><li>Triangle: our own experiments.</li></ul>
            <h2 id="ex-use">In use</h2>
            <p>Lab covers are drawn in outline, and <a href="#ex-use">Studio covers</a> are solid.</p>
          </Prose>
          <PullQuote cite="From the aesthetic philosophy" className="mt-10">Rigor and warmth are not opposites.</PullQuote>
        </div>
        <TableOfContents className="lg:col-span-4" items={[{ id: "ex-why", label: "The shape" }, { id: "ex-use", label: "In use" }]} />
      </div>
    ) },
  ],
  accordion: [{ title: "Questions", render: () => (
    <Accordion type="single" collapsible className="max-w-2xl">
      <AccordionItem value="a"><AccordionTrigger>How long does a website take?</AccordionTrigger><AccordionContent>Usually four to eight weeks, depending on how much content already exists.</AccordionContent></AccordionItem>
      <AccordionItem value="b"><AccordionTrigger>Do you work with organizations outside Oslo?</AccordionTrigger><AccordionContent>Yes. Most of the work happens on calls and in shared documents.</AccordionContent></AccordionItem>
    </Accordion>
  ) }],
  timeline: [{ title: "Timeline", render: () => <Timeline items={[{ date: "Aug 2026", title: "OSF HUB live at Oslo Skatehall", body: "The crew starts using the shift checklist." }, { date: "Oct 2026", title: "SKUR13 joins" }, { date: "Nov 2026", title: "Handbook covers", current: true }]} /> }],
  stepper: [{ title: "Stepper", render: () => <Stepper steps={["Your details", "Your project", "Review"]} current={1} /> }],
  toggle: [{ title: "Toggle", render: () => <Toggle aria-label="Show details" variant="outline">Details</Toggle> }],
  "toggle-group": [{ title: "Filter", render: () => <ToggleGroup type="single" defaultValue="all" aria-label="Show" className="justify-start gap-0 border-2 border-line">{["All", "Studio", "Lab"].map((v) => <ToggleGroupItem key={v} value={v.toLowerCase()} className="border-r-2 border-line last:border-r-0">{v}</ToggleGroupItem>)}</ToggleGroup> }],
}
