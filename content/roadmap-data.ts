import type { Phase, RoleId } from "@/lib/types";

export type SemesterStage =
  "sem1-title" | "sem1-proposal" | "sem2-build-final" | "culmination-festival";

export interface RoadmapChecklistItem {
  id: string;
  label: string;
}

export interface RoadmapGuideRef {
  slug: string;
  title: string;
  readingTime: number;
}

export interface RoadmapStandardRef {
  slug: string;
  code: string;
  name: string;
}

export interface RoadmapTemplateRef {
  slug: string;
  title: string;
  file: string;
}

export interface RoadmapNodeData {
  id: string;
  title: string;
  subtitle: string;
  semester: 1 | 2 | "festival";
  semesterLabel: string;
  stage: SemesterStage;
  stageLabel: string;
  phase: Phase;
  track: "pm" | "dev" | "qa" | "all";
  role: RoleId;
  isGate?: boolean;
  isDefense?: boolean;
  defenseNumber?: 1 | 2 | 3;
  isFestival?: boolean;
  gateLabel?: string;
  level: number;
  position: "main" | "branch-left" | "branch-right";
  description: string;
  whyItMatters: string;
  panelTrap: string;
  checklist: RoadmapChecklistItem[];
  deliverables: string[];
  guides: RoadmapGuideRef[];
  standards?: RoadmapStandardRef[];
  templates?: RoadmapTemplateRef[];
  relatedRoleSlug: RoleId;
}

export const roadmapNodes: RoadmapNodeData[] = [
  // =========================================================================
  // SEMESTER 1 (CAPSTONE 1): TRACK 1 — TOWARD DEFENSE 1 (TITLE DEFENSE)
  // =========================================================================
  {
    id: "mindset-and-problem",
    title: "Problem Worth Solving",
    subtitle: "Real client pain vs. toy idea",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-title",
    stageLabel: "1st Sem · Title Defense Track",
    phase: "plan",
    track: "all",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    level: 1,
    position: "main",
    description:
      "Turn a vague topic into a verified, scoped problem statement with genuine business or community need before writing a line of code.",
    whyItMatters:
      "Panels reject proposals that build solutions nobody asked for. Demonstrating user interviews or a real client is the strongest start for Title Defense.",
    panelTrap:
      "Saying 'we wanted to make an app for students' without showing survey data, operational bottlenecks, or existing workflow flaws.",
    checklist: [
      { id: "c1", label: "Conducted initial user interview or client problem interview" },
      { id: "c2", label: "Wrote a 1-paragraph problem statement with quantifiable pain" },
      {
        id: "c3",
        label: "Checked existing commercial alternatives and noted your differentiation",
      },
    ],
    deliverables: ["Problem Statement", "Preliminary Feasibility Check"],
    guides: [
      {
        slug: "what-capstone-actually-is",
        title: "What Capstone Actually Is",
        readingTime: 8,
      },
      {
        slug: "choosing-a-problem-worth-solving",
        title: "Choosing a Problem Worth Solving",
        readingTime: 12,
      },
    ],
  },
  {
    id: "team-charter-and-roles",
    title: "Team Charter & Roles",
    subtitle: "PM, Dev, and QA explicit ownership",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-title",
    stageLabel: "1st Sem · Title Defense Track",
    phase: "plan",
    track: "pm",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    level: 2,
    position: "branch-left",
    description:
      "Define who owns what, establish team working agreements, and define free-rider consequences before conflict starts.",
    whyItMatters:
      "Unassigned ownership leads to free-riders, missed deadlines, and unformatted documents thrown together the night before defense.",
    panelTrap:
      "Saying 'we all worked on everything together'. Panels want to know who is responsible when a specific section fails.",
    checklist: [
      {
        id: "c4",
        label: "Assigned explicit roles: Project Manager, Lead Developer, QA Engineer",
      },
      { id: "c5", label: "Agreed on weekly standup cadence and communication channels" },
      { id: "c6", label: "Drafted free-rider escalation policy signed by all members" },
    ],
    deliverables: ["Signed Team Charter", "Role Allocation Matrix"],
    guides: [
      {
        slug: "team-charter-and-roles",
        title: "Team Charter and Roles",
        readingTime: 10,
      },
      { slug: "handling-free-riders", title: "Handling Free-Riders", readingTime: 9 },
    ],
  },
  {
    id: "client-moa-agreement",
    title: "Client Agreement & MOA",
    subtitle: "Data access & bilateral commitment",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-title",
    stageLabel: "1st Sem · Title Defense Track",
    phase: "plan",
    track: "pm",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    level: 2,
    position: "branch-right",
    description:
      "Execute a formal bilateral Memorandum of Agreement (MOA) with your client establishing project scope, testing access, and data privacy.",
    whyItMatters:
      "Without an MOA, clients frequently revoke access, refuse to test the software, or disavow the project during Capstone 2 defense.",
    panelTrap:
      "Presenting a system for an organization with no signed permission to process their internal data or interview their staff.",
    checklist: [
      { id: "c7", label: "Identified client primary contact and decision-maker" },
      { id: "c8", label: "Reviewed data privacy, confidentiality, and IP clauses" },
      { id: "c9", label: "Executed formal bilateral MOA with institutional signatures" },
    ],
    deliverables: ["Executed Client MOA Document"],
    guides: [
      {
        slug: "documentation-map",
        title: "The Capstone Documentation Map",
        readingTime: 12,
      },
    ],
    templates: [
      {
        slug: "scc-ramstone-moa",
        title: "RAMSTONE — MOA (8-page PDF)",
        file: "/reference/scc/ramstone-moa.pdf",
      },
    ],
  },
  {
    id: "defense-1-title-defense",
    title: "1st Sem Defense 1: Title & Concept",
    subtitle: "Gate 1: Committee title approval & problem verification",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-title",
    stageLabel: "1st Sem · Title Defense Track",
    phase: "plan",
    track: "all",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    isGate: true,
    isDefense: true,
    defenseNumber: 1,
    gateLabel: "1st Sem · Defense 1 (Title Defense)",
    level: 3,
    position: "main",
    description:
      "Defend the proposed project title, problem background, client partnership, and initial scope in front of the capstone panel to secure Title Approval.",
    whyItMatters:
      "This is your official license to proceed. A sharp title defense locks in the approved project scope and assigns your official committee adviser.",
    panelTrap:
      "Proposing an overly broad title ('AI-Powered Campus Management System') that cannot realistically be delivered within two semesters.",
    checklist: [
      { id: "c10", label: "Prepared Title Proposal manuscript with problem background" },
      { id: "c11", label: "Executed Client MOA or Client Consent confirmation" },
      {
        id: "c12",
        label: "Secured signed Committee Title Approval / Pre-Approval Sheet",
      },
    ],
    deliverables: [
      "Approved Title Proposal Manuscript",
      "Signed Capstone Committee Pre-Approval",
    ],
    guides: [
      {
        slug: "writing-a-proposal-that-gets-approved",
        title: "Writing a Proposal That Gets Approved",
        readingTime: 14,
      },
      { slug: "adviser-communication", title: "Adviser Communication", readingTime: 11 },
    ],
  },

  // =========================================================================
  // SEMESTER 1 (CAPSTONE 1): TRACK 2 — TOWARD DEFENSE 2 (PROPOSAL DEFENSE)
  // =========================================================================
  {
    id: "srs-requirements-engineering",
    title: "Requirements Spec (SRS)",
    subtitle: "ISO/IEC/IEEE 29148 Standard",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-proposal",
    stageLabel: "1st Sem · Proposal Defense Track",
    phase: "build",
    track: "pm",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    level: 4,
    position: "main",
    description:
      "Document every functional and non-functional requirement with unique IDs, sunny/rainy paths, and testable acceptance criteria.",
    whyItMatters:
      "The SRS is your binding contract for Proposal Defense. If a feature isn't in the SRS, the panel cannot demand it; if it is in the SRS, you must deliver it.",
    panelTrap:
      "Using subjective adjectives ('system must be fast and easy to use') instead of measurable ISO 25010 targets ('response within 500ms at 50 concurrent users').",
    checklist: [
      { id: "c13", label: "Every requirement has a persistent unique ID (REQ-01..n)" },
      {
        id: "c14",
        label: "Defined user roles and Role-Based Access Control (RBAC) matrix",
      },
      { id: "c15", label: "Specified ISO 25010 non-functional quality attributes" },
    ],
    deliverables: ["Complete SRS Document", "Change History Log"],
    guides: [
      {
        slug: "how-to-write-an-srs-and-use-cases",
        title: "How to Write an SRS and Use Cases",
        readingTime: 15,
      },
    ],
    standards: [
      { slug: "srs", code: "SRS", name: "Software Requirements Specification" },
    ],
    templates: [
      {
        slug: "scc-ramstone-srs",
        title: "RAMSTONE — SRS (42-page PDF)",
        file: "/reference/scc/ramstone-srs.pdf",
      },
    ],
  },
  {
    id: "master-use-case-diagram",
    title: "Master Use Case Diagram",
    subtitle: "System boundary & include/extend",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-proposal",
    stageLabel: "1st Sem · Proposal Defense Track",
    phase: "build",
    track: "pm",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    level: 5,
    position: "branch-left",
    description:
      "Diagram the entire system boundary, human actors, external APIs, and dependencies with correct UML 2.5 <<include>> and <<extend>> notation.",
    whyItMatters:
      "Proposal defense panelists routinely probe arrow direction. Over 70% of groups fail this question by pointing <<extend>> towards the extension instead of the base.",
    panelTrap:
      "Drawing CRUD explosion (separate ovals for Add, Edit, Delete, View) instead of grouped operations; drawing lines between two actors.",
    checklist: [
      {
        id: "c16",
        label: "Drawn system boundary rectangle with actors strictly outside",
      },
      { id: "c17", label: "Used <<include>> with arrow pointing Base -> Included" },
      {
        id: "c18",
        label:
          "Used <<extend>> with arrow pointing Extension -> Base and explicit condition note",
      },
    ],
    deliverables: [
      "Figure 2: Master Use Case Diagram",
      "Section 3.2 Use Case Specifications",
    ],
    guides: [
      {
        slug: "how-to-write-an-srs-and-use-cases",
        title: "How to Write an SRS and Use Cases",
        readingTime: 15,
      },
    ],
    standards: [
      { slug: "srs", code: "SRS", name: "Master Use Case Diagram Specimen & Tutorial" },
    ],
  },
  {
    id: "system-architecture-sdd",
    title: "System Architecture (SDD)",
    subtitle: "IEEE 1016 views & component design",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-proposal",
    stageLabel: "1st Sem · Proposal Defense Track",
    phase: "build",
    track: "dev",
    role: "developer",
    relatedRoleSlug: "developer",
    level: 5,
    position: "branch-right",
    description:
      "Design multi-tier client/server architecture, component boundaries, external interface protocols, and security topologies.",
    whyItMatters:
      "Architectural decisions govern maintainability. A panelist will ask 'what happens if your third-party API fails?'—your SDD must have the answer.",
    panelTrap:
      "Describing your tech stack as a list of libraries without showing how data flows between client, server, and storage.",
    checklist: [
      {
        id: "c19",
        label: "Defined system context and 3-tier / multi-tier architecture diagram",
      },
      {
        id: "c20",
        label: "Documented API endpoints, request/response models, and error statuses",
      },
      {
        id: "c21",
        label: "Designed session management, authentication tokens, and CORS policies",
      },
    ],
    deliverables: [
      "Software Design Description (SDD)",
      "UML Component & Sequence Diagrams",
    ],
    guides: [
      {
        slug: "architecture-101-for-capstones",
        title: "Architecture 101 for Capstones",
        readingTime: 14,
      },
      { slug: "choosing-your-stack", title: "Choosing Your Stack", readingTime: 11 },
    ],
    standards: [{ slug: "sdd", code: "SDD", name: "Software Design Description" }],
    templates: [
      {
        slug: "scc-ramstone-sdd",
        title: "RAMSTONE — SDD (135-page PDF)",
        file: "/reference/scc/ramstone-sdd.pdf",
      },
    ],
  },
  {
    id: "database-design-erd",
    title: "Database Design & ERD",
    subtitle: "3NF relational schema & indexes",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-proposal",
    stageLabel: "1st Sem · Proposal Defense Track",
    phase: "build",
    track: "dev",
    role: "developer",
    relatedRoleSlug: "developer",
    level: 6,
    position: "branch-right",
    description:
      "Construct a normalized Entity Relationship Diagram (ERD), table dictionary, referential integrity constraints, and migration scripts.",
    whyItMatters:
      "Flawed schemas cause cascading application rewrites. Normalizing to 3NF prevents redundant data anomalies and query performance bottlenecks.",
    panelTrap:
      "Storing comma-separated IDs in a single column; missing primary keys; circular foreign key dependencies.",
    checklist: [
      { id: "c22", label: "Designed normalized ERD (Crow's foot notation) up to 3NF" },
      {
        id: "c23",
        label:
          "Created database migration scripts with foreign keys and unique constraints",
      },
      { id: "c24", label: "Added indexes on high-frequency lookup columns" },
    ],
    deliverables: [
      "Complete ERD Diagram",
      "Data Dictionary Table",
      "SQL Migration Scripts",
    ],
    guides: [
      {
        slug: "architecture-101-for-capstones",
        title: "Architecture 101 for Capstones",
        readingTime: 14,
      },
    ],
    standards: [{ slug: "sdd", code: "SDD", name: "Database Design Viewpoint" }],
  },
  {
    id: "scoping-mvp-and-spmp",
    title: "Scoping to an MVP & SPMP",
    subtitle: "IEEE 1058 WBS, milestones & cut line",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-proposal",
    stageLabel: "1st Sem · Proposal Defense Track",
    phase: "build",
    track: "pm",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    level: 6,
    position: "branch-left",
    description:
      "Draw an explicit cut line between 'Must-Have MVP' and 'Nice-to-Have'. Define the Work Breakdown Structure (WBS) and risk register.",
    whyItMatters:
      "Most capstones fail from scope creep. A firm cut line protects your delivery date and gives the committee clear expectations.",
    panelTrap:
      "Showing a Gantt chart that has all tasks finishing on the exact day of defense with zero contingency buffer.",
    checklist: [
      {
        id: "c25",
        label: "Defined hierarchical Work Breakdown Structure (WBS) by deliverable",
      },
      { id: "c26", label: "Drew explicit MVP cut line approved by adviser" },
      {
        id: "c27",
        label: "Built risk register with probability, impact, and mitigation triggers",
      },
    ],
    deliverables: [
      "Software Project Management Plan (SPMP)",
      "Gantt Milestone Schedule",
      "Risk Register",
    ],
    guides: [{ slug: "scoping-to-an-mvp", title: "Scoping to an MVP", readingTime: 12 }],
    standards: [{ slug: "spmp", code: "SPMP", name: "Software Project Management Plan" }],
    templates: [
      {
        slug: "scc-ramstone-spmp",
        title: "RAMSTONE — SPMP (57-page PDF)",
        file: "/reference/scc/ramstone-spmp.pdf",
      },
    ],
  },
  {
    id: "defense-2-proposal-defense",
    title: "1st Sem Defense 2: Proposal Defense",
    subtitle: "Gate 2: Full proposal, SRS, SDD & SPMP clearance",
    semester: 1,
    semesterLabel: "1st Semester (Capstone 1)",
    stage: "sem1-proposal",
    stageLabel: "1st Sem · Proposal Defense Track",
    phase: "build",
    track: "all",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    isGate: true,
    isDefense: true,
    defenseNumber: 2,
    gateLabel: "1st Sem · Defense 2 (Proposal Defense)",
    level: 7,
    position: "main",
    description:
      "Defend your complete Capstone 1 manuscript: problem background, related literature, complete SRS specifications, SDD architectural viewpoints, and SPMP WBS schedule.",
    whyItMatters:
      "Passing Proposal Defense is the prerequisite to enroll in Capstone 2. The committee signs off on the exact system blueprint your team is permitted to build.",
    panelTrap:
      "Inconsistencies between documents: an entity present in the database ERD that is missing from the SRS use case specifications.",
    checklist: [
      {
        id: "c28",
        label: "Completed full proposal manuscript (Chapters 1-3) with citations",
      },
      {
        id: "c29",
        label: "Synchronized SRS functional requirements with SDD database schemas",
      },
      {
        id: "c30",
        label:
          "Secured committee clearance to proceed to Capstone 2 (Build & Implementation)",
      },
    ],
    deliverables: [
      "Baselined Proposal Document (Chapters 1-3)",
      "Signed Proposal Defense Verdict Sheet",
      "Capstone 2 Development Clearance",
    ],
    guides: [
      {
        slug: "writing-a-proposal-that-gets-approved",
        title: "Writing a Proposal That Gets Approved",
        readingTime: 14,
      },
      {
        slug: "documentation-map",
        title: "The Capstone Documentation Map",
        readingTime: 12,
      },
    ],
  },

  // =========================================================================
  // SEMESTER 2 (CAPSTONE 2): BUILD, VERIFICATION & FINAL DEFENSE (DEFENSE 3)
  // =========================================================================
  {
    id: "git-cicd-and-development",
    title: "Core Build & Git Workflow",
    subtitle: "Trunk-based development & automated CI",
    semester: 2,
    semesterLabel: "2nd Semester (Capstone 2)",
    stage: "sem2-build-final",
    stageLabel: "2nd Sem · Build & Final Defense Track",
    phase: "build",
    track: "dev",
    role: "developer",
    relatedRoleSlug: "developer",
    level: 8,
    position: "main",
    description:
      "Enforce short-lived feature branches, pull request reviews, automated CI checks, and atomic commits that prove genuine team contribution.",
    whyItMatters:
      "Panels inspect GitHub commit logs to verify individual contributions. Solo mega-commits right before defense trigger academic dishonesty inquiries.",
    panelTrap:
      "A repository where only one member has commits while others claim they 'coded together over Discord'.",
    checklist: [
      { id: "c31", label: "Set up GitHub repository with protected main branch" },
      {
        id: "c32",
        label: "Configured automated CI pipeline for linting, type-checking, and tests",
      },
      { id: "c33", label: "Enforced branch-per-feature and code review before merging" },
    ],
    deliverables: [
      "Active GitHub Repository",
      "Passing CI/CD Build Logs",
      "Pull Request Audit Trail",
    ],
    guides: [
      {
        slug: "git-and-github-for-teams",
        title: "Git and GitHub for Teams",
        readingTime: 13,
      },
      { slug: "handling-free-riders", title: "Handling Free-Riders", readingTime: 9 },
    ],
  },
  {
    id: "deployment-and-staging",
    title: "Deployment & Staging Environment",
    subtitle: "Public cloud hosting & seeded demo accounts",
    semester: 2,
    semesterLabel: "2nd Semester (Capstone 2)",
    stage: "sem2-build-final",
    stageLabel: "2nd Sem · Build & Final Defense Track",
    phase: "build",
    track: "dev",
    role: "developer",
    relatedRoleSlug: "developer",
    level: 9,
    position: "branch-right",
    description:
      "Deploy the application to accessible cloud hosting (Vercel, Supabase, Render) and seed realistic sample data for defense demonstration.",
    whyItMatters:
      "Saying 'it works on my laptop' gets zero sympathy from the panel. Having a publicly reachable URL proves deployment readiness.",
    panelTrap:
      "Empty tables or raw dummy text ('test 123', 'asdf') during the defense demo. Panels need to see believable real-world entities.",
    checklist: [
      { id: "c34", label: "Deployed public staging environment on HTTPS" },
      { id: "c35", label: "Configured environment variables safely in cloud secrets" },
      {
        id: "c36",
        label: "Seeded database with realistic mock data across all user roles",
      },
    ],
    deliverables: ["Live Staging URL", "Database Seed Scripts"],
    guides: [
      {
        slug: "deployment-and-demo-environments",
        title: "Deployment and Demo Environments",
        readingTime: 10,
      },
      {
        slug: "free-apis-and-cheap-hosting",
        title: "Free APIs and Cheap Hosting",
        readingTime: 12,
      },
    ],
  },
  {
    id: "software-test-documentation-std",
    title: "Test Documentation (STD)",
    subtitle: "IEEE 829 strategy, test cases & defect log",
    semester: 2,
    semesterLabel: "2nd Semester (Capstone 2)",
    stage: "sem2-build-final",
    stageLabel: "2nd Sem · Build & Final Defense Track",
    phase: "document",
    track: "qa",
    role: "qa",
    relatedRoleSlug: "qa",
    level: 9,
    position: "branch-left",
    description:
      "Document test strategies (unit, integration, system, UAT), execute structured test cases (TC-01..n), and record defect resolution evidence.",
    whyItMatters:
      "The STD answers the critical panel question: 'How do you know it works?' Without structured test cases and screenshots, claims are unsubstantiated.",
    panelTrap:
      "Showing 100% pass rates on first attempt with zero logged defects. Real software always has defects that were caught and resolved.",
    checklist: [
      {
        id: "c37",
        label:
          "Drafted test strategy covering functional, security, and edge-case testing",
      },
      {
        id: "c38",
        label:
          "Authored formal test cases with preconditions, steps, and expected outputs",
      },
      {
        id: "c39",
        label: "Maintained active Defect Log with severity and resolution evidence",
      },
    ],
    deliverables: [
      "Software Test Documentation (STD)",
      "Test Execution Logs",
      "Defect Resolution Register",
    ],
    guides: [
      {
        slug: "documentation-map",
        title: "The Capstone Documentation Map",
        readingTime: 12,
      },
    ],
    standards: [{ slug: "std", code: "STD", name: "Software Test Documentation" }],
    templates: [
      {
        slug: "scc-ramstone-std",
        title: "RAMSTONE — STD (122-page PDF)",
        file: "/reference/scc/ramstone-std.pdf",
      },
    ],
  },
  {
    id: "traceability-matrix-rtm",
    title: "Traceability Matrix (RTM)",
    subtitle: "Req -> Use Case -> Component -> Test Case",
    semester: 2,
    semesterLabel: "2nd Semester (Capstone 2)",
    stage: "sem2-build-final",
    stageLabel: "2nd Sem · Build & Final Defense Track",
    phase: "document",
    track: "qa",
    role: "qa",
    relatedRoleSlug: "qa",
    level: 10,
    position: "branch-left",
    description:
      "Build a bi-directional matrix connecting every SRS Requirement ID to its Use Case ID, SDD Component, and STD Test Case ID.",
    whyItMatters:
      "The RTM proves complete verification coverage. It instantly demonstrates that no requirement was forgotten or left untested.",
    panelTrap:
      "Having requirements in the SRS that have no matching test case in the STD, or having test cases that test unlisted features.",
    checklist: [
      { id: "c40", label: "Mapped every REQ-xx to corresponding UC-xx" },
      { id: "c41", label: "Mapped every REQ-xx to component / API endpoint" },
      { id: "c42", label: "Mapped every REQ-xx to verification Test Case ID (TC-xx)" },
    ],
    deliverables: ["Requirements Traceability Matrix (RTM Table)"],
    guides: [
      {
        slug: "documentation-map",
        title: "The Capstone Documentation Map",
        readingTime: 12,
      },
      {
        slug: "how-to-write-an-srs-and-use-cases",
        title: "How to Write an SRS and Use Cases",
        readingTime: 15,
      },
    ],
    standards: [
      { slug: "traceability", code: "RTM", name: "Traceability Matrix Specification" },
    ],
  },
  {
    id: "user-manual-and-turnover",
    title: "User Manual & Client UAT",
    subtitle: "Client sign-off & operational manual",
    semester: 2,
    semesterLabel: "2nd Semester (Capstone 2)",
    stage: "sem2-build-final",
    stageLabel: "2nd Sem · Build & Final Defense Track",
    phase: "document",
    track: "qa",
    role: "qa",
    relatedRoleSlug: "qa",
    level: 10,
    position: "branch-right",
    description:
      "Conduct User Acceptance Testing (UAT) with actual client stakeholders, collect evaluation rubrics, and author the illustrated user guide.",
    whyItMatters:
      "Panels require proof that the client can actually operate the system independently without calling the student developer.",
    panelTrap:
      "Providing a technical documentation paper instead of an end-user guide with step-by-step screenshots.",
    checklist: [
      {
        id: "c43",
        label: "Executed UAT sessions with actual end-users and client staff",
      },
      { id: "c44", label: "Collected signed client evaluation and acceptance sheets" },
      { id: "c45", label: "Wrote illustrated User Manual with screenshots and FAQ" },
    ],
    deliverables: ["User Manual Document", "Signed Client Acceptance / UAT Form"],
    guides: [
      {
        slug: "documentation-map",
        title: "The Capstone Documentation Map",
        readingTime: 12,
      },
    ],
  },
  {
    id: "demo-script-and-video-backup",
    title: "Demo Script & Video Backup",
    subtitle: "10-minute rehearsed walkthrough",
    semester: 2,
    semesterLabel: "2nd Semester (Capstone 2)",
    stage: "sem2-build-final",
    stageLabel: "2nd Sem · Build & Final Defense Track",
    phase: "defend",
    track: "all",
    role: "developer",
    relatedRoleSlug: "developer",
    level: 11,
    position: "branch-left",
    description:
      "Script the live demo second-by-second across primary sunny paths, and record a high-resolution offline video backup in case of network outages.",
    whyItMatters:
      "Campus WiFi and third-party APIs fail during defense presentations. Having a pre-recorded backup video turns a catastrophe into a seamless presentation.",
    panelTrap:
      "Spending 6 minutes of a 10-minute demo typing long registration forms live on screen instead of clicking through pre-seeded accounts.",
    checklist: [
      {
        id: "c46",
        label:
          "Scripted a crisp 8-10 minute demonstration walking through primary user goals",
      },
      {
        id: "c47",
        label:
          "Prepared separate browser profiles logged into each role (Admin, User, Staff)",
      },
      {
        id: "c48",
        label:
          "Recorded a full 1080p backup demo video stored locally on offline flash drives",
      },
    ],
    deliverables: ["Timed Demo Script", "Offline Video Backup MP4"],
    guides: [
      {
        slug: "demo-script-and-defense-deck",
        title: "Demo Script and Defense Deck",
        readingTime: 13,
      },
    ],
  },
  {
    id: "defense-deck-and-rehearsal",
    title: "Defense Deck & Rubric Dry-Run",
    subtitle: "Slide deck tailored to panel scoring",
    semester: 2,
    semesterLabel: "2nd Semester (Capstone 2)",
    stage: "sem2-build-final",
    stageLabel: "2nd Sem · Build & Final Defense Track",
    phase: "defend",
    track: "all",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    level: 11,
    position: "branch-right",
    description:
      "Build a presentation slide deck structured exactly according to the committee grading rubric, and conduct timed dry-runs with your adviser.",
    whyItMatters:
      "Panelists score you against specific rubric categories. Structuring slides to answer those exact points makes it effortless for them to award high marks.",
    panelTrap:
      "Having 40 text-heavy slides and running out of time before reaching the system demo and test results.",
    checklist: [
      {
        id: "c49",
        label: "Mapped slide headings directly to the school's defense grading criteria",
      },
      {
        id: "c50",
        label: "Limited slides to 15-18 clean visual slides with diagram callouts",
      },
      {
        id: "c51",
        label: "Conducted at least 2 full timed dry-runs with timer and mock questions",
      },
    ],
    deliverables: ["Defense Presentation Slide Deck", "Dry-Run Feedback Notes"],
    guides: [
      {
        slug: "demo-script-and-defense-deck",
        title: "Demo Script and Defense Deck",
        readingTime: 13,
      },
      { slug: "adviser-communication", title: "Adviser Communication", readingTime: 11 },
    ],
  },
  {
    id: "defense-3-final-defense",
    title: "2nd Sem Defense 3: Final System Defense",
    subtitle: "Gate 3: Live demo, complete Chapters 1-5 & panel verdict",
    semester: 2,
    semesterLabel: "2nd Semester (Capstone 2)",
    stage: "sem2-build-final",
    stageLabel: "2nd Sem · Build & Final Defense Track",
    phase: "defend",
    track: "all",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    isGate: true,
    isDefense: true,
    defenseNumber: 3,
    gateLabel: "2nd Sem · Defense 3 (Final Defense)",
    level: 12,
    position: "main",
    description:
      "Defend the fully operational software system, verified test results, and final manuscript Chapters 1-5 under rigorous panel interrogation.",
    whyItMatters:
      "The definitive academic defense. Successfully proving that your software fulfills all SRS requirements with verified STD test cases earns your passing capstone verdict.",
    panelTrap:
      "Guessing answers or arguing with panel members instead of saying 'That is an excellent observation; we tested that under TC-14 and noted it in Chapter 5 recommendations.'",
    checklist: [
      { id: "c52", label: "Executed live sunny/rainy path system demo without crashing" },
      { id: "c53", label: "Presented STD test cases and RTM verification evidence" },
      {
        id: "c54",
        label: "Logged all panel defense remarks and secured official defense verdict",
      },
    ],
    deliverables: [
      "Final Defense Manuscript (Chapters 1-5)",
      "Executed Live Demo Walkthrough",
      "Official Final Defense Verdict Sheet",
    ],
    guides: [
      { slug: "panel-qa-bank", title: "The Panel Q&A Bank", readingTime: 15 },
      {
        slug: "demo-script-and-defense-deck",
        title: "Demo Script and Defense Deck",
        readingTime: 13,
      },
    ],
  },

  // =========================================================================
  // POST-DEFENSE CULMINATION: REVISIONS, TURNOVER & THE RESEARCH FESTIVAL
  // =========================================================================
  {
    id: "manuscript-revisions-and-hardbound",
    title: "Revisions Clearance & Hardbound",
    subtitle: "Change history reconciliation & panel sign-off",
    semester: "festival",
    semesterLabel: "Post-Defense Culmination",
    stage: "culmination-festival",
    stageLabel: "Post-Defense · Festival & Turnover",
    phase: "document",
    track: "all",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    level: 13,
    position: "main",
    description:
      "Address every specific revision requested by panel members during the final defense, secure adviser/dean sign-offs, and print the official hardbound books.",
    whyItMatters:
      "Passing defense is conditional until the Revision Clearance Sheet is signed. Completing document control logs ensures smooth institutional turnover.",
    panelTrap:
      "Ignoring minor panel revisions or failing to update the Change History Log with the exact page numbers where corrections were made.",
    checklist: [
      { id: "c55", label: "Reconciled Change History Log addressing every panel remark" },
      {
        id: "c56",
        label: "Secured signed Revision Clearance from all 3 defense panellists",
      },
      {
        id: "c57",
        label: "Submitted compiled hardbound manuscripts and turnover media (CD/USB)",
      },
    ],
    deliverables: [
      "Signed Revision Clearance Sheet",
      "Compiled Hardbound Capstone Books",
      "Turnover Archive USB/CD",
    ],
    guides: [
      {
        slug: "documentation-map",
        title: "The Capstone Documentation Map",
        readingTime: 12,
      },
    ],
  },
  {
    id: "research-festival-and-expo",
    title: "The Research Festival & Expo",
    subtitle: "Grand culmination: Poster, booth demo, public showcase & awards",
    semester: "festival",
    semesterLabel: "Post-Defense Culmination",
    stage: "culmination-festival",
    stageLabel: "Post-Defense · Festival & Turnover",
    phase: "defend",
    track: "all",
    role: "project-manager",
    relatedRoleSlug: "project-manager",
    isGate: true,
    isFestival: true,
    gateLabel: "🏆 Research Festival",
    level: 14,
    position: "main",
    description:
      "Showcase your completed software capstone at the university Research Festival / Capstone Colloquium. Present your research poster, host live demo booths for attendees, compete for awards, and celebrate your graduation milestone!",
    whyItMatters:
      "The Research Festival transforms academic documentation into public recognition, community impact, and career portfolio evidence. You showcase your solution to industry evaluators and fellow students.",
    panelTrap:
      "Showing an unpolished booth without a clear elevator pitch or failing to prepare a visual poster that summarizes the problem, tech stack, and test results in under 60 seconds.",
    checklist: [
      {
        id: "c58",
        label:
          "Designed and printed academic research poster (IMRAD format: Problem, Method, Results)",
      },
      {
        id: "c59",
        label:
          "Configured interactive live demo booth with test devices and QR code access",
      },
      {
        id: "c60",
        label:
          "Delivered 2-minute pitch to visiting judges, industry evaluators, and beneficiaries",
      },
      {
        id: "c61",
        label: "Completed formal institutional turnover certificate with client",
      },
    ],
    deliverables: [
      "Large-Format Research Poster",
      "Interactive Demo Booth Display",
      "Formal Client Turnover Certificate",
      "Research Festival Participation & Awards",
    ],
    guides: [
      {
        slug: "what-capstone-actually-is",
        title: "What Capstone Actually Is",
        readingTime: 8,
      },
      {
        slug: "demo-script-and-defense-deck",
        title: "Demo Script and Defense Deck",
        readingTime: 13,
      },
    ],
  },
];
