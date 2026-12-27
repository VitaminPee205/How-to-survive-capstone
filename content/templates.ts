import type { TemplateMeta } from "@/lib/types";

export const templateCategories = ["SCC"] as const;

export const templates: TemplateMeta[] = [
  {
    slug: "scc-ramstone-moa",
    code: "MOA",
    title: "RAMSTONE — MOA",
    description:
      "8-page client-developer agreement example for the RAMSTONE capstone at Saint Columban College (CCS BSIT).",
    file: "/reference/scc/ramstone-moa.pdf",
    format: "PDF",
    category: "SCC",
    updated: "2026-10-25",
    guideSlug: "documentation-map",
    secondaryGuideSlug: "writing-a-proposal-that-gets-approved",
  },
  {
    slug: "scc-ramstone-srs",
    code: "SRS",
    title: "RAMSTONE — SRS",
    description:
      "56-page SRS example following the SCC CCS BSIT standard, with cover, signature sheet, change history, and use cases.",
    file: "/reference/scc/ramstone-srs.pdf",
    format: "PDF",
    category: "SCC",
    updated: "2026-12-26",
    guideSlug: "how-to-write-an-srs-and-use-cases",
    standardSlug: "srs",
    schoolGuideUrl: "/scc/srs",
  },
  {
    slug: "scc-ramstone-sdd",
    code: "SDD",
    title: "RAMSTONE — SDD",
    description:
      "117-page SDD example featuring multi-tier diagrams, relational schemas, ERD, and API contracts.",
    file: "/reference/scc/ramstone-sdd.pdf",
    format: "PDF",
    category: "SCC",
    updated: "2026-12-26",
    guideSlug: "architecture-101-for-capstones",
    secondaryGuideSlug: "choosing-your-stack",
    standardSlug: "sdd",
  },
  {
    slug: "scc-ramstone-spmp",
    code: "SPMP",
    title: "RAMSTONE — SPMP",
    description:
      "61-page SPMP example containing the WBS, schedule, risk register, and quality review gates.",
    file: "/reference/scc/ramstone-spmp.pdf",
    format: "PDF",
    category: "SCC",
    updated: "2026-12-26",
    guideSlug: "scoping-to-an-mvp",
    secondaryGuideSlug: "adviser-communication",
    standardSlug: "spmp",
  },
  {
    slug: "scc-ramstone-std",
    code: "STD",
    title: "RAMSTONE — STD",
    description:
      "84-page STD example with test strategies, execution logs, defect tracking, and traceability evidence.",
    file: "/reference/scc/ramstone-std.pdf",
    format: "PDF",
    category: "SCC",
    updated: "2026-12-26",
    guideSlug: "demo-script-and-defense-deck",
    secondaryGuideSlug: "documentation-map",
    standardSlug: "std",
  },
];

export const templatesByCategory = templateCategories.map((category) => ({
  category,
  items: templates.filter((template) => template.category === category),
}));
