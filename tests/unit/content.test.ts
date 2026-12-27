import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import { describe, expect, it } from "vitest";

import { quizQuestions } from "@/content/quiz";
import { roadmapNodes } from "@/content/roadmap-data";
import { rolePlaybooks } from "@/content/roles";
import {
  sccFrontMatter,
  sccSrsSections,
  sccTermLabel,
  sccTimeline,
  sccTimelineTerms,
} from "@/content/scc";
import { standardsDocs } from "@/content/standards";
import { templateCategories, templates } from "@/content/templates";
import { calculateReadingTime, extractHeadings } from "@/lib/markdown";
import { guideFrontmatterSchema } from "@/lib/schemas";
import { PILLARS, ROLES } from "@/lib/types";

const guidesDirectory = path.join(process.cwd(), "content", "guides");
const guideFiles = fs
  .readdirSync(guidesDirectory)
  .filter((file) => file.endsWith(".mdx"));

interface ParsedGuide {
  slug: string;
  file: string;
  content: string;
  frontmatter: ReturnType<typeof guideFrontmatterSchema.parse>;
}

const guides: ParsedGuide[] = guideFiles.map((file) => {
  const raw = fs.readFileSync(path.join(guidesDirectory, file), "utf8");
  const { data, content } = matter(raw);
  const result = guideFrontmatterSchema.safeParse(data);

  if (!result.success) {
    throw new Error(`${file}: ${result.error.message}`);
  }

  return {
    slug: file.replace(/\.mdx$/, ""),
    file,
    content,
    frontmatter: result.data,
  };
});

describe("guide content", () => {
  it("loads at least twelve published guides", () => {
    expect(guides.length).toBeGreaterThanOrEqual(12);
  });

  it("has unique slugs", () => {
    const slugs = guides.map((guide) => guide.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has unique order values within each pillar", () => {
    const keys = guides.map(
      (guide) => `${guide.frontmatter.pillar}:${guide.frontmatter.order}`,
    );
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("covers every pillar", () => {
    for (const pillar of PILLARS) {
      expect(
        guides.filter((guide) => guide.frontmatter.pillar === pillar).length,
      ).toBeGreaterThanOrEqual(3);
    }
  });

  it("has at least three navigable sections per guide", () => {
    for (const guide of guides) {
      expect(extractHeadings(guide.content).length, guide.slug).toBeGreaterThanOrEqual(3);
      expect(calculateReadingTime(guide.content), guide.slug).toBeGreaterThan(0);
    }
  });

  it("only links to internal paths that exist", () => {
    const internalPaths = new Set([
      "/",
      "/guides",
      "/diagrams",
      "/diagrams/class-diagram",
      "/roadmap",
      "/standards",
      "/standards/traceability",
      "/roles",
      "/templates",
      "/quiz",
      "/faq",
      "/glossary",
      "/about",
      "/scc",
      "/scc/srs",
      "/scc/timeline",
      ...guides.map((guide) => `/guides/${guide.slug}`),
      ...standardsDocs.map((doc) => `/standards/${doc.slug}`),
      ...rolePlaybooks.map((role) => `/roles/${role.slug}`),
    ]);
    const linkPattern = /\]\((\/[^)#\s]+)/g;

    for (const guide of guides) {
      for (const match of guide.content.matchAll(linkPattern)) {
        expect(internalPaths.has(match[1]), `${guide.slug} links to ${match[1]}`).toBe(
          true,
        );
      }
    }
  });

  it("points every quiz question at a real guide", () => {
    const slugs = new Set(guides.map((guide) => guide.slug));
    for (const question of quizQuestions) {
      expect(slugs.has(question.guideSlug), question.id).toBe(true);
    }
  });

  it("keeps the featured set small and representative", () => {
    const featured = guides.filter((guide) => guide.frontmatter.featured);
    expect(featured).toHaveLength(4);
    expect(new Set(featured.map((guide) => guide.frontmatter.pillar)).size).toBe(4);
  });

  it("does not publish draft guides by accident", () => {
    for (const guide of guides) {
      expect(guide.frontmatter.draft, guide.slug).toBe(false);
    }
  });
});

describe("standards track", () => {
  it("defines the four core documents with unique slugs", () => {
    expect(standardsDocs).toHaveLength(4);
    const slugs = standardsDocs.map((doc) => doc.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.sort()).toEqual(["sdd", "spmp", "srs", "std"]);
  });

  it("gives every document a complete, reviewable structure", () => {
    for (const doc of standardsDocs) {
      expect(doc.sections.length, doc.slug).toBeGreaterThanOrEqual(6);
      expect(Object.keys(doc.responsibilities).sort(), doc.slug).toEqual([
        "developer",
        "project-manager",
        "qa",
      ]);
      expect(doc.reviewGate.entry.length, doc.slug).toBeGreaterThan(0);
      expect(doc.reviewGate.exit.length, doc.slug).toBeGreaterThan(0);
      expect(doc.panelQuestions.length, doc.slug).toBeGreaterThanOrEqual(4);
    }
  });

  it("ships a template and points to real guides for every document", () => {
    const guideSlugs = new Set(guides.map((guide) => guide.slug));
    const templateFiles = new Set(templates.map((template) => template.file));

    for (const doc of standardsDocs) {
      const relativePath = doc.template.replace(/^\//, "");
      expect(
        fs.existsSync(path.join(process.cwd(), "public", relativePath)),
        doc.template,
      ).toBe(true);
      expect(templateFiles.has(doc.template), doc.template).toBe(true);

      for (const guideSlug of doc.relatedGuides) {
        expect(guideSlugs.has(guideSlug), `${doc.slug} -> ${guideSlug}`).toBe(true);
      }
    }
  });
});

describe("role playbooks", () => {
  it("covers the three roles with unique slugs", () => {
    expect([...rolePlaybooks.map((role) => role.slug)].sort()).toEqual([...ROLES].sort());
  });

  it("references real standards documents and covers every phase", () => {
    const standardSlugs = new Set(standardsDocs.map((doc) => doc.slug));
    const phases = new Set<string>();

    for (const role of rolePlaybooks) {
      for (const touchpoint of role.standards) {
        expect(
          touchpoint.docSlug === "traceability" || standardSlugs.has(touchpoint.docSlug),
          `${role.slug} -> ${touchpoint.docSlug}`,
        ).toBe(true);
      }

      for (const focus of role.phaseFocus) {
        phases.add(focus.phase);
      }

      expect(role.owns.length, role.slug).toBeGreaterThan(0);
      expect(role.weeklyRhythm.length, role.slug).toBeGreaterThan(0);
      expect(role.handoffs.length, role.slug).toBeGreaterThan(0);
      expect(role.redFlags.length, role.slug).toBeGreaterThan(0);
    }

    expect(phases.size).toBe(4);
  });
});

describe("SCC IT edition", () => {
  it("defines the SCC SRS front matter and section skeleton", () => {
    expect(sccFrontMatter.map((item) => item.title)).toEqual([
      "Cover page",
      "Signature page",
      "Change history",
      "Preface",
      "Table of contents",
      "List of figures and tables",
    ]);

    expect(sccSrsSections.map((section) => section.number)).toEqual(["1", "2", "3", "4"]);

    const specificRequirements = sccSrsSections.find((section) => section.number === "3");
    expect(specificRequirements?.children?.map((child) => child.number)).toEqual(
      expect.arrayContaining([
        "3.1",
        "3.1.1",
        "3.1.2",
        "3.1.3",
        "3.1.4",
        "3.2",
        "3.3",
        "3.4",
        "3.5",
        "3.6",
      ]),
    );
  });

  it("has a traceable SCC timeline with real guide and template references", () => {
    expect(sccTimeline).toHaveLength(9);
    expect(new Set(sccTimeline.map((milestone) => milestone.id)).size).toBe(
      sccTimeline.length,
    );

    const guideSlugs = new Set(guides.map((guide) => guide.slug));
    const templateSlugs = new Set(templates.map((template) => template.slug));

    for (const milestone of sccTimeline) {
      expect([1, 2]).toContain(milestone.term);
      expect(milestone.documents.length, milestone.id).toBeGreaterThan(0);
      expect(milestone.deliverables.length, milestone.id).toBeGreaterThan(0);

      for (const guideSlug of milestone.guideSlugs) {
        expect(guideSlugs.has(guideSlug), `${milestone.id} -> ${guideSlug}`).toBe(true);
      }

      for (const templateSlug of milestone.templateSlugs) {
        expect(
          templateSlugs.has(templateSlug),
          `${milestone.id} -> ${templateSlug}`,
        ).toBe(true);
      }
    }
  });

  it("gives every SCC milestone a scheduled academic term", () => {
    for (const milestone of sccTimeline) {
      const term = sccTimelineTerms[milestone.term];

      expect(term.academicYear, milestone.id).toMatch(/^\d{4}.\d{4}$/);
      expect(term.yearLevel.length, milestone.id).toBeGreaterThan(0);
      expect(term.semester.length, milestone.id).toBeGreaterThan(0);
      expect(milestone.timing.length, milestone.id).toBeGreaterThan(0);
      expect(sccTermLabel(milestone.term)).toContain(term.academicYear);
    }
  });

  it("ships the RAMSTONE PDF document set", () => {
    for (const slug of [
      "scc-ramstone-moa",
      "scc-ramstone-srs",
      "scc-ramstone-sdd",
      "scc-ramstone-spmp",
      "scc-ramstone-std",
    ]) {
      expect(
        templates.some((template) => template.slug === slug),
        slug,
      ).toBe(true);
    }
  });
});

describe("template downloads", () => {
  it("ships a file for every template card", () => {
    for (const template of templates) {
      const filePath = path.join(process.cwd(), "public", template.file);
      expect(fs.existsSync(filePath), template.file).toBe(true);
    }
  });

  it("uses a known category for every template", () => {
    const categories = new Set<string>(templateCategories);
    for (const template of templates) {
      expect(categories.has(template.category), template.slug).toBe(true);
    }
  });

  it("ships PDF downloads only", () => {
    for (const template of templates) {
      expect(template.format, template.slug).toBe("PDF");
      expect(template.file.endsWith(".pdf"), template.file).toBe(true);
      expect(template.updated, template.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }

    expect(fs.existsSync(path.join(process.cwd(), "public", "templates"))).toBe(false);
  });
});

describe("interactive roadmap nodes", () => {
  it("defines unique node IDs and checklist item IDs", () => {
    const nodeIds = roadmapNodes.map((node) => node.id);
    expect(new Set(nodeIds).size).toBe(nodeIds.length);

    const checklistIds = roadmapNodes.flatMap((node) =>
      node.checklist.map((item) => item.id),
    );
    expect(new Set(checklistIds).size).toBe(checklistIds.length);
  });

  it("links every roadmap shape to real guides, standards, and template files", () => {
    const guideSlugs = new Set(guides.map((guide) => guide.slug));
    const standardSlugs = new Set([
      ...standardsDocs.map((doc) => doc.slug),
      "traceability",
    ]);

    for (const node of roadmapNodes) {
      expect(node.checklist.length, node.id).toBeGreaterThan(0);
      expect(node.deliverables.length, node.id).toBeGreaterThan(0);

      for (const guide of node.guides) {
        expect(guideSlugs.has(guide.slug), `${node.id} -> ${guide.slug}`).toBe(true);
      }

      for (const std of node.standards ?? []) {
        expect(standardSlugs.has(std.slug), `${node.id} -> ${std.slug}`).toBe(true);
      }

      for (const tmpl of node.templates ?? []) {
        const relativePath = tmpl.file.replace(/^\//, "");
        expect(
          fs.existsSync(path.join(process.cwd(), "public", relativePath)),
          `${node.id} -> ${tmpl.file}`,
        ).toBe(true);
      }
    }
  });
});
