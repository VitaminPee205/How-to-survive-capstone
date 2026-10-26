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

export const sccUseCaseDiagramGuide = {
  referenceUrl: "https://www.geeksforgeeks.org/system-design/use-case-diagram/",
  referenceTitle: "GeeksforGeeks System Design — Use Case Diagram",
  summary:
    "A Use Case Diagram captures the dynamic, behavioral view of your system. It illustrates the system boundary, external actors, and the functional operations they perform without exposing internal implementation details.",
  elements: [
    {
      name: "Actors (Primary & Secondary)",
      notation: "Stick figure (human) or labelled box (external system)",
      description:
        "External entities interacting with the system. Primary actors initiate interactions to achieve a specific goal (e.g., Student, Cashier). Secondary/supporting actors provide services or receive outputs (e.g., Payment Gateway API, SMS Service, Cloud Database).",
      rule: "Actors MUST always stay OUTSIDE the system boundary rectangle.",
    },
    {
      name: "Use Cases",
      notation: "Horizontal oval with active verb + noun",
      description:
        "A distinct, high-level business service or functional capability that provides measurable value to an actor (e.g., 'Enroll Course', 'Process Refund', 'Generate Grade Slip').",
      rule: "Name the highest-level feature the actor completes, not the minimum action. Use 'Manage Products', not 'Display Product'; the individual CRUD steps belong inside that one use case.",
    },
    {
      name: "System Boundary (Subject)",
      notation: "Large rectangle containing use cases with system name at top",
      description:
        "Defines the exact operational scope of the application. Everything inside is within your capstone scope; everything outside is the external environment.",
      rule: "Only use cases go inside. Never put actors, databases, or third-party servers inside the boundary box.",
    },
    {
      name: "Association",
      notation: "Solid line connecting Actor to Use Case",
      description:
        "Shows direct communication between an actor and a use case. Can be undirected or have an arrowhead showing who triggers the action.",
      rule: "Do not connect use cases to use cases with plain association lines; use <<include>> or <<extend>> instead.",
    },
    {
      name: "<<include>> (Mandatory Dependency)",
      notation:
        "Dashed arrow with <<include>> label: Base Use Case ──► Included Use Case",
      description:
        "Represents mandatory shared behavior. The base use case CANNOT successfully complete without the included use case executing.",
      rule: "Direction of arrow points FROM Base TO Included (e.g., 'Checkout Cart' ──► 'Authenticate User').",
    },
    {
      name: "<<extend>> (Optional / Conditional Behavior)",
      notation:
        "Dashed arrow with <<extend>> label: Extending Use Case ──► Base Use Case",
      description:
        "Adds optional or conditional behavior at designated extension points only when specific criteria are met. The base use case can finish on its own without the extension.",
      rule: "Direction of arrow points FROM Extension TO Base (e.g., 'Apply Promo Coupon' ──► 'Process Payment'). This is the #1 question panels use to test UML comprehension.",
    },
    {
      name: "Generalization (Inheritance)",
      notation: "Solid line with a closed hollow triangular arrowhead pointing to parent",
      description:
        "Indicates specialized variants of an actor or use case that inherit behavior from a generalized parent (e.g., 'Administrator' specializes 'System User').",
      rule: "Child actors inherit all use case associations of the parent actor.",
    },
  ],
};

export const sccUseCaseChangeRippleEffect = {
  law: "The Traceability Ripple Law: A single use case is the foundational contract for your entire capstone. Any change to a use case triggers an unavoidable cascade across all subsequent documents, architecture models, database schemas, test cases, and code.",
  cascadeStages: [
    {
      step: 1,
      doc: "SRS (Requirements)",
      impact:
        "Updating a use case immediately changes Section 2.2 (Product Functions), Section 3.2 (sunny and rainy paths, preconditions, postconditions, and business rules), Section 3.1 (interfaces), and Appendix 4.1 (Use Case Diagram).",
      owner: "Project Manager & Developer",
    },
    {
      step: 2,
      doc: "SDD (Architecture & Design)",
      impact:
        "Architecture components must be updated. Database ERD tables, foreign keys, columns, and constraints shift. API contracts, request/response schemas, and sequence/activity diagrams must be rewritten.",
      owner: "Developer",
    },
    {
      step: 3,
      doc: "SPMP (Project Management)",
      impact:
        "The Work Breakdown Structure (WBS) shifts. Sprint schedules and Gantt chart milestones must be re-baselined. The risk register must log scope changes, new dependencies, or schedule slippage.",
      owner: "Project Manager",
    },
    {
      step: 4,
      doc: "STD (Software Testing)",
      impact:
        "Every altered or new flow requires brand-new test cases (positive, negative, security, boundary). Previous test execution evidence becomes invalid; QA must re-run scripts and capture fresh screenshot logs.",
      owner: "System QA",
    },
    {
      step: 5,
      doc: "RTM (Requirements Traceability)",
      impact:
        "The entire traceability thread from Requirement ID ──► Design Component ──► Source Code ──► Test Case breaks until updated. Panel cross-referencing will flag unlinked requirements as an audit failure.",
      owner: "System QA & PM",
    },
    {
      step: 6,
      doc: "Change History & Client MOA",
      impact:
        "Every change must be documented in the SRS Change History (Table 1: Date, Reason, Suggested By, Version). If business scope changes, a formal client addendum or consultation sign-off is required.",
      owner: "Project Manager",
    },
  ],
};

export const sccUseCaseFields = [
  {
    label: "Use Case Name",
    detail:
      "Name the highest-level feature the actor completes — “Manage Products”, not “Display Product”. Match the name used in Section 2.2 and the use-case diagram.",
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
  "In your Use Case Diagram, why is this relationship modeled as <<extend>> rather than <<include>>?",
  "If this use case changes right now, which parts of your SDD architecture, database ERD, and STD test cases must change?",
  "Show a non-functional requirement and how you will verify it.",
  "Which external interfaces are required, and what happens when one fails?",
  "Where are the user characteristics and permissions defined?",
  "Which requirement is explicitly out of scope, and where is that stated?",
];

export const sccTimeline: SccTimelineMilestone[] = [
  {
    id: "scc-title-hearing",
    term: 1,
    timing: "Early",
    title: "Title hearing",
    phase: "plan",
    focus:
      "Present two to three candidate titles and the system behind each. The panel checks whether the title is specific, innovative, aligned with a real client problem, and buildable within the capstone timeline. Expect revisions; the approved working title moves into the title proposal defense.",
    deliverables: [
      "2–3 candidate titles with a one-sentence innovation claim",
      "Problem, primary user, and scope summary for each title",
      "Client lead and access notes (SCC office or external client)",
      "Panel feedback and approved working title",
      "Title revision log",
      "Group roles and adviser",
    ],
    documents: ["Proposal"],
    guideSlugs: [
      "choosing-a-problem-worth-solving",
      "writing-a-proposal-that-gets-approved",
    ],
    templateSlugs: [],
    roleFocus: {
      pm: "Presents the title options, innovation claim, and group plan; records the panel's required revisions.",
      developer:
        "Confirms the title matches the system the team can actually build, including data, integrations, and demo scope.",
      qa: "Checks that the title's claims can be measured, demonstrated, and tested during the defense.",
    },
  },
  {
    id: "scc-proposal",
    term: 1,
    timing: "Early–Mid",
    title: "Title proposal defense",
    phase: "plan",
    focus:
      "Defend the approved title as a full proposal: problem, innovation, objectives, scope, methodology, timeline, and client commitment. The panel approves the proposal or returns it with required revisions before the SRS proceeds.",
    deliverables: [
      "Approved proposal",
      "Innovation claim and approved final title",
      "Proposal defense presentation and panel response",
      "Confirmed client (SCC office or external) and signed MOA",
      "Group roles and adviser",
      "Initial scope, users, and constraints",
    ],
    documents: ["Proposal", "SPMP", "MOA"],
    guideSlugs: [
      "choosing-a-problem-worth-solving",
      "scoping-to-an-mvp",
      "writing-a-proposal-that-gets-approved",
      "choosing-an-sdlc-model",
      "team-charter-and-roles",
    ],
    templateSlugs: ["scc-ramstone-moa"],
    roleFocus: {
      pm: "Owns the proposal defense, scope, signatures, and group agreements.",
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
    templateSlugs: ["scc-ramstone-srs"],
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
    templateSlugs: ["scc-ramstone-sdd"],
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
    guideSlugs: [
      "team-charter-and-roles",
      "adviser-communication",
      "scoping-to-an-mvp",
      "choosing-an-sdlc-model",
    ],
    templateSlugs: ["scc-ramstone-spmp"],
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
    templateSlugs: [],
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
    templateSlugs: ["scc-ramstone-std"],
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
      "Update every document to its final version, compile the manuscript, reconcile the change history, and prepare the user manual and turnover notes.",
    deliverables: [
      "Final SRS, SDD, STD, and SPMP",
      "Compiled capstone manuscript (final paper)",
      "Executed Client MOA",
      "Updated change history",
      "User manual",
      "Turnover notes and known limitations",
    ],
    documents: ["SRS", "SDD", "STD", "SPMP", "MOA", "Document control", "Manuscript"],
    guideSlugs: ["documentation-map", "adviser-communication"],
    templateSlugs: [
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
    title: "Final defense and research festival",
    phase: "defend",
    focus:
      "Defend the finished system and manuscript before the research festival: demo the core flow, walk through the SRS → STD evidence, answer panel questions, and turn feedback into a dated revision plan. The approved final manuscript and presentation then go to the research festival.",
    deliverables: [
      "Defense deck",
      "Final manuscript for submission",
      "Demo script and backup recording",
      "Panel Q&A bank",
      "Revision tracker",
      "Research festival presentation",
    ],
    documents: ["Manuscript", "Final set"],
    guideSlugs: ["demo-script-and-defense-deck", "panel-qa-bank"],
    templateSlugs: [],
    roleFocus: {
      pm: "Owns logistics, the revision tracker, and final sign-offs.",
      developer: "Explains the technical decisions and demo fallback.",
      qa: "Presents evidence, coverage, and residual risk.",
    },
  },
];
