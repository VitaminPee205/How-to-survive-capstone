import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Boxes,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Layers,
  ListChecks,
  Network,
  Table2,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Class Diagram Reference",
  description:
    "How to make a UML class diagram for a capstone: choose per-use-case or system-wide scope, derive classes from use cases and data gathering, model attributes, operations, relationships, multiplicities, a sample SVG, a defense checklist, and references.",
  keywords: [
    "class diagram",
    "UML class diagram",
    "capstone",
    "SDD",
    "use case realization",
    "domain model",
    "association",
    "multiplicity",
    "composition",
    "generalization",
  ],
};

const diagramNav = [
  { label: "01 Use case", href: "/diagrams#use-case-diagram", current: false },
  { label: "02 Class", href: "/diagrams/class-diagram", current: true },
  { label: "03 Sequence", href: "/diagrams#next-diagrams", current: false },
  { label: "04 Activity", href: "/diagrams#next-diagrams", current: false },
  { label: "05 Collaboration", href: "/diagrams#next-diagrams", current: false },
];

const scopeOptions = [
  {
    badge: "Option A",
    title: "One class diagram per use case",
    trigger:
      "Your instructor says “draw the class diagram for Place Order” or “one class diagram per use case.”",
    detail:
      "Show only the classes that participate in that use case or flow, plus the relationships needed to complete it. This is a use-case realization, not the whole system.",
    example:
      "For Place Order, Student, Order, OrderItem, and MenuItem are enough. Leave out Administrator and Payment if that flow never touches them.",
  },
  {
    badge: "Option B",
    title: "One class diagram for the whole system",
    trigger:
      "Your instructor says “the class diagram” or “domain model” without naming a use case.",
    detail:
      "Show the entities shared across all use cases in one diagram, deduplicated. This is the usual SDD class diagram and the sample on this page.",
    example:
      "Show every persistent entity and the important relationships, but keep operations meaningful instead of listing getters and setters.",
  },
  {
    badge: "Option C",
    title: "A domain model not tied to a use case",
    trigger:
      "Your instructor asks for a data or domain view, or accepts a class diagram as a conceptual ERD.",
    detail:
      "Focus on the business nouns, their attributes, and how they relate. It may be requested without operations, controllers, or UI classes.",
    example:
      "If it is a pure domain model, do not force controllers or boundary classes into it unless the instruction asks for them.",
  },
];

const notations = [
  {
    element: "Class",
    notation: "Rectangle with three compartments: name, attributes, operations",
    meaning: "A type in the domain with data and behavior.",
    rule: "Singular PascalCase. One class per concept, not one per screen.",
  },
  {
    element: "Attribute",
    notation: "- name: Type",
    meaning: "Data an object holds.",
    rule: "Type every attribute and use the visibility mark your instructor requires.",
  },
  {
    element: "Operation",
    notation: "+ method(param: Type): ReturnType",
    meaning: "Behavior the object is responsible for.",
    rule: "Verb first. Do not list every SQL query or every getter and setter.",
  },
  {
    element: "Visibility",
    notation: "+ public   - private   # protected   ~ package",
    meaning: "Who can see the member.",
    rule: "Private attributes and public operations are the safe default.",
  },
  {
    element: "Association",
    notation: "Solid line between classes",
    meaning: "A structural relationship between instances.",
    rule: "Put a multiplicity at both ends; an unlabeled line is incomplete.",
  },
  {
    element: "Multiplicity",
    notation: "1, 0..1, 1..*, 0..*",
    meaning: "How many objects participate on each side.",
    rule: "Read it from the opposite class: one Order has many OrderItems.",
  },
  {
    element: "Aggregation",
    notation: "Hollow diamond on the whole end",
    meaning: "A weak whole-part relationship; parts can outlive the whole.",
    rule: "The diamond sits on the container, not on the part.",
  },
  {
    element: "Composition",
    notation: "Filled diamond on the whole end",
    meaning: "A strong whole-part relationship; parts belong to the whole.",
    rule: "Use only when the part cannot exist without the whole. Order -> OrderItem is a common case.",
  },
  {
    element: "Generalization",
    notation: "Solid line with a hollow triangle pointing to the parent",
    meaning: "An is-a inheritance relationship.",
    rule: "Student is a User. Do not use it for classes that are merely similar or share a few fields.",
  },
  {
    element: "Dependency",
    notation: "Dashed arrow pointing to the used class",
    meaning: "One class uses another without owning it.",
    rule: "Good for interfaces, services, and external gateways. Not for a persistent relationship.",
  },
  {
    element: "Interface / abstract class",
    notation: "<<interface>> or <<abstract>> with an italic name",
    meaning: "A contract, or a class that cannot be instantiated.",
    rule: "Use it when the design depends on a boundary such as PaymentGateway instead of a concrete vendor.",
  },
];

const useCaseMap = [
  {
    useCase: "Register / Log In",
    classes: "User, Account, Role",
    lookFor:
      "Credentials, role, and audit fields. Do not create a class for every button.",
  },
  {
    useCase: "Place Order",
    classes: "Student, Order, OrderItem, MenuItem",
    lookFor:
      "Who places it, what it contains, quantities, and the price snapshot at order time.",
  },
  {
    useCase: "Process Payment",
    classes: "Payment, PaymentGateway, Receipt",
    lookFor: "Method, amount, status, transaction reference, and failure reason.",
  },
  {
    useCase: "Manage Menu",
    classes: "Administrator, MenuItem, Category",
    lookFor: "The data that changes, not every click on the administrator screen.",
  },
  {
    useCase: "Generate Sales Report",
    classes: "Order, Payment, Report",
    lookFor:
      "Stored data versus calculated data; a report may be a query, not a persisted class.",
  },
];

const steps = [
  {
    title: "Start from the signed-off use case diagram",
    detail:
      "Pick the use cases you are modeling. Each Section 3.2 specification gives you the actors, the data, and the nouns the system must remember.",
  },
  {
    title: "Confirm the scope with your instructor",
    detail:
      "Ask whether they want one class diagram for the whole system or one per use case. Write the answer down in the SDD so the panel can see the rule you followed.",
  },
  {
    title: "Harvest the nouns",
    detail:
      "Read the use cases, SRS glossary, data dictionary, and interview notes. Collect the people, documents, records, and events the system stores or tracks.",
  },
  {
    title: "Cut duplicates and non-classes",
    detail:
      "Merge synonyms. Drop attributes, UI widgets, and actions that only look like classes. If a noun has no identity or data of its own, it is probably an attribute.",
  },
  {
    title: "Name and type the attributes",
    detail:
      "Use singular PascalCase for classes and camelCase for attributes. Add visibility and types. Only include data you actually collect; do not invent fields to look complete.",
  },
  {
    title: "Assign real operations",
    detail:
      "Give each class the behavior it owns, named verb-first. Keep controller logic, SQL queries, and getters and setters out unless your instructor requires them.",
  },
  {
    title: "Draw relationships and multiplicities",
    detail:
      "Choose association, aggregation, composition, generalization, or dependency deliberately. Put a multiplicity at both ends and make the diamond or triangle sit on the correct class.",
  },
  {
    title: "Validate, caption, and version",
    detail:
      "Trace every class back to a use case or SRS entity. Keep the names identical to the glossary, ERD, sequence diagrams, and code. Add a figure number and update it when requirements change.",
  },
];

const checklist = [
  "The scope matches what the instructor asked for: per use case or system-wide.",
  "Every class traces to at least one use case or SRS entity.",
  "Class names are singular, PascalCase, and match the glossary and ERD.",
  "Attributes have types and visibility; operations describe real behavior.",
  "Every association has a multiplicity at both ends.",
  "Composition and aggregation diamonds sit on the whole end.",
  "Generalization is a true is-a relationship, not a vague similarity.",
  "There are no orphan classes and no classes that exist only to hold a query.",
  "Names match the use case, sequence, ERD, and code.",
  "The figure has a number, caption, version, and legend.",
];

const mistakes = [
  "Turning the ERD into a class diagram by copying foreign-key columns.",
  "Listing getters and setters but no behavior the class actually owns.",
  "Drawing every screen or controller as a domain class without being asked.",
  "Using composition for every relationship.",
  "Leaving multiplicities off one or both ends of an association.",
  "Mixing per-use-case scope and system-wide scope in one diagram.",
  "Inventing attributes that nobody collects or uses.",
  "Never updating the diagram after a use case changes.",
];

const references = [
  {
    label: "GeeksforGeeks: UML Class Diagrams",
    href: "https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-class-diagrams/",
    note: "The notation summary on this page is adapted from this reference: class compartments, relationships, multiplicities, and inheritance.",
  },
  {
    label: "UML Diagrams: Class Diagrams Overview",
    href: "https://www.uml-diagrams.org/class-diagrams-overview.html",
    note: "A stricter notation reference for association ends, aggregation, composition, and generalization.",
  },
  {
    label: "Visual Paradigm: What is a Class Diagram?",
    href: "https://www.visual-paradigm.com/guide/uml-unified-modeling-language/what-is-class-diagram/",
    note: "A beginner walkthrough with drawing steps you can compare against your own diagram.",
  },
];

export default function ClassDiagramPage() {
  return (
    <div>
      <section className="border-border relative overflow-hidden border-b">
        <div
          aria-hidden="true"
          className="paper-grid absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-50"
        />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Link
            href="/diagrams"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs font-medium"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            Diagram reference
          </Link>
          <Badge variant="outline" className="mt-4 gap-2">
            <Boxes aria-hidden="true" className="size-3" />
            Diagram 02 · SDD · Class diagram
          </Badge>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Turn the use case nouns
            <br />
            <span className="text-primary italic">into a class diagram.</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl text-lg leading-relaxed">
            A class diagram is the static view of the system: the classes, what they hold,
            what they do, and how they relate. Draw it after the use case diagram, and
            before the sequence diagrams that show how those classes cooperate.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild size="lg" className="rounded-full">
              <a href="#how-to-make-one">
                Jump to the steps
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <Link href="/diagrams#use-case-diagram">
                Use case reference
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full">
              <a
                href="https://www.geeksforgeeks.org/system-design/unified-modeling-language-uml-class-diagrams/"
                target="_blank"
                rel="noopener noreferrer"
              >
                GeeksforGeeks reference
                <ExternalLink aria-hidden="true" className="size-4" />
              </a>
            </Button>
          </div>
          <p className="text-muted-foreground mt-4 max-w-2xl text-xs leading-relaxed">
            This page assumes the use case diagram is already signed off. If it is not,
            finish the use cases first; a class diagram built on a moving scope will be
            redrawn at the defense.
          </p>
        </div>
      </section>

      <section className="border-border bg-card/40 border-b">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            Diagram runbook
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {diagramNav.map((item) =>
              item.current ? (
                <span
                  key={item.label}
                  aria-current="page"
                  className="border-primary/30 bg-primary/10 text-primary inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="border-border bg-background/60 text-muted-foreground hover:border-primary/35 hover:text-foreground inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      <section
        id="scope"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            What it is for
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            The class diagram your instructor actually asked for
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            There is no single required scope. Some instructors ask for a class diagram
            tied to a specific use case or flow; others want one system-wide domain model.
            Both are valid UML. Draw the one your instructor named, not the one a tutorial
            happened to show.
          </p>
        </div>

        <div className="border-primary/25 bg-primary/5 mt-5 rounded-2xl border p-5">
          <h3 className="flex items-center gap-2 font-serif text-lg font-semibold">
            <Layers aria-hidden="true" className="text-primary size-4" />
            Ask before you draw
          </h3>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Ask this exact question: “Do you want one class diagram for the whole system,
            or one class diagram per use case or flow?” If the instruction is silent, draw
            one system-wide domain class diagram and state that scope in the SDD. If your
            instructor also expects boundary, control, or entity stereotypes, ask for an
            example before adding them.
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
          {scopeOptions.map((option) => (
            <article
              key={option.badge}
              className="border-border bg-card flex flex-col rounded-2xl border p-5"
            >
              <Badge variant="outline" className="w-fit font-mono text-[10px]">
                {option.badge}
              </Badge>
              <h3 className="mt-3 font-serif text-lg font-semibold">{option.title}</h3>
              <p className="text-muted-foreground mt-2 text-xs leading-relaxed italic">
                {option.trigger}
              </p>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {option.detail}
              </p>
              <div className="border-border bg-background/60 mt-4 rounded-xl border p-3">
                <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.12em] uppercase">
                  Example
                </p>
                <p className="mt-1 text-xs leading-relaxed">{option.example}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
                Sample diagram
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                One system-wide class model
              </h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                This specimen follows Option B: every entity in one view, with
                multiplicities, composition, generalization, and a dependency on an
                external gateway. Use it to learn the shape, not to copy the content.
              </p>
            </div>
            <a
              href="/diagrams/class-diagram-sample.svg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary inline-flex shrink-0 items-center gap-1 text-sm font-medium hover:underline"
            >
              Open the full-size SVG
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </a>
          </div>

          <figure className="border-border bg-card mt-6 overflow-hidden rounded-3xl border shadow-sm">
            <div className="bg-muted/40 border-border border-b px-5 py-3">
              <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.14em] uppercase">
                Figure 1 · System-wide domain class diagram
              </p>
            </div>
            <div className="p-3 sm:p-4">
              <Image
                src="/diagrams/class-diagram-sample.svg"
                alt="Sample UML class diagram showing User, Student, Administrator, Order, OrderItem, MenuItem, Payment, and PaymentGateway with attributes, operations, associations, multiplicities, composition, generalization, and dependency."
                width={1120}
                height={840}
                unoptimized
                className="h-auto w-full rounded-xl"
              />
            </div>
            <figcaption className="border-border text-muted-foreground border-t px-5 py-3 text-xs leading-relaxed">
              <span className="text-foreground font-medium">Figure 1.</span> A sample
              only. The classes must come from your own use cases, SRS glossary, and
              client data gathering. Keep the conventions, not the names.
            </figcaption>
          </figure>

          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="border-primary/25 bg-primary/5 rounded-2xl border p-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <BookOpen aria-hidden="true" className="text-primary size-4" />
                This sample is not your system
              </h3>
              <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                The classes in Figure 1 are illustrative. If your gathered system has
                registration and login, you probably need a User or Account class. If it
                takes orders, you probably need Order and OrderItem. If it stores records,
                model the record itself. Refer to GeeksforGeeks or your adviser when the
                notation is unclear.
              </p>
            </div>
            <div className="border-border bg-card rounded-2xl border p-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Table2 aria-hidden="true" className="text-primary size-4" />A class
                diagram is not automatically your ERD
              </h3>
              <p className="text-muted-foreground mt-1.5 text-xs leading-relaxed">
                The class diagram models the domain; the ERD models tables, keys, and
                constraints. They should agree on names and relationships, but do not
                paste foreign-key columns into a class diagram and call it done. If your
                instructor wants a data model, confirm whether they want the UML class
                diagram or the ERD.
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
              The symbols the panel will check
            </h2>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              Learn the symbol, the meaning, and the rule. Most lost points come from
              missing multiplicities, a diamond on the wrong end, or a generalization that
              is not actually an is-a relationship.
            </p>
          </div>

          <div className="border-border mt-6 overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[54rem] border-collapse text-sm">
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
        </div>
      </section>

      <section
        id="how-to-make-one"
        className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
            From use cases to classes
          </p>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
            How to make one
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            Do this after the use case diagram is signed off. The use cases tell you which
            classes must exist; they do not tell you to copy every noun blindly.
          </p>
        </div>

        <div className="border-border mt-6 overflow-x-auto rounded-2xl border">
          <table className="w-full min-w-[46rem] border-collapse text-sm">
            <thead className="bg-muted/60">
              <tr>
                {["Use case", "Candidate classes", "What to look for"].map((heading) => (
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
              {useCaseMap.map((row) => (
                <tr key={row.useCase} className="border-border border-t align-top">
                  <td className="px-4 py-3 font-medium">{row.useCase}</td>
                  <td className="text-muted-foreground px-4 py-3 font-mono text-xs leading-relaxed">
                    {row.classes}
                  </td>
                  <td className="text-muted-foreground px-4 py-3 leading-relaxed">
                    {row.lookFor}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-border bg-muted/40 mt-5 rounded-2xl border p-4">
          <p className="text-muted-foreground text-xs leading-relaxed">
            <span className="text-foreground font-medium">Working rule:</span> nouns
            become classes, verbs become operations, and the facts you collect become
            attributes. If a noun is only a field on another class, keep it as an
            attribute instead of promoting it to a class.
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
            open source, and works offline. PlantUML and Mermaid are useful when you want
            the diagram to live in the repository. The tool does not matter; the notation,
            the traceable classes, and the multiplicities do.
          </p>
        </div>
      </section>

      <section className="border-border bg-card/40 border-y">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Finalize the class diagram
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

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              References
            </p>
            <h2 className="mt-2 flex items-center gap-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              <BookOpen aria-hidden="true" className="text-primary size-5" />
              Further reading
            </h2>
            <p className="text-muted-foreground mt-2 max-w-2xl text-sm leading-relaxed">
              Use these to understand the notation further. Your specific classes and
              scope come from your own data gathering, and your adviser and program
              handbook decide the required format.
            </p>
            <ul className="mt-4 space-y-3">
              {references.map((reference) => (
                <li
                  key={reference.href}
                  className="border-border bg-card rounded-2xl border p-4"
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
            <p className="text-muted-foreground mt-4 text-[11px] leading-relaxed">
              The notation summary is adapted from the GeeksforGeeks class diagram
              reference. The sample diagram and capstone-specific guidance are original to
              this guide.
            </p>
          </div>

          <aside className="border-border bg-card rounded-3xl border p-5 sm:p-6">
            <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.16em] uppercase">
              Wire it to the SDD
            </p>
            <div className="mt-3 space-y-3">
              <Link
                href="/standards/sdd"
                className="group border-border bg-background/60 hover:border-primary/35 flex items-start gap-3 rounded-2xl border p-3 transition-colors"
              >
                <FileText
                  aria-hidden="true"
                  className="text-primary mt-0.5 size-4 shrink-0"
                />
                <span>
                  <span className="group-hover:text-primary block text-sm font-semibold">
                    SDD standard
                  </span>
                  <span className="text-muted-foreground mt-0.5 block text-xs leading-relaxed">
                    Where the class diagram sits in the design document and how it is
                    reviewed.
                  </span>
                </span>
              </Link>
              <a
                href="/reference/scc/ramstone-sdd.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group border-border bg-background/60 hover:border-primary/35 flex items-start gap-3 rounded-2xl border p-3 transition-colors"
              >
                <Download
                  aria-hidden="true"
                  className="text-primary mt-0.5 size-4 shrink-0"
                />
                <span>
                  <span className="group-hover:text-primary block text-sm font-semibold">
                    SDD example · 135p
                  </span>
                  <span className="text-muted-foreground mt-0.5 block text-xs leading-relaxed">
                    A real design document with class, sequence, activity, and
                    collaboration diagrams.
                  </span>
                </span>
              </a>
              <Link
                href="/guides/architecture-101-for-capstones"
                className="group border-border bg-background/60 hover:border-primary/35 flex items-start gap-3 rounded-2xl border p-3 transition-colors"
              >
                <Network
                  aria-hidden="true"
                  className="text-primary mt-0.5 size-4 shrink-0"
                />
                <span>
                  <span className="group-hover:text-primary block text-sm font-semibold">
                    Architecture guide
                  </span>
                  <span className="text-muted-foreground mt-0.5 block text-xs leading-relaxed">
                    How the class model fits the components, layers, and deployment view.
                  </span>
                </span>
              </Link>
            </div>
          </aside>
        </div>

        <div className="border-border bg-muted/40 mt-8 rounded-2xl border p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground text-sm leading-relaxed">
              <span className="text-foreground font-medium">Next in the runbook:</span>{" "}
              once the class names and responsibilities are stable, draw a sequence
              diagram for one use case. The sequence diagram is where those classes start
              talking to each other.
            </p>
            <Button asChild variant="outline" className="shrink-0 rounded-full">
              <Link href="/diagrams#next-diagrams">
                Back to the diagram runbook
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="text-muted-foreground mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
          <Link href="/diagrams" className="text-primary font-medium hover:underline">
            Diagram reference
          </Link>
          <Link
            href="/diagrams#use-case-diagram"
            className="text-primary font-medium hover:underline"
          >
            Use case diagram
          </Link>
          <Link
            href="/standards/sdd"
            className="text-primary font-medium hover:underline"
          >
            SDD standard
          </Link>
          <Link
            href="/roles/developer"
            className="text-primary font-medium hover:underline"
          >
            Developer playbook
          </Link>
        </div>
      </section>
    </div>
  );
}
