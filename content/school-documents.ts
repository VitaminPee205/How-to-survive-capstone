import type { RoleId } from "@/lib/types";

export interface SchoolReferenceDocument {
  id: string;
  code: "MOA" | "SRS" | "SDD" | "SPMP" | "STD";
  title: string;
  subtitle: string;
  description: string;
  schoolId: "scc" | string;
  schoolName: string;
  shortSchoolName?: string;
  collegeOrDept: string;
  project: string;
  file: string;
  fileSize: string;
  pages: number;
  updated: string;
  documentDate?: string;
  term: 1 | 2;
  timing: string;
  owner: RoleId;
  relatedStandardSlug?: "srs" | "sdd" | "std" | "spmp";
  note?: string;
  highlights: string[];
}

export const sccReferenceDocuments: SchoolReferenceDocument[] = [
  {
    id: "scc-ramstone-moa",
    code: "MOA",
    title: "Memorandum of Agreement",
    subtitle: "Client-Developer Capstone Agreement",
    description:
      "The formal bilateral agreement between the project client and student development team establishing project scope, testing access, confidentiality, and mutual obligations.",
    schoolId: "scc",
    schoolName: "Saint Columban College",
    shortSchoolName: "SCC",
    collegeOrDept: "College of Computing Studies · BSIT",
    project: "RAMSTONE",
    file: "/reference/scc/ramstone-moa.pdf",
    fileSize: "244 KB",
    pages: 8,
    updated: "2026-10-25",
    documentDate: "AY 2025–2026",
    term: 1,
    timing: "Early (Capstone 1)",
    owner: "project-manager",
    highlights: [
      "Client business background, agreed project scope, and deliverables",
      "Confidentiality, intellectual property, and institutional data privacy terms",
      "Client participation in requirements validation and acceptance testing",
      "Formal signature sheet adhering to CCS capstone committee guidelines",
    ],
  },
  {
    id: "scc-ramstone-srs",
    code: "SRS",
    title: "Software Requirements Specification",
    subtitle: "BSIT Functional & System Requirements",
    description:
      "The core requirements specification adhering to the SCC CCS BSIT standard: cover and signature pages, revision history, use-case specifications, and ISO 25010 attributes.",
    schoolId: "scc",
    schoolName: "Saint Columban College",
    shortSchoolName: "SCC",
    collegeOrDept: "College of Computing Studies · BSIT",
    project: "RAMSTONE",
    file: "/reference/scc/ramstone-srs.pdf",
    fileSize: "3.68 MB",
    pages: 56,
    updated: "2026-12-26",
    documentDate: "AY 2025–2026",
    term: 1,
    timing: "Early–Mid (Capstone 1)",
    owner: "project-manager",
    relatedStandardSlug: "srs",
    highlights: [
      "Official CCS signature page and multi-version change history log",
      "Full use-case specifications with sunny/rainy flows and business rules",
      "Hardware, software, user, and communication interface contracts",
      "ISO 25010 software system quality attributes and acceptance criteria",
    ],
  },
  {
    id: "scc-ramstone-sdd",
    code: "SDD",
    title: "Software Design Description",
    subtitle: "System Architecture, Viewpoints & Data Design",
    description:
      "Comprehensive 117-page architectural reference detailing the multi-tier application architecture, relational database design, API interface specifications, and component models.",
    schoolId: "scc",
    schoolName: "Saint Columban College",
    shortSchoolName: "SCC",
    collegeOrDept: "College of Computing Studies · BSIT",
    project: "RAMSTONE",
    file: "/reference/scc/ramstone-sdd.pdf",
    fileSize: "13.1 MB",
    pages: 117,
    updated: "2026-12-26",
    documentDate: "AY 2025–2026",
    term: 1,
    timing: "Mid–Late (Capstone 1)",
    owner: "developer",
    relatedStandardSlug: "sdd",
    note: "Minor formatting note: The footer Roman numeral numbering has a section-break quirk starting around the Table of Contents (PDF pages 6–10 repeat 'v' and page 11 shows '10' before Section 1 begins at '1 of 106'). This cannot be cleanly fixed in Google Docs alone — export and fix the section breaks/page numbering in Microsoft Word if using it as a layout template.",
    highlights: [
      "Multi-tier client/server architecture views and system context diagrams",
      "Complete relational database schema, Entity Relationship Diagram (ERD), and constraints",
      "Internal and external API specifications, request/response models, and error states",
      "Role-based security controls, session management, and deployment topology",
    ],
  },
  {
    id: "scc-ramstone-spmp",
    code: "SPMP",
    title: "Software Project Management Plan",
    subtitle: "WBS, Milestone Schedule & Risk Control",
    description:
      "The project management baseline detailing the Work Breakdown Structure (WBS), project timeline, resource allocation matrix, risk register, and quality review gates.",
    schoolId: "scc",
    schoolName: "Saint Columban College",
    shortSchoolName: "SCC",
    collegeOrDept: "College of Computing Studies · BSIT",
    project: "RAMSTONE",
    file: "/reference/scc/ramstone-spmp.pdf",
    fileSize: "2.68 MB",
    pages: 61,
    updated: "2026-12-26",
    documentDate: "AY 2025–2026",
    term: 1,
    timing: "Late (Capstone 1)",
    owner: "project-manager",
    relatedStandardSlug: "spmp",
    highlights: [
      "Hierarchical Work Breakdown Structure (WBS) with clear deliverable ownership",
      "Capstone 1 & 2 milestone schedules, dependencies, and critical path analysis",
      "Risk management register with probability, impact assessment, and mitigation triggers",
      "Configuration management plan, audit trails, and quality review gates",
    ],
  },
  {
    id: "scc-ramstone-std",
    code: "STD",
    title: "Software Test Documentation",
    subtitle: "Test Strategy, Execution & Defect Evidence",
    description:
      "Extensive 84-page verification suite detailing testing strategies, entry and exit criteria, executed test cases, defect resolution logs, and requirement coverage matrices.",
    schoolId: "scc",
    schoolName: "Saint Columban College",
    shortSchoolName: "SCC",
    collegeOrDept: "College of Computing Studies · BSIT",
    project: "RAMSTONE",
    file: "/reference/scc/ramstone-std.pdf",
    fileSize: "2.41 MB",
    pages: 84,
    updated: "2026-12-26",
    documentDate: "AY 2025–2026",
    term: 2,
    timing: "Mid (Capstone 2)",
    owner: "qa",
    relatedStandardSlug: "std",
    highlights: [
      "Unit, integration, system, and user acceptance test (UAT) strategies",
      "Detailed test cases with explicit preconditions, steps, and expected outcomes",
      "Execution logs, actual result screenshots, and defect severity tracking",
      "Requirements traceability verifying test coverage against SRS specifications",
    ],
  },
];

export const allSchoolReferenceDocuments: SchoolReferenceDocument[] = [
  ...sccReferenceDocuments,
];

export function getSchoolDocuments(schoolId: string): SchoolReferenceDocument[] {
  return allSchoolReferenceDocuments.filter((doc) => doc.schoolId === schoolId);
}

export function getSchoolDocumentBySlug(id: string): SchoolReferenceDocument | undefined {
  return allSchoolReferenceDocuments.find((doc) => doc.id === id);
}

export function getSchoolDocumentByStandard(
  standardSlug: string,
  schoolId: string = "scc",
): SchoolReferenceDocument | undefined {
  return allSchoolReferenceDocuments.find(
    (doc) => doc.schoolId === schoolId && doc.relatedStandardSlug === standardSlug,
  );
}
