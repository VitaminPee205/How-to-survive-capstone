import type { TemplateMeta } from "@/lib/types";

export const templateCategories = ["SCC"] as const;

export const templates: TemplateMeta[] = [
  {
    slug: "scc-ramstone-moa",
    title: "RAMSTONE — MOA",
    description:
      "8-page client-developer agreement example for the RAMSTONE capstone at Saint Columban College (CCS BSIT).",
    file: "/reference/scc/ramstone-moa.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-srs",
    title: "RAMSTONE — SRS",
    description:
      "42-page SRS example following the SCC CCS BSIT standard, with cover, signature sheet, change history, and use cases.",
    file: "/reference/scc/ramstone-srs.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-sdd",
    title: "RAMSTONE — SDD",
    description:
      "135-page SDD example featuring multi-tier diagrams, relational schemas, ERD, and API contracts.",
    file: "/reference/scc/ramstone-sdd.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-spmp",
    title: "RAMSTONE — SPMP",
    description:
      "57-page SPMP example containing the WBS, schedule, risk register, and quality review gates.",
    file: "/reference/scc/ramstone-spmp.pdf",
    format: "PDF",
    category: "SCC",
  },
  {
    slug: "scc-ramstone-std",
    title: "RAMSTONE — STD",
    description:
      "122-page STD example with test strategies, execution logs, defect tracking, and traceability evidence.",
    file: "/reference/scc/ramstone-std.pdf",
    format: "PDF",
    category: "SCC",
  },
];

export const templatesByCategory = templateCategories.map((category) => ({
  category,
  items: templates.filter((template) => template.category === category),
}));
