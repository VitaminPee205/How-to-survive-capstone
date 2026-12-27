import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  GitMerge,
  ListChecks,
  Share2,
  Workflow,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleBySlug } from "@/content/roles";

export const metadata: Metadata = {
  title: "Diagram Reference",
  description:
    "How to make a UML use case diagram for a capstone: actors, use cases, system boundaries, include and extend relationships, a sample diagram, and a defense checklist.",
};

const whenToUse = [
  {
    title: "Requirements gathering",
    detail:
      "Turn interviews and observation notes into a short list of goals the system must support.",
  },
  {
    title: "Stakeholder communication",
    detail:
      "Give the client and panel one picture that shows what the system does without implementation detail.",
  },
  {
    title: "System design and planning",
    detail:
      "Use the use cases as the unit for estimation, sprint slicing, and test planning.",
  },
  {
    title: "Defining system boundaries",
    detail:
      "Show what is inside your scope and which external services or people stay outside it.",
  },
];

const notations = [
  {
    element: "Actor",
    notation: "Stick figure (human) or labelled box (external system)",
    meaning:
      "An external entity that interacts with the system: a user role, another system, or a device.",
    rule: "Actors stay outside the system boundary. Name roles, not individuals.",
  },
  {
    element: "Use case",
    notation: "Oval with a verb + noun name",
    meaning:
      "A complete goal an actor can achieve with the system, such as Manage Products or Place Order.",
    rule: "Name the highest-level goal, not a screen or a single CRUD step.",
  },
  {
    element: "System boundary",
    notation: "Rectangle with the system name at the top",
    meaning: "The scope of the software you are responsible for building.",
    rule: "Only use cases go inside. Never put actors, databases, or third-party services inside.",
  },
  {
    element: "Association",
    notation: "Solid line between an actor and a use case",
    meaning: "Shows that the actor communicates with the use case.",
    rule: "Do not connect two use cases with a plain association line.",
  },
  {
    element: "Include",
    notation: "Dashed arrow labelled <<include>>: base → included",
    meaning:
      "Mandatory shared behavior. The base use case cannot complete without the included one.",
    rule: "Arrow points from the base use case to the included use case.",
  },
  {
    element: "Extend",
    notation: "Dashed arrow labelled <<extend>>: extension → base",
    meaning: "Optional or conditional behavior that runs only at an extension point.",
    rule: "Arrow points from the extending use case back to the base use case.",
  },
  {
    element: "Generalization",
    notation: "Solid line with a hollow triangular arrowhead to the parent",
    meaning: "An is-a relationship where a child specializes a parent actor or use case.",
    rule: "Use sparingly. A wrong generalization is worse than no generalization.",
  },
];

const steps = [
  {
    title: "Write the scope in one sentence",
    detail:
      "Name the system, the primary user, and the problem it solves. If the sentence is vague, the diagram will be vague too.",
  },
  {
    title: "List the actors",
    detail:
      "Separate primary actors (the people who start a goal) from secondary actors (services or devices the system depends on). Keep every actor outside the boundary.",
  },
  {
    title: "Name the use cases at goal level",
    detail:
      "Use a verb and a noun. Prefer Manage Products over Display Product, and one Manage use case over four CRUD ellipses.",
  },
  {
    title: "Draw the system boundary",
    detail:
      "Put the system name at the top and place only the use cases inside the rectangle. If a database or API is inside, move it out.",
  },
  {
    title: "Connect actors to the use cases they trigger",
    detail:
      "Draw a solid association line only where the actor actually communicates with the system. Actors do not need a line to every use case.",
  },
  {
    title: "Add include and extend only where they are true",
    detail:
      "If the base goal cannot finish without the behavior, use include. If the behavior is optional or conditional, use extend. Get the arrow direction right.",
  },
  {
    title: "Check every ellipse against Section 3.2",
    detail:
      "Each use case in the diagram needs a matching specification with an actor, preconditions, main flow, alternates, and postconditions. A diagram without specifications is decoration.",
  },
  {
    title: "Caption, version, and re-check",
    detail:
      "Add a figure number and caption, put the diagram in the SRS appendix, and update it whenever a requirement changes. An outdated diagram is a defense trap.",
  },
];

const checklist = [
  "Every actor is outside the system boundary.",
  "Every use case is inside the boundary and named as a goal.",
  "Each use case has a Section 3.2 specification and at least one test case.",
  "Include and extend arrows point in the correct direction.",
  "There is no CRUD explosion: one Manage style use case instead of four per entity.",
  "Actor and use case names match the SRS, SDD, and STD.",
  "The figure has a number, caption, and legend.",
  "The diagram is current after the latest requirement change.",
];

const mistakes = [
  "Adding too much detail until the picture becomes unreadable.",
  "Drawing unclear or missing association lines.",
  "Using different names for the same actor or use case across documents.",
  "Misusing generalization and inheritance.",
  "Failing to define the system boundary, which makes the scope look unlimited.",
  "Treating the diagram as a one-time artifact and never updating it.",
];

const useCaseReferences = [
  {
    label: "GeeksforGeeks: Use Case Diagram",
    href: "https://www.geeksforgeeks.org/system-design/use-case-diagram/",
    note: "The source for the notation summary and common mistakes on this page: actors, associations, system boundaries, include, extend, and worked examples.",
  },
  {
    label: "UML Diagrams: Use Case Diagrams Overview",
    href: "https://www.uml-diagrams.org/use-case-diagrams.html",
    note: "A stricter notation reference for extension points, generalization, and the details a panel may probe.",
  },
  {
    label: "Visual Paradigm: What is a Use Case Diagram?",
    href: "https://www.visual-paradigm.com/guide/uml-unified-modeling-language/what-is-use-case-diagram/",
    note: "A beginner walkthrough with drawing steps you can compare against your own diagram.",
  },
];

type DiagramDetail = {
  document: "SRS" | "SDD";
  answers: string;
  output: string;
  standardHref: string;
  standardLabel: string;
  templateHref: string;
  templateLabel: string;
  guideHref: string;
  guideLabel: string;
  pageHref?: string;
  pageLabel?: string;
};

const diagramDetails: Record<string, DiagramDetail> = {
  "Use case diagram": {
    document: "SRS",
    answers:
      "Who uses the system, what goals does it support, and where is the scope boundary?",
    output:
      "Actors, system boundary, use case ovals, and include or extend relationships.",
    standardHref: "/standards/srs",
    standardLabel: "SRS standard",
    templateHref: "/reference/scc/ramstone-srs.pdf",
    templateLabel: "SRS template (PDF)",
    guideHref: "/guides/how-to-write-an-srs-and-use-cases",
    guideLabel: "SRS guide",
  },
  "Class diagram": {
    document: "SDD",
    answers:
      "What are the entities in the domain, what do they hold, and how are they related?",
    output: "Classes or entities, attributes, methods, multiplicities, and associations.",
    standardHref: "/standards/sdd",
    standardLabel: "SDD standard",
    templateHref: "/reference/scc/ramstone-sdd.pdf",
    templateLabel: "SDD template (PDF)",
    guideHref: "/guides/architecture-101-for-capstones",
    guideLabel: "Architecture guide",
    pageHref: "/diagrams/class-diagram",
    pageLabel: "Open the class diagram reference",
  },
  "Sequence diagram": {
    document: "SDD",
    answers:
      "In what order do the parts of the system talk to each other for one use case?",
    output: "Lifelines, messages, activation bars, and alternate or error paths.",
    standardHref: "/standards/sdd",
    standardLabel: "SDD standard",
    templateHref: "/reference/scc/ramstone-sdd.pdf",
    templateLabel: "SDD template (PDF)",
    guideHref: "/guides/architecture-101-for-capstones",
    guideLabel: "Architecture guide",
    pageHref: "/diagrams/sequence-diagram",
    pageLabel: "Open the sequence diagram reference",
  },
  "Activity diagram": {
    document: "SDD",
    answers: "What decisions, parallel paths, and handoffs exist inside a workflow?",
    output: "Initial and final nodes, actions, decision diamonds, guards, and swimlanes.",
    standardHref: "/standards/sdd",
    standardLabel: "SDD standard",
    templateHref: "/reference/scc/ramstone-sdd.pdf",
    templateLabel: "SDD template (PDF)",
    guideHref: "/guides/architecture-101-for-capstones",
    guideLabel: "Architecture guide",
  },
  "Collaboration diagram": {
    document: "SDD",
    answers: "Which objects cooperate to carry out a use case, and through which links?",
    output: "Objects, links, and numbered messages that show how they work together.",
    standardHref: "/standards/sdd",
    standardLabel: "SDD standard",
    templateHref: "/reference/scc/ramstone-sdd.pdf",
    templateLabel: "SDD template (PDF)",
    guideHref: "/guides/architecture-101-for-capstones",
    guideLabel: "Architecture guide",
  },
};

const developerDiagrams = roleBySlug.developer.diagrams ?? [];
const nextDiagrams = developerDiagrams.filter(
  (diagram) => diagram.name !== "Use case diagram",
);

function DiagramIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Use case diagram":
      return <Workflow aria-hidden="true" className={className} />;
    case "Class diagram":
      return <Boxes aria-hidden="true" className={className} />;
    case "Sequence diagram":
      return <GitBranch aria-hidden="true" className={className} />;
    case "Activity diagram":
      return <GitMerge aria-hidden="true" className={className} />;
    case "Collaboration diagram":
      return <Share2 aria-hidden="true" className={className} />;
    default:
      return <Workflow aria-hidden="true" className={className} />;
  }
}

const diagramNav = [
  { label: "01 Use case", href: "#use-case-diagram", current: true },
  { label: "02 Class", href: "/diagrams/class-diagram", current: false },
  { label: "03 Sequence", href: "/diagrams/sequence-diagram", current: false },
  { label: "04 Activity", href: "#next-diagrams", current: false },
  { label: "05 Collaboration", href: "#next-diagrams", current: false },
];

export default function DiagramsPage() {
  return (
    <div>
      <section className="border-border-strong bg-spine text-spine-foreground border-b-2">
        <div className="mx-auto w-full max-w-none px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <h1 className="max-w-3xl font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            Draw the use case diagram
            <br />
            <span className="text-spine-accent">before you build.</span>
          </h1>
          <p className="text-spine-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">
            The use case diagram locks what the system does, who uses it, and where scope
            ends. Finalize it before drawing your SDD class, sequence, activity, and
            collaboration views.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Button
              asChild
              size="lg"
              className="bg-spine-accent text-spine-accent-foreground hover:bg-spine-accent/90"
            >
              <a href="#use-case-diagram">
                Inspect sample &amp; notation
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="spine"
              size="lg"
              className="border-spine-border text-white hover:bg-white/10"
            >
              <Link href="/diagrams/class-diagram">
                02 · Class diagram
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-border bg-card border-b">
        <div className="mx-auto flex w-full max-w-none flex-wrap items-center gap-2 px-4 py-3.5 sm:px-6 lg:px-8">
          <span className="text-muted-foreground mr-1 font-mono text-xs font-bold uppercase">
            Runbook:
          </span>
          {diagramNav.map((item) =>
            item.current ? (
              <span
                key={item.label}
                aria-current="page"
                className="bg-primary text-primary-foreground inline-flex items-center rounded-md px-3 py-1 font-mono text-xs font-bold"
              >
                {item.label}
              </span>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground inline-flex items-center rounded-md border px-3 py-1 font-mono text-xs font-semibold transition-colors"
              >
                {item.label}
              </Link>
            ),
          )}
        </div>
      </section>

      <section
        id="use-case-diagram"
        className="mx-auto w-full max-w-none scroll-mt-24 px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <h2 className="font-serif text-3xl font-semibold tracking-tight">
              What it is for
            </h2>
            <p className="text-muted-foreground mt-2.5 text-sm leading-relaxed">
              Shows how external actors interact with goal-level use cases inside your
              system boundary—without exposing database tables or internal request order.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whenToUse.map((item) => (
                <div
                  key={item.title}
                  className="border-border bg-card rounded-2xl border p-4"
                >
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <figure className="border-border bg-card overflow-hidden rounded-2xl border">
            <div className="p-3 sm:p-4">
              <Image
                src="/diagrams/use-case-diagram-sample.svg"
                alt="Sample UML use case diagram showing actors outside a system boundary and use cases inside, with include and extend relationships."
                width={1000}
                height={680}
                unoptimized
                className="h-auto w-full rounded-xl"
              />
            </div>
            <figcaption className="border-border text-muted-foreground flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3 text-xs leading-relaxed">
              <span>
                <strong className="text-foreground font-medium">Figure 1.</strong> Example
                only—replace the actors and goals with your own client&apos;s needs.
              </span>
              <a
                href="/diagrams/use-case-diagram-sample.svg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary inline-flex items-center gap-1 font-medium hover:underline"
              >
                Full-size SVG
                <ExternalLink aria-hidden="true" className="size-3" />
              </a>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              The seven symbols that matter
            </h2>
            <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
              Most panel deductions come from mixing up <code>{"<<include>>"}</code>,{" "}
              <code>{"<<extend>>"}</code>, and plain associations.
            </p>
          </div>

          <div className="border-border mt-5 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[52rem] border-collapse text-sm">
              <thead className="bg-muted/60">
                <tr>
                  {["Element", "Notation", "Meaning", "Rule"].map((heading) => (
                    <th
                      key={heading}
                      className="text-muted-foreground px-4 py-3 text-left text-xs font-semibold"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {notations.map((row) => (
                  <tr key={row.element} className="border-border border-t align-top">
                    <td className="px-4 py-3 font-medium">{row.element}</td>
                    <td className="text-muted-foreground px-4 py-3 font-mono text-xs leading-relaxed">
                      {row.notation}
                    </td>
                    <td className="text-muted-foreground px-4 py-3 leading-relaxed">
                      {row.meaning}
                    </td>
                    <td className="px-4 py-3 leading-relaxed">{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="border-primary/25 bg-primary/5 rounded-xl border p-4">
              <div className="flex items-center justify-between gap-2">
                <code className="text-primary text-xs font-semibold">
                  {"<<include>>"} (Mandatory)
                </code>
                <span className="text-muted-foreground font-mono text-xs">
                  Base → Included
                </span>
              </div>
              <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                Base goal cannot finish without it (e.g.,{" "}
                <em>Process Checkout → Validate Cart Items</em>).
              </p>
            </div>
            <div className="border-primary/25 bg-primary/5 rounded-xl border p-4">
              <div className="flex items-center justify-between gap-2">
                <code className="text-primary text-xs font-semibold">
                  {"<<extend>>"} (Optional)
                </code>
                <span className="text-muted-foreground font-mono text-xs">
                  Extension → Base
                </span>
              </div>
              <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                Runs conditionally at an extension point (e.g.,{" "}
                <em>Apply Discount → Compute Total</em>).
              </p>
            </div>
          </div>

          {/* Progressive Disclosure: Step-by-step drawing guide */}
          <details
            id="how-to-make-one"
            className="border-border bg-card group mt-5 scroll-mt-24 rounded-2xl border p-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
              <span className="font-serif text-xl font-semibold">
                How to draw one step-by-step ({steps.length} steps)
              </span>
              <ChevronDown className="text-muted-foreground size-5 transition-transform group-open:rotate-180" />
            </summary>
            <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="border-border bg-background/60 flex gap-3 rounded-xl border p-3.5"
                >
                  <span className="text-primary shrink-0 font-mono text-xs font-semibold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold">{step.title}</h3>
                    <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </details>
        </div>
      </section>

      <section id="use-case-checklist" className="scroll-mt-24">
        <div className="mx-auto grid w-full max-w-none grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold">
              <ListChecks aria-hidden="true" className="text-primary size-5" />
              Defense-ready checklist
            </h2>
            <ul className="mt-4 space-y-2">
              {checklist.map((item) => (
                <li
                  key={item}
                  className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-primary mt-0.5 size-4 shrink-0"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-semibold">Common mistakes</h2>
            <ul className="border-border bg-card divide-border mt-4 divide-y rounded-2xl border">
              {mistakes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 px-4 py-2.5 text-sm leading-relaxed"
                >
                  <span aria-hidden="true" className="text-destructive font-semibold">
                    ×
                  </span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="next-diagrams"
        className="border-border bg-card/40 scroll-mt-24 border-y"
      >
        <div className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                The next four diagrams (SDD)
              </h2>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                Draw these only after the use case diagram is signed off, keeping actor
                and use-case names identical across SRS, SDD, STD, and code.
              </p>
            </div>
            <Link
              href="/diagrams/class-diagram"
              className="text-primary inline-flex shrink-0 items-center gap-1.5 text-sm font-medium hover:underline"
            >
              Start with Class Diagram
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Link>
          </div>

          <div className="border-primary/25 bg-primary/5 mt-4 rounded-2xl border p-4 text-xs leading-relaxed">
            <strong className="text-foreground font-medium">
              Additional &amp; optional diagrams:
            </strong>{" "}
            <span className="text-muted-foreground">
              Depending on your SDD and adviser, extra UML views (such as state machine,
              component, deployment, or package diagrams) may also be required or
              optional. Explore the full UML diagram overview in{" "}
              <a
                href="https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-introduction/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-medium hover:underline"
              >
                GeeksforGeeks: UML Introduction
              </a>
              .
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {nextDiagrams.map((diagram) => {
              const detail = diagramDetails[diagram.name];
              if (!detail) return null;

              return (
                <article
                  key={diagram.name}
                  className="border-border bg-card flex flex-col justify-between rounded-2xl border p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg">
                          <DiagramIcon name={diagram.name} className="size-4" />
                        </span>
                        <h3 className="font-serif text-lg font-semibold">
                          {detail.pageHref ? (
                            <Link
                              href={detail.pageHref}
                              className="hover:text-primary hover:underline"
                            >
                              {diagram.name}
                            </Link>
                          ) : (
                            diagram.name
                          )}
                        </h3>
                      </div>
                      <Badge variant="outline" className="font-mono text-[10px]">
                        {detail.document}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                      {diagram.purpose}
                    </p>
                    <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                      <strong className="text-foreground">Produces:</strong>{" "}
                      {detail.output}
                    </p>
                  </div>

                  <div className="border-border/70 mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t pt-3 text-xs">
                    {detail.pageHref ? (
                      <Link
                        href={detail.pageHref}
                        className="text-primary inline-flex items-center gap-1 font-medium hover:underline"
                      >
                        {detail.pageLabel}
                        <ArrowRight aria-hidden="true" className="size-3" />
                      </Link>
                    ) : null}
                    <Link
                      href={detail.standardHref}
                      className="text-muted-foreground hover:text-foreground underline underline-offset-4"
                    >
                      {detail.standardLabel}
                    </Link>
                    <a
                      href={detail.templateHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 underline underline-offset-4"
                    >
                      <Download aria-hidden="true" className="size-3" />
                      {detail.templateLabel}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-none px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/templates"
            className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <ListChecks aria-hidden="true" className="text-primary size-5" />
            <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
              All templates &amp; guides
            </h2>
            <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
              The five RAMSTONE PDF specimens paired with writing guides and review gates.
            </p>
          </Link>

          <a
            href="/reference/scc/ramstone-srs.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <FileText aria-hidden="true" className="text-primary size-5" />
            <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
              SRS example · 56p PDF
            </h2>
            <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
              Use-case write-ups and Appendix 4.1 diagram examples.
            </p>
          </a>

          <a
            href="/reference/scc/ramstone-sdd.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group border-border bg-card hover:border-primary/40 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <Download aria-hidden="true" className="text-primary size-5" />
            <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
              SDD example · 117p PDF
            </h2>
            <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
              Class, sequence, activity, and collaboration diagrams plus ERD and APIs.
            </p>
          </a>
        </div>

        <details
          id="references"
          className="border-border bg-card group mt-5 rounded-2xl border p-4"
        >
          <summary className="text-muted-foreground hover:text-foreground flex cursor-pointer list-none items-center justify-between text-xs font-medium">
            <span className="inline-flex items-center gap-2">
              <BookOpen aria-hidden="true" className="text-primary size-3.5" />
              UML notation references &amp; further reading ({useCaseReferences.length})
            </span>
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <ul className="mt-3 grid gap-3 sm:grid-cols-3">
            {useCaseReferences.map((reference) => (
              <li
                key={reference.href}
                className="border-border bg-background/60 rounded-xl border p-3 text-xs"
              >
                <a
                  href={reference.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-primary inline-flex items-center gap-1 font-medium hover:underline"
                >
                  {reference.label}
                  <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
                </a>
                <p className="text-muted-foreground mt-1 leading-relaxed">
                  {reference.note}
                </p>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </div>
  );
}
