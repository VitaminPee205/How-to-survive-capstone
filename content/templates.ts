import type { TemplateMeta } from "@/lib/types";

export const templateCategories = [
  "Planning",
  "SCC",
  "Standards",
  "Team",
  "Engineering",
  "Documentation",
  "Defense",
] as const;

export const templates: TemplateMeta[] = [
  {
    slug: "capstone-proposal",
    title: "Capstone Proposal",
    description:
      "A fill-in structure for the problem, objectives, scope, limitations, methodology, and expected outcomes.",
    file: "/templates/planning/capstone-proposal.md",
    format: "Markdown",
    category: "Planning",
  },
  {
    slug: "capstone-timeline",
    title: "Capstone Timeline",
    description:
      "A working-backwards milestone plan with owners, dates, and a cut line for scope decisions.",
    file: "/templates/planning/capstone-timeline.md",
    format: "Markdown",
    category: "Planning",
  },
  {
    slug: "scc-srs",
    title: "SCC IT Software Requirements Specification",
    description:
      "The SCC BSIT SRS structure: cover page, signature page, change history, preface, Introduction, Overall Description, use-case-driven Specific Requirements, and Appendices.",
    file: "/templates/scc/scc-srs.md",
    format: "Markdown",
    category: "SCC",
  },
  {
    slug: "scc-use-case",
    title: "SCC Use Case Specification",
    description:
      "One use case per Section 3.2 subsection: actor, preconditions, main flow, alternate flows, postconditions, business rules, data, and revision history.",
    file: "/templates/scc/scc-use-case.md",
    format: "Markdown",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-moa",
    title: "RAMSTONE — MOA template",
    description:
      "8-page client-developer agreement template for the RAMSTONE capstone at Saint Columban College (CCS BSIT).",
    file: "/reference/scc/ramstone-moa.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-srs",
    title: "RAMSTONE — SRS template",
    description:
      "Complete 42-page RAMSTONE SRS template following the SCC CCS BSIT standard with full cover, signature sheet, change history, and use cases.",
    file: "/reference/scc/ramstone-srs.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-sdd",
    title: "RAMSTONE — SDD template",
    description:
      "Complete 135-page RAMSTONE SDD template featuring multi-tier diagrams, relational schemas, ERD, and API contracts.",
    file: "/reference/scc/ramstone-sdd.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-spmp",
    title: "RAMSTONE — SPMP template",
    description:
      "Complete 57-page RAMSTONE SPMP template containing the WBS, schedule, risk register, and quality review gates.",
    file: "/reference/scc/ramstone-spmp.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-std",
    title: "RAMSTONE — STD template",
    description:
      "Complete 122-page RAMSTONE STD template with test strategies, execution logs, defect tracking, and traceability evidence.",
    file: "/reference/scc/ramstone-std.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "srs",
    title: "Software Requirements Specification (SRS)",
    description:
      "Institutional CCS and ISO 29148 standard: Change History Log, Product Perspective, Master Use Case Diagram, 4-part use case specifications, and ISO 25010 quality attributes.",
    file: "/templates/standards/srs.md",
    format: "Markdown",
    category: "Standards",
  },
  {
    slug: "sdd",
    title: "Software Design Description (SDD)",
    description:
      "An ISO/IEC/IEEE 1016 and 42010-aligned structure for architecture views, components, interfaces, data design, and design decisions.",
    file: "/templates/standards/sdd.md",
    format: "Markdown",
    category: "Standards",
  },
  {
    slug: "std",
    title: "Software Test Documentation (STD)",
    description:
      "An ISO/IEC/IEEE 29119-3-aligned structure for test strategy, entry and exit criteria, cases, results, defects, and coverage.",
    file: "/templates/standards/std.md",
    format: "Markdown",
    category: "Standards",
  },
  {
    slug: "spmp",
    title: "Software Project Management Plan (SPMP)",
    description:
      "An IEEE 1058 / ISO/IEC/IEEE 16326-aligned plan with WBS, schedule, roles, risks, quality gates, and change control.",
    file: "/templates/standards/spmp.md",
    format: "Markdown",
    category: "Standards",
  },
  {
    slug: "rtm",
    title: "Requirements Traceability Matrix (RTM)",
    description:
      "One table connecting requirement IDs to design elements, implementation, test cases, results, and evidence.",
    file: "/templates/standards/rtm.md",
    format: "Markdown",
    category: "Standards",
  },
  {
    slug: "document-control-log",
    title: "Document Control Log",
    description:
      "A document register, version history, approval record, and change-request log for an auditable document set.",
    file: "/templates/standards/document-control-log.md",
    format: "Markdown",
    category: "Standards",
  },
  {
    slug: "team-charter",
    title: "Team Charter",
    description:
      "Roles, communication rules, decision-making, meeting cadence, and the escalation path nobody wants to need.",
    file: "/templates/team/team-charter.md",
    format: "Markdown",
    category: "Team",
  },
  {
    slug: "team-contribution-agreement",
    title: "Team Contribution Agreement",
    description:
      "Weekly deliverables, evidence of work, breach definitions, and the uphold-or-remove process, ready to sign.",
    file: "/templates/team/team-contribution-agreement.md",
    format: "Markdown",
    category: "Team",
  },
  {
    slug: "meeting-minutes",
    title: "Meeting Minutes",
    description:
      "A compact record of decisions, action items, owners, and dates for adviser and team meetings.",
    file: "/templates/team/meeting-minutes.md",
    format: "Markdown",
    category: "Team",
  },
  {
    slug: "weekly-status",
    title: "Weekly Status Update",
    description:
      "A short adviser update template: shipped, in progress, blocked, decisions needed, and next week.",
    file: "/templates/team/weekly-status.md",
    format: "Markdown",
    category: "Team",
  },
  {
    slug: "test-plan",
    title: "Test Plan and Evidence Log",
    description:
      "Test cases, expected results, actual results, evidence links, and the edge cases you promise to cover.",
    file: "/templates/engineering/test-plan.md",
    format: "Markdown",
    category: "Engineering",
  },
  {
    slug: "user-manual-outline",
    title: "User Manual Outline",
    description:
      "A task-first manual structure that covers setup, core flows, troubleshooting, and limitations.",
    file: "/templates/documentation/user-manual-outline.md",
    format: "Markdown",
    category: "Documentation",
  },
  {
    slug: "defense-deck-outline",
    title: "Defense Deck Outline",
    description:
      "A slide-by-slide outline tied to the rubric, with timing guidance and a demo fallback slide.",
    file: "/templates/defense/defense-deck-outline.md",
    format: "Markdown",
    category: "Defense",
  },
];

export const templatesByCategory = templateCategories.map((category) => ({
  category,
  items: templates.filter((template) => template.category === category),
}));
