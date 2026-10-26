import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  GitMerge,
  ListChecks,
  Share2,
  Users,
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

export default function DiagramsPage() {
  return (
    <div>
      <section className="border-border relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="paper-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50"
        />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Badge variant="outline" className="gap-2">
            <Workflow aria-hidden="true" className="size-3" />
            Priority 1 · Use case diagram
          </Badge>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Draw the use case diagram
            <br />
            <span className="text-primary italic">before you build.</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed">
            The use case diagram is the first diagram you finalize: it fixes what the
            system does, who uses it, and where the scope ends. Sign it off before you
            draw the class, sequence, activity, and collaboration diagrams.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild size="lg" className="rounded-full">
              <a href="#use-case-diagram">
                Finalize the use case
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a href="#next-diagrams">
                See the next diagrams
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a
                href="https://www.geeksforgeeks.org/system-design/use-case-diagram/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GeeksforGeeks reference
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </Button>
          </div>
          <p className="text-muted-foreground mt-4 max-w-2xl text-xs leading-relaxed">
            The notation summary below is adapted from the GeeksforGeeks UML reference.
            Your adviser and program handbook decide the required format.
          </p>
        </div>
      </section>

      <section className="border-border bg-card/40 border-b">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-3 px-4 py-6 sm:px-6 md:grid-cols-2 lg:px-8">
          <a
            href="#use-case-diagram"
            className="group border-primary/30 bg-primary/5 hover:border-primary/50 rounded-2xl border p-4 transition-colors"
          >
            <span className="text-primary text-[10px] font-semibold tracking-[0.16em] uppercase">
              01 · Finalize first
            </span>
            <h2 className="group-hover:text-primary mt-1.5 font-serif text-lg font-semibold">
              Use case diagram · SRS
            </h2>
            <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
              Actors, goals, the system boundary, and include or extend. Do not move on
              until every oval has a Section 3.2 specification and a test case.
            </p>
            <span className="text-primary mt-2 inline-flex items-center gap-1 text-xs font-medium">
              Open the use case reference
              <ArrowRight aria-hidden="true" className="size-3" />
            </span>
          </a>
          <a
            href="/diagrams/class-diagram"
            className="group border-border bg-background/60 hover:border-primary/35 rounded-2xl border p-4 transition-colors"
          >
            <span className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              02 · After sign-off
            </span>
            <h2 className="group-hover:text-primary mt-1.5 font-serif text-lg font-semibold">
              The next four diagrams · SDD
            </h2>
            <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
              Class, sequence, activity, and collaboration. These explain how the
              finalized use cases are built, so they come after the scope is locked.
            </p>
            <span className="text-primary mt-2 inline-flex items-center gap-1 text-xs font-medium">
              Start with the class diagram
              <ArrowRight aria-hidden="true" className="size-3" />
            </span>
          </a>
        </div>
      </section>

      <section
        id="use-case-diagram"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              01 · Finalize this first
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight">
              What it is for
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              A UML use case diagram shows how actors interact with the system and which
              goals the system supports. It is a behavioral view: it does not show class
              structure, database tables, or the order of requests inside a flow.
            </p>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              Treat this as the scope lock for the whole project. The panel will grade the
              rest of your diagrams against it, so finish this one before starting the SDD
              views.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {whenToUse.map((item) => (
                <div
                  key={item.title}
                  className="border-border bg-card rounded-2xl border p-4"
                >
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <figure className="border-border bg-card overflow-hidden rounded-3xl border shadow-sm">
              <div className="bg-muted/40 border-border border-b px-5 py-3">
                <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
                  Sample diagram · System boundary and actors
                </p>
              </div>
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
              <figcaption className="border-border text-muted-foreground border-t px-5 py-3 text-xs leading-relaxed">
                <span className="text-foreground font-medium">Figure 1.</span> A sample
                only. Replace the actors and use cases with your own capstone scope; keep
                the conventions.{" "}
                <a
                  href="/diagrams/use-case-diagram-sample.svg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary inline-flex items-center gap-1 font-medium hover:underline"
                >
                  Open the full-size SVG
                  <ExternalLink aria-hidden="true" className="size-3" />
                </a>
              </figcaption>
            </figure>

            <div className="border-primary/25 bg-primary/5 rounded-2xl border p-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <BookOpen aria-hidden="true" className="text-primary size-4" />
                This sample is not your system
              </h3>
              <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                The actors and ovals in Figure 1 are illustrative. Your diagram must come
                from your own client interviews and data gathering, so use the sample only
                to learn the conventions. Refer to{" "}
                <a
                  href="https://www.geeksforgeeks.org/system-design/use-case-diagram/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-medium hover:underline"
                >
                  GeeksforGeeks
                </a>{" "}
                or your adviser when the notation is unclear.
              </p>
              <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                For example, if the system you gathered requirements for needs
                registration and login, draw{" "}
                <span className="text-foreground">Register</span> and{" "}
                <span className="text-foreground">Log In</span> as use cases. If a goal
                reads or writes stored data, such as accounts, products, orders, or
                records, model that goal too. The database stays outside the boundary; the
                use case that depends on it does not.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Notation
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              The seven symbols that matter
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Learn the symbol, the meaning, and the rule. Most lost points come from
              mixing up include, extend, and plain associations.
            </p>
          </div>

          <div className="border-border mt-6 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[52rem] border-collapse text-sm">
              <thead className="bg-muted/60">
                <tr>
                  {["Element", "Notation", "Meaning", "Rule"].map((heading) => (
                    <th
                      key={heading}
                      className="text-muted-foreground px-4 py-3 text-left text-[10px] font-semibold tracking-[0.12em] uppercase"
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

          <div className="border-primary/25 bg-primary/5 mt-5 rounded-2xl border p-5">
            <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
              <GitBranch aria-hidden="true" className="text-primary size-4" />
              The panel question: include vs extend
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="border-border bg-background/70 rounded-xl border p-4">
                <code className="text-primary text-xs font-semibold">
                  {"<<include>>"}
                </code>
                <p className="text-muted-foreground mt-2 font-mono text-xs">
                  Base use case → Included use case
                </p>
                <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                  Mandatory. The base goal cannot finish without it. Example: Process
                  Checkout → Validate Cart Items.
                </p>
              </div>
              <div className="border-border bg-background/70 rounded-xl border p-4">
                <code className="text-primary text-xs font-semibold">{"<<extend>>"}</code>
                <p className="text-muted-foreground mt-2 font-mono text-xs">
                  Extending use case → Base use case
                </p>
                <p className="text-muted-foreground mt-2 text-xs leading-relaxed">
                  Optional or conditional. It runs only at an extension point. Example:
                  Apply Discount → Compute Total.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-to-make-one"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            Step by step
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            How to make one
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Do this before the build starts and update it at every requirements review.
            The diagram should be readable in under a minute.
          </p>
        </div>

        <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="border-border bg-card flex gap-3 rounded-2xl border p-4"
            >
              <span className="border-primary/20 bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-sm font-semibold">{step.title}</h3>
                <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="border-border bg-muted/40 mt-5 rounded-2xl border p-4">
          <p className="text-muted-foreground text-xs leading-relaxed">
            <span className="text-foreground font-medium">Tools:</span> Draw.io is free,
            open source, and works offline. Lucidchart, Microsoft Visio, and SmartDraw are
            common alternatives. The tool does not matter; the notation and the traceable
            use cases do.
          </p>
        </div>
      </section>

      <section
        id="references"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Finalize the use case
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Sign it off before you draw anything else
            </h2>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              The use case diagram is the input to every other diagram. Move on only when
              the scope is stable, every actor is named as a role, and every oval maps to
              a written specification. If the panel can find a use case that has no
              specification, the diagram is not finished.
            </p>
            <ul className="mt-4 space-y-2">
              {[
                "The system boundary and actor list match the SRS.",
                "Every use case is named at goal level, not screen level.",
                "Every oval has a Section 3.2 specification and at least one test case.",
              ].map((item) => (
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
            <Button asChild variant="outline" className="mt-4 rounded-full">
              <a href="#use-case-checklist">
                Run the full checklist
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
          </div>

          <div className="border-border bg-card rounded-3xl border p-5 sm:p-6">
            <h3 className="flex items-center gap-2 font-serif text-xl font-semibold">
              <BookOpen aria-hidden="true" className="text-primary size-5" />
              References and further reading
            </h3>
            <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
              Use these to understand the notation further. The content on this page is
              tailored to a capstone; your adviser and program handbook still decide the
              required format.
            </p>
            <ul className="mt-4 space-y-3">
              {useCaseReferences.map((reference) => (
                <li
                  key={reference.href}
                  className="border-border bg-background/60 rounded-2xl border p-4"
                >
                  <a
                    href={reference.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground hover:text-primary inline-flex items-start gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
                  >
                    {reference.label}
                    <ExternalLink
                      aria-hidden="true"
                      className="text-muted-foreground mt-0.5 size-3.5 shrink-0"
                    />
                  </a>
                  <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                    {reference.note}
                  </p>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground border-border mt-4 border-t pt-3 text-[11px] leading-relaxed">
              The notation summary and common mistakes on this page are adapted from the
              GeeksforGeeks use case diagram reference. The sample diagram is original to
              this guide.
            </p>
          </div>
        </div>
      </section>

      <section
        id="use-case-checklist"
        className="border-border bg-card/40 scroll-mt-24 border-y"
      >
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Finalize the use case
            </p>
            <h2 className="mt-2 flex items-center gap-2 font-serif text-2xl font-semibold">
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
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Fix before the defense
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold">Common mistakes</h2>
            <ul className="mt-4 space-y-2">
              {mistakes.map((item) => (
                <li
                  key={item}
                  className="border-border bg-background/60 flex items-start gap-2 rounded-xl border px-3 py-2 text-sm leading-relaxed"
                >
                  <span aria-hidden="true" className="text-muted-foreground mt-0.5">
                    ×
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="next-diagrams"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            02 · After the use case is signed off
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            The next four diagrams
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            These four live in the SDD and explain how the finalized use cases are built.
            Draw them after the use case diagram passes the checklist, and reuse the same
            actor and use case names in the SRS, SDD, STD, and code.
          </p>
          <Link
            href="/roles/developer"
            className="text-primary mt-2 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
          >
            Open the Developer playbook
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
          <Link
            href="/diagrams/class-diagram"
            className="text-primary mt-2 ml-0 inline-flex items-center gap-1.5 text-sm font-medium hover:underline sm:ml-4"
          >
            Start with the class diagram reference
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>

        <div className="border-primary/25 bg-primary/5 mt-5 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-foreground text-xs leading-relaxed">
            <span className="text-foreground font-medium">Do not skip ahead.</span> If the
            use case diagram still has unnamed actors, screen-level ovals, or use cases
            without specifications, fix it first. These four diagrams inherit every one of
            those decisions.
          </p>
          <Button asChild variant="outline" size="sm" className="shrink-0 rounded-full">
            <a href="#use-case-checklist">
              Check the use case
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </a>
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {nextDiagrams.map((diagram) => {
            const detail = diagramDetails[diagram.name];
            if (!detail) return null;

            return (
              <article
                key={diagram.name}
                className="border-border bg-card flex flex-col rounded-2xl border p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-xl">
                    <DiagramIcon name={diagram.name} className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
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
                      <Badge variant="outline" className="font-mono text-[10px]">
                        {detail.document}
                      </Badge>
                      {detail.pageHref ? (
                        <Badge variant="build" className="text-[10px]">
                          Start here
                        </Badge>
                      ) : null}
                    </div>
                    <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                      {diagram.purpose}
                    </p>
                  </div>
                </div>

                <dl className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div className="border-border bg-background/60 rounded-xl border p-3">
                    <dt className="text-muted-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                      Answers
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed">{detail.answers}</dd>
                  </div>
                  <div className="border-border bg-background/60 rounded-xl border p-3">
                    <dt className="text-muted-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                      Produces
                    </dt>
                    <dd className="mt-1 text-xs leading-relaxed">{detail.output}</dd>
                  </div>
                </dl>

                <div className="border-border mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-3 text-xs">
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
                    className={
                      detail.pageHref
                        ? "text-muted-foreground hover:text-foreground inline-flex items-center gap-1 underline underline-offset-4"
                        : "text-primary inline-flex items-center gap-1 font-medium hover:underline"
                    }
                  >
                    {detail.standardLabel}
                    <ArrowRight aria-hidden="true" className="size-3" />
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
                  <Link
                    href={detail.guideHref}
                    className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 underline underline-offset-4"
                  >
                    {detail.guideLabel}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="border-border bg-muted/40 text-muted-foreground mt-4 rounded-2xl border p-4 text-xs leading-relaxed">
          The use case diagram is the source these four diagrams trace back to. If a
          requirement changes, update the use case first, then the affected SDD diagram.
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Templates and standards
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Wire the diagram to the document
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              The use case diagram belongs in the SRS; the class, sequence, activity, and
              collaboration diagrams belong in the SDD. Open the matching PDF example and
              standard before you draw, and keep the names identical across all of them.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Link
              href="/templates"
              className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 transition-colors"
            >
              <ListChecks aria-hidden="true" className="text-primary size-5" />
              <h3 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
                All templates
              </h3>
              <p className="text-muted-foreground mt-1 flex-1 text-sm leading-relaxed">
                The five RAMSTONE PDF examples, wired with their writing guides,
                standards, and review criteria.
              </p>
              <span className="text-primary mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
                Browse the set
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </span>
            </Link>

            <a
              href="/reference/scc/ramstone-srs.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 transition-colors"
            >
              <FileText aria-hidden="true" className="text-primary size-5" />
              <h3 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
                SRS example · 42p
              </h3>
              <p className="text-muted-foreground mt-1 flex-1 text-sm leading-relaxed">
                Use-case specifications and Appendix 4.1, wired to the SRS standard.
              </p>
              <span className="text-primary mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
                Open the SRS PDF
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </span>
            </a>

            <a
              href="/reference/scc/ramstone-sdd.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 transition-colors"
            >
              <Download aria-hidden="true" className="text-primary size-5" />
              <h3 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
                SDD example · 135p
              </h3>
              <p className="text-muted-foreground mt-1 flex-1 text-sm leading-relaxed">
                Class, sequence, activity, and collaboration diagrams, plus the ERD and
                API contracts.
              </p>
              <span className="text-primary mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
                Open the SDD PDF
                <ExternalLink aria-hidden="true" className="size-3.5" />
              </span>
            </a>
          </div>

          <div className="text-muted-foreground mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <Link
              href="/standards/srs"
              className="text-primary font-medium hover:underline"
            >
              SRS standard
            </Link>
            <Link
              href="/standards/sdd"
              className="text-primary font-medium hover:underline"
            >
              SDD standard
            </Link>
            <Link href="/scc/srs" className="text-primary font-medium hover:underline">
              SCC SRS guide
            </Link>
            <Link
              href="/guides/architecture-101-for-capstones"
              className="text-primary font-medium hover:underline"
            >
              Architecture guide
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/guides/how-to-write-an-srs-and-use-cases"
            className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <Users aria-hidden="true" className="text-primary size-5" />
            <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
              Use cases in the SRS
            </h2>
            <p className="text-muted-foreground mt-1 flex-1 text-sm leading-relaxed">
              How each ellipse becomes a Section 3.2 specification and ripples into the
              SDD and STD.
            </p>
            <span className="text-primary mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
              Read the guide
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </span>
          </Link>

          <Link
            href="/standards/srs"
            className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <FileText aria-hidden="true" className="text-primary size-5" />
            <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
              SRS review gate
            </h2>
            <p className="text-muted-foreground mt-1 flex-1 text-sm leading-relaxed">
              The requirements checklist, entry and exit criteria, and the panel questions
              for the SRS.
            </p>
            <span className="text-primary mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
              Open the standard
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </span>
          </Link>

          <Link
            href="/scc/srs"
            className="group border-border bg-card hover:border-primary/35 flex flex-col rounded-2xl border p-5 transition-colors"
          >
            <Download aria-hidden="true" className="text-primary size-5" />
            <h2 className="group-hover:text-primary mt-3 font-serif text-lg font-semibold">
              SCC SRS and PDF
            </h2>
            <p className="text-muted-foreground mt-1 flex-1 text-sm leading-relaxed">
              The SCC BSIT SRS skeleton and the RAMSTONE PDF example with use-case
              specifications.
            </p>
            <span className="text-primary mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
              Open the SCC edition
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
