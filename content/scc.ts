// SCC IT timeline configuration.
// Update `sccTimelineTerms` (academic year, year level, semester) and each
// milestone's `timing` when the prospectus or capstone calendar changes.
// Keep milestone and term IDs stable — they power the filter.
// The SCC SRS structure below mirrors the BSIT RAMSTONE SRS format.

import type {
  SccFrontMatterItem,
  SccSrsSection,
  SccTerm,
  SccTermSchedule,
  SccTimelineMilestone,
  RoleId,
} from "@/lib/types";

export const sccTrack = "BS Information Technology";
export const sccCollege = "Saint Columban College";
export const sccDepartment = "College of Computing Studies";

// Edit these values when the SCC prospectus or capstone calendar changes.
// Term 1 = the first capstone term, Term 2 = the second capstone term.
export const sccTimelineTerms: Record<SccTerm, SccTermSchedule> = {
  1: {
    yearLevel: "3rd Year",
    semester: "2nd Semester",
    academicYear: "2025–2026",
  },
  2: {
    yearLevel: "4th Year",
    semester: "1st Semester",
    academicYear: "2026–2027",
  },
};

export function sccTermLabel(term: SccTerm) {
  const { academicYear, yearLevel, semester } = sccTimelineTerms[term];
  return `AY ${academicYear} · ${yearLevel} · ${semester}`;
}

export function sccTermFilterLabel(term: SccTerm) {
  const { academicYear, yearLevel, semester } = sccTimelineTerms[term];
  return `${academicYear} · ${yearLevel} · ${semester}`;
}

export const sccSourceNote =
  "Structure based on the SCC College of Computing Studies BSIT SRS (RAMSTONE). This is an educational template, not an official SCC form. Confirm the current format with your adviser.";

export const sccTimelineConfigNote =
  "Academic years, year levels, semesters, and timing windows are editable defaults in content/scc.ts. Update them when the prospectus or capstone calendar changes; keep the term and milestone IDs stable so the filters and tests continue to work.";

export const sccFrontMatter: SccFrontMatterItem[] = [
  {
    title: "Cover page",
    detail:
      "SAINT COLUMBAN COLLEGE · COLLEGE OF COMPUTING STUDIES · Pagadian City · Software Requirements Specification (SRS) · project title · group name · members and roles · month and year.",
  },
  {
    title: "Signature page",
    detail:
      "Project Manager, System Developer, System Quality Assurance, Adviser, Panel Chairperson, Client, Technical Panel Members, and Dean.",
  },
  {
    title: "Change history",
    detail:
      "Date revised, reason for changes, changes suggested by, and version number. Every revision gets a new row and a new version.",
  },
  {
    title: "Preface",
    detail:
      "State that the document is submitted in partial fulfillment of the BSIT requirement at the College of Computing Studies, Saint Columban College.",
  },
  {
    title: "Table of contents",
    detail:
      "Numbered headings, figures, and tables. Update the page numbers after the final layout.",
  },
  {
    title: "List of figures and tables",
    detail:
      "List every diagram, use-case figure, table, and appendix exhibit with the correct page number.",
  },
];

export const sccSrsSections: SccSrsSection[] = [
  {
    number: "1",
    title: "Introduction",
    detail:
      "Orient the reader: why the system exists, what it covers, the vocabulary, and the sources behind the work.",
    children: [
      {
        number: "1.1",
        title: "Purpose",
        detail:
          "What this SRS is for, who will use it, and why it is the authoritative requirements document.",
      },
      {
        number: "1.2",
        title: "Scope",
        detail:
          "The product, the problem, the primary users, and the explicit boundaries of this version.",
      },
      {
        number: "1.3",
        title: "Definitions, Acronyms, and Abbreviations",
        detail:
          "Use a two-column table for every term the panel may not know. Include role names and system-specific language.",
      },
      {
        number: "1.4",
        title: "References",
        detail:
          "Cite the sources used to justify the problem, the domain, and the technical approach. Use the citation style required by SCC.",
      },
      {
        number: "1.5",
        title: "Overview",
        detail:
          "A short map of the rest of the document: Overall Description, Specific Requirements, and Appendices.",
      },
    ],
  },
  {
    number: "2",
    title: "Overall Description",
    detail:
      "Explain the product context and the users before diving into individual requirements.",
    children: [
      {
        number: "2.1",
        title: "Product Perspective",
        detail:
          "Where the system sits in the current workflow, what it replaces, and a context diagram of external systems.",
      },
      {
        number: "2.2",
        title: "Product Functions",
        detail:
          "Summarize the major functions and the use-case map. Keep this high-level; details belong in Section 3.",
      },
      {
        number: "2.3",
        title: "User Characteristics",
        detail:
          "Every user class, what they need, their technical comfort, and what they are allowed to access.",
      },
      {
        number: "2.4",
        title: "Constraints",
        detail:
          "Technical, academic, legal, operational, and data constraints that shape the solution.",
      },
      {
        number: "2.5",
        title: "Assumptions and Dependencies",
        detail:
          "What must be true for the requirements to hold, and which external services or approvals the project depends on.",
      },
    ],
  },
  {
    number: "3",
    title: "Specific Requirements",
    detail:
      "The heart of the SRS: interfaces, functional requirements as use cases, performance, constraints, and quality attributes.",
    children: [
      {
        number: "3.1",
        title: "External Interface Requirements",
        detail:
          "Describe every boundary the system touches, including user, hardware, software, and communication interfaces.",
      },
      {
        number: "3.1.1",
        title: "User Interfaces",
        detail:
          "Screens, navigation, roles, accessibility, and the main user flows. Reference wireframes or prototypes.",
      },
      {
        number: "3.1.2",
        title: "Hardware Interfaces",
        detail:
          "Devices, sensors, printers, scanners, or network equipment the system depends on.",
      },
      {
        number: "3.1.3",
        title: "Software Interfaces",
        detail:
          "APIs, databases, libraries, and third-party services, including authentication and data exchanged.",
      },
      {
        number: "3.1.4",
        title: "Communications Interfaces",
        detail:
          "Protocols, formats, email/SMS gateways, network requirements, and failure behavior.",
      },
      {
        number: "3.2",
        title: "Functional Requirements (Use Cases)",
        detail:
          "One subsection per use case. Give every use case an actor, description, preconditions, main flow, alternate flows, postconditions, and business rules.",
      },
      {
        number: "3.3",
        title: "Performance Requirements",
        detail:
          "Response time, throughput, concurrency, and capacity targets. Make each one measurable and testable.",
      },
      {
        number: "3.4",
        title: "Design Constraints",
        detail:
          "Required stack, hosting, standards, compatibility, data retention, and academic policy constraints.",
      },
      {
        number: "3.5",
        title: "Software System Attributes",
        detail:
          "Reliability, availability, security, maintainability, portability, and usability requirements with acceptance measures.",
      },
      {
        number: "3.6",
        title: "Other Requirements",
        detail:
          "Anything required by the client, panel, or school that does not fit elsewhere, such as reports, backups, or audit trails.",
      },
    ],
  },
  {
    number: "4",
    title: "Appendices",
    detail:
      "Supporting evidence that would interrupt the main narrative: diagrams, data dictionary, prototypes, and references.",
    children: [
      {
        number: "4.1",
        title: "Use-case diagrams and supporting figures",
        detail: "Show actors and relationships, with captions and figure numbers.",
      },
      {
        number: "4.2",
        title: "Data dictionary and ERD",
        detail:
          "Define entities, fields, relationships, and constraints used by the requirements.",
      },
      {
        number: "4.3",
        title: "Prototypes and screenshots",
        detail:
          "Reference the user-interface requirements and the current design direction.",
      },
    ],
  },
];

export const sccSrsResponsibilities: Record<RoleId, string> = {
  "project-manager":
    "Owns scope, stakeholders, signatures, change history, and version control. Ensures the document matches the approved proposal.",
  developer:
    "Owns the use cases and technical requirements: interfaces, data, performance, constraints, and the appendix diagrams.",
  qa: "Reviews testability, measurable acceptance criteria, consistency, traceability, and non-functional coverage.",
};

export const sccSrsReviewers = [
  "Adviser — reviews the draft and recommends revisions.",
  "Panel Chairperson and Technical Panel Members — review and approve during the defense.",
  "Client — confirms that the requirements match the real workflow.",
  "Dean — accepts the final document for the College of Computing Studies.",
];

export const sccUseCaseFields = [
  {
    label: "Use Case Name",
    detail: "Match the function name used in Section 2.2 and the use-case diagram.",
  },
  {
    label: "Actor(s)",
    detail:
      "The primary actor and any supporting actors, using the exact role names from 2.3.",
  },
  {
    label: "Description",
    detail: "One paragraph: what the actor wants and what the system does.",
  },
  {
    label: "Preconditions",
    detail:
      "What must be true before the use case starts — signed in, record exists, role allowed.",
  },
  {
    label: "Main Flow",
    detail:
      "Numbered steps from trigger to success. One action per step; name the system response.",
  },
  {
    label: "Alternate Flows",
    detail:
      "Validation failures, permission errors, missing data, timeouts, and retries.",
  },
  {
    label: "Postconditions",
    detail:
      "What is true after success and after failure, including data written or notifications sent.",
  },
  {
    label: "Business Rules",
    detail:
      "Constraints the system enforces — duplicate checks, approval limits, allowed statuses.",
  },
];

export const sccSrsPanelQuestions = [
  "Show me the change history and explain why this is the current version.",
  "Walk me through one use case from actor to postcondition.",
  "Show a non-functional requirement and how you will verify it.",
  "Which external interfaces are required, and what happens when one fails?",
  "Where are the user characteristics and permissions defined?",
  "Which requirement is explicitly out of scope, and where is that stated?",
];

export const sccTimeline: SccTimelineMilestone[] = [
  {
    id: "scc-proposal",
    term: 1,
    timing: "Early",
    title: "Proposal and group setup",
    phase: "plan",
    focus:
      "Lock the problem, team roles, adviser, and scope before writing the SRS. The proposal is the input to the SRS, not a separate story.",
    deliverables: [
      "Approved proposal",
      "Signed client MOA",
      "Group roles and adviser",
      "Initial scope, users, and constraints",
    ],
    documents: ["Proposal", "SPMP", "MOA"],
    guideSlugs: [
      "choosing-a-problem-worth-solving",
      "scoping-to-an-mvp",
      "writing-a-proposal-that-gets-approved",
      "team-charter-and-roles",
    ],
    templateSlugs: ["capstone-proposal", "team-charter", "scc-ramstone-moa"],
    roleFocus: {
      pm: "Owns the proposal, scope, signatures, and group agreements.",
      developer: "Checks feasibility, interfaces, and technical constraints.",
      qa: "Reviews acceptance criteria and whether the scope can be tested.",
    },
  },
  {
    id: "scc-srs",
    term: 1,
    timing: "Early–Mid",
    title: "SRS v1 and requirements review",
    phase: "document",
    focus:
      "Turn the approved proposal into the SCC SRS: front matter, overall description, interface requirements, and use-case-driven functional requirements.",
    deliverables: [
      "SRS draft with SCC front matter",
      "Use-case specifications",
      "Definitions, acronyms, and references",
      "Signature page and change history",
      "RAMSTONE SRS template cross-check",
    ],
    documents: ["SRS"],
    guideSlugs: ["documentation-map", "writing-a-proposal-that-gets-approved"],
    templateSlugs: ["scc-srs", "scc-use-case", "scc-ramstone-srs"],
    roleFocus: {
      pm: "Owns scope, stakeholders, signatures, change history, and version control.",
      developer: "Writes use cases, interfaces, data, performance, and constraints.",
      qa: "Checks testability, measurable acceptance criteria, and consistency.",
    },
  },
  {
    id: "scc-sdd",
    term: 1,
    timing: "Mid–Late",
    title: "Design description and architecture review",
    phase: "document",
    focus:
      "Describe the architecture, data model, interfaces, and failure handling before the build accelerates. Keep the SDD traceable to the SRS.",
    deliverables: [
      "SDD draft",
      "Architecture diagram",
      "ERD or data dictionary",
      "Interface contracts",
      "RAMSTONE SDD template cross-check",
    ],
    documents: ["SDD", "RTM"],
    guideSlugs: ["architecture-101-for-capstones", "choosing-your-stack"],
    templateSlugs: ["sdd", "rtm", "scc-ramstone-sdd"],
    roleFocus: {
      pm: "Confirms the design stays in scope and the review date is protected.",
      developer:
        "Owns the architecture, components, interfaces, data, and design decisions.",
      qa: "Reviews failure modes, interface coverage, and design-to-test mapping.",
    },
  },
  {
    id: "scc-spmp",
    term: 1,
    timing: "Late",
    title: "Project management plan baseline",
    phase: "plan",
    focus:
      "Baseline the WBS, schedule, roles, risks, quality gates, communication, and change control before the second term starts.",
    deliverables: [
      "SPMP baseline",
      "Risk register",
      "Review calendar",
      "Change-control log",
      "RAMSTONE SPMP template cross-check",
    ],
    documents: ["SPMP", "Document control"],
    guideSlugs: ["team-charter-and-roles", "adviser-communication", "scoping-to-an-mvp"],
    templateSlugs: ["spmp", "document-control-log", "scc-ramstone-spmp"],
    roleFocus: {
      pm: "Owns the WBS, schedule, resources, risks, and change control.",
      developer: "Provides estimates, dependencies, and technical risks.",
      qa: "Owns the quality plan, metrics, and entry/exit criteria.",
    },
  },
  {
    id: "scc-build",
    term: 2,
    timing: "Early–Mid",
    title: "Core build and weekly demos",
    phase: "build",
    focus:
      "Ship the core flow, keep the main branch deployable, and demo the current build every week. Protect the demo path over the feature count.",
    deliverables: [
      "Working MVP",
      "Staging deployment",
      "Seed data",
      "Weekly demo and status update",
    ],
    documents: ["SDD", "RTM"],
    guideSlugs: [
      "git-and-github-for-teams",
      "deployment-and-demo-environments",
      "free-apis-and-cheap-hosting",
      "handling-free-riders",
    ],
    templateSlugs: ["test-plan", "rtm"],
    roleFocus: {
      pm: "Runs the weekly rhythm and protects the cut line.",
      developer: "Builds the core flows and keeps main deployable.",
      qa: "Tests critical paths and keeps defect evidence current.",
    },
  },
  {
    id: "scc-std",
    term: 2,
    timing: "Mid",
    title: "Test documentation and execution",
    phase: "build",
    focus:
      "Turn the SRS requirements into test cases, execute them, and record evidence. The STD should answer the question 'how do you know it works?'",
    deliverables: [
      "STD with test strategy",
      "Test cases and results",
      "Defect log",
      "Coverage and traceability report",
      "RAMSTONE STD template cross-check",
    ],
    documents: ["STD", "RTM", "SRS"],
    guideSlugs: ["documentation-map", "deployment-and-demo-environments"],
    templateSlugs: ["std", "rtm", "scc-ramstone-std"],
    roleFocus: {
      pm: "Tracks coverage and quality gates; approves the exit decision.",
      developer: "Writes unit/integration tests and fixes defects with evidence.",
      qa: "Owns the strategy, cases, execution, evidence, and summary.",
    },
  },
  {
    id: "scc-document",
    term: 2,
    timing: "Late",
    title: "Final document set and turnover",
    phase: "document",
    focus:
      "Update every document to its final version, reconcile the change history, and prepare the user manual and turnover notes.",
    deliverables: [
      "Final SRS, SDD, STD, and SPMP",
      "Executed Client MOA",
      "Updated change history",
      "User manual",
      "Turnover notes and known limitations",
    ],
    documents: ["SRS", "SDD", "STD", "SPMP", "MOA", "Document control"],
    guideSlugs: ["documentation-map", "adviser-communication"],
    templateSlugs: [
      "scc-srs",
      "document-control-log",
      "user-manual-outline",
      "scc-ramstone-srs",
      "scc-ramstone-sdd",
      "scc-ramstone-std",
      "scc-ramstone-spmp",
      "scc-ramstone-moa",
    ],
    roleFocus: {
      pm: "Owns the final document set, approvals, and turnover.",
      developer: "Updates the design, technical appendix, and limitations.",
      qa: "Finalizes coverage, evidence, and residual-risk statements.",
    },
  },
  {
    id: "scc-defend",
    term: 2,
    timing: "Finals",
    title: "Demo, defense, and revisions",
    phase: "defend",
    focus:
      "Rehearse the demo and deck, prepare the Q&A, and turn panel feedback into a dated revision plan.",
    deliverables: [
      "Defense deck",
      "Demo script and backup recording",
      "Panel Q&A bank",
      "Revision tracker",
    ],
    documents: ["Final set"],
    guideSlugs: ["demo-script-and-defense-deck", "panel-qa-bank"],
    templateSlugs: ["defense-deck-outline"],
    roleFocus: {
      pm: "Owns logistics, the revision tracker, and final sign-offs.",
      developer: "Explains the technical decisions and demo fallback.",
      qa: "Presents evidence, coverage, and residual risk.",
    },
  },
];
