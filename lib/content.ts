import "server-only";

import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";

import { rolePlaybooks } from "@/content/roles";
import { sccFrontMatter, sccSrsSections, sccTimeline } from "@/content/scc";
import { sccReferenceDocuments } from "@/content/school-documents";
import { standardsDocs } from "@/content/standards";
import { calculateReadingTime, extractHeadings } from "@/lib/markdown";
import { guideFrontmatterSchema } from "@/lib/schemas";
import type { Guide, GuideSummary, Phase, Pillar, SearchEntry } from "@/lib/types";

const guidesDirectory = path.join(process.cwd(), "content", "guides");
const phaseOrder: Record<Phase, number> = {
  plan: 1,
  build: 2,
  document: 3,
  defend: 4,
};

let cachedGuides: Guide[] | null = null;

export function getAllGuides(): Guide[] {
  if (cachedGuides) return cachedGuides;

  if (!fs.existsSync(guidesDirectory)) {
    cachedGuides = [];
    return cachedGuides;
  }

  const files = fs
    .readdirSync(guidesDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .sort();

  const seenOrder = new Map<string, string>();
  const guides = files.map((file) => {
    const filePath = path.join(guidesDirectory, file);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const parsed = guideFrontmatterSchema.safeParse(data);

    if (!parsed.success) {
      throw new Error(
        `[content] Invalid frontmatter in content/guides/${file}:\n${parsed.error.message}`,
      );
    }

    const orderKey = `${parsed.data.pillar}:${parsed.data.order}`;
    const existing = seenOrder.get(orderKey);
    if (existing) {
      throw new Error(
        `[content] Duplicate order ${parsed.data.order} for pillar "${parsed.data.pillar}" in ${existing} and ${file}.`,
      );
    }
    seenOrder.set(orderKey, file);

    const slug = file.replace(/\.mdx$/, "");

    return {
      ...parsed.data,
      slug,
      content: content.trim(),
      readingTime: calculateReadingTime(content),
      headings: extractHeadings(content),
    } satisfies Guide;
  });

  cachedGuides = guides
    .filter((guide) => !guide.draft)
    .sort((a, b) => {
      if (phaseOrder[a.phase] !== phaseOrder[b.phase]) {
        return phaseOrder[a.phase] - phaseOrder[b.phase];
      }
      if (a.pillar !== b.pillar) return a.pillar.localeCompare(b.pillar);
      return a.order - b.order;
    });

  return cachedGuides;
}

export function getGuideBySlug(slug: string) {
  return getAllGuides().find((guide) => guide.slug === slug);
}

export function getGuidesByPhase(phase: Phase) {
  return getAllGuides().filter((guide) => guide.phase === phase);
}

export function getGuidesByPillar(pillar: Pillar) {
  return getAllGuides().filter((guide) => guide.pillar === pillar);
}

export function getFeaturedGuides() {
  return getAllGuides().filter((guide) => guide.featured);
}

export function getRelatedGuides(guide: Guide, limit = 3) {
  const others = getAllGuides().filter((item) => item.slug !== guide.slug);

  return others
    .map((item) => {
      let score = 0;
      if (item.pillar === guide.pillar) score += 3;
      if (item.phase === guide.phase) score += 2;
      score += item.tags.filter((tag) => guide.tags.includes(tag)).length;
      return { item, score };
    })
    .sort((a, b) => b.score - a.score || a.item.order - b.item.order)
    .slice(0, limit)
    .map(({ item }) => item);
}

export function getGuideNeighbors(slug: string) {
  const guides = getAllGuides();
  const index = guides.findIndex((guide) => guide.slug === slug);

  return {
    previous: index > 0 ? guides[index - 1] : undefined,
    next: index >= 0 && index < guides.length - 1 ? guides[index + 1] : undefined,
  };
}

export function toGuideSummary(guide: Guide): GuideSummary {
  return {
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    pillar: guide.pillar,
    phase: guide.phase,
    order: guide.order,
    updated: guide.updated,
    tags: guide.tags,
    featured: guide.featured,
    draft: guide.draft,
    readingTime: guide.readingTime,
  };
}

export function getSearchIndex(): SearchEntry[] {
  const guides: SearchEntry[] = getAllGuides().map((guide) => ({
    slug: guide.slug,
    href: `/guides/${guide.slug}`,
    kind: "guide",
    title: guide.title,
    description: guide.description,
    pillar: guide.pillar,
    phase: guide.phase,
    tags: guide.tags,
    headings: guide.headings.map((heading) => heading.text),
  }));

  const diagrams: SearchEntry[] = [
    {
      slug: "use-case-diagram",
      href: "/diagrams",
      kind: "diagram",
      title: "Use Case Diagram Reference",
      description:
        "How to make a UML use case diagram: actors, use cases, system boundaries, include and extend, a sample SVG, and a defense checklist.",
      tags: [
        "diagram",
        "UML",
        "use case",
        "class diagram",
        "sequence diagram",
        "activity diagram",
        "collaboration diagram",
        "actor",
        "include",
        "extend",
        "system boundary",
      ],
      headings: [
        "What it is for",
        "Notation",
        "How to make one",
        "Finalize the use case",
        "References and further reading",
        "Defense-ready checklist",
        "The next four diagrams",
      ],
    },
    {
      slug: "class-diagram",
      href: "/diagrams/class-diagram",
      kind: "diagram",
      title: "Class Diagram Reference",
      description:
        "How to make a UML class diagram for a capstone: choose per-use-case or system-wide scope, derive classes from use cases, model attributes, operations, relationships, multiplicities, a sample SVG, and a defense checklist.",
      tags: [
        "diagram",
        "UML",
        "class diagram",
        "class",
        "attribute",
        "operation",
        "association",
        "multiplicity",
        "aggregation",
        "composition",
        "generalization",
        "dependency",
        "use case realization",
        "domain model",
        "SDD",
      ],
      headings: [
        "What it is for",
        "The class diagram your instructor actually asked for",
        "Sample diagram",
        "Notation",
        "How to make one",
        "From use cases to classes",
        "Defense-ready checklist",
        "Common mistakes",
        "References",
      ],
    },
    {
      slug: "sequence-diagram",
      href: "/diagrams/sequence-diagram",
      kind: "diagram",
      title: "Sequence Diagram Reference",
      description:
        "How to make a UML sequence diagram for a capstone SDD: lifelines, activation bars, synchronous calls, return messages, alt/loop fragments, a sample SVG, and a defense checklist.",
      tags: [
        "diagram",
        "UML",
        "sequence diagram",
        "lifeline",
        "activation bar",
        "combined fragment",
        "alt",
        "message",
        "SDD",
      ],
      headings: [
        "Sequence diagram specimen",
        "Notation & drawing steps",
        "Defense-ready checklist",
        "Common mistakes",
      ],
    },
  ];

  const standards: SearchEntry[] = standardsDocs.map((doc) => ({
    slug: doc.slug,
    href: `/standards/${doc.slug}`,
    kind: "standard",
    title: doc.name,
    description: doc.purpose,
    tags: doc.tags,
    headings: doc.sections.map((section) => section.title),
  }));

  const roles: SearchEntry[] = rolePlaybooks.map((role) => ({
    slug: role.slug,
    href: `/roles/${role.slug}`,
    kind: "role",
    title: role.name,
    description: role.mission,
    tags: ["role", role.short],
    headings: role.owns,
  }));

  const scc: SearchEntry[] = [
    {
      slug: "scc",
      href: "/scc",
      kind: "scc",
      title: "SCC IT Edition",
      description:
        "The Saint Columban College BSIT capstone edition: SCC SRS structure, use-case requirements, and a configurable timeline filter.",
      tags: ["SCC", "BSIT", "Saint Columban", "College of Computing Studies"],
      headings: ["SCC IT SRS", "Timeline filter", "SCC templates", "What changes"],
    },
    {
      slug: "scc-srs",
      href: "/scc/srs",
      kind: "scc",
      title: "SCC IT Software Requirements Specification",
      description:
        "The SCC BSIT SRS structure: cover, signature page, change history, preface, Introduction, Overall Description, use cases, and appendices.",
      tags: ["SCC", "SRS", "BSIT", "use cases", "requirements"],
      headings: [
        ...sccFrontMatter.map((item) => item.title),
        ...sccSrsSections.map((section) => section.title),
      ],
    },
    {
      slug: "scc-timeline",
      href: "/scc/timeline",
      kind: "scc",
      title: "SCC IT Capstone Timeline",
      description:
        "Filter the SCC IT capstone milestones by term and document, with deliverables, role focus, guides, and templates.",
      tags: ["SCC", "timeline", "BSIT", "capstone", "milestones"],
      headings: sccTimeline.map((milestone) => milestone.title),
    },
  ];

  const sccDocs: SearchEntry[] = sccReferenceDocuments.map((doc) => ({
    slug: doc.id,
    href: doc.file,
    kind: "scc",
    title: `${doc.project} — ${doc.code} template: ${doc.title}`,
    description: doc.description,
    tags: [
      "SCC",
      "RAMSTONE",
      doc.code,
      doc.title,
      doc.owner,
      "Saint Columban College",
      "BSIT",
      "template",
      "reference",
    ],
    headings: [doc.subtitle, ...doc.highlights],
  }));

  return [...guides, ...diagrams, ...standards, ...roles, ...scc, ...sccDocs];
}

export function getGuideStats() {
  const guides = getAllGuides();
  return {
    guides: guides.length,
    minutes: guides.reduce((total, guide) => total + guide.readingTime, 0),
  };
}
