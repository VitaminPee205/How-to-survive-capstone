import { describe, expect, it } from "vitest";

import { calculateReadingTime, extractHeadings } from "@/lib/markdown";

describe("extractHeadings", () => {
  it("extracts h2 and h3 headings and ignores code fences", () => {
    const source = [
      "## First section",
      "",
      "### A nested point",
      "",
      "```md",
      "## Not a real heading",
      "```",
      "",
      "#### Too deep",
      "",
      "## Second section",
    ].join("\n");

    expect(extractHeadings(source)).toEqual([
      { id: "first-section", text: "First section", level: 2 },
      { id: "a-nested-point", text: "A nested point", level: 3 },
      { id: "second-section", text: "Second section", level: 2 },
    ]);
  });

  it("generates unique ids for duplicate headings", () => {
    const headings = extractHeadings("## Setup\n\n## Setup\n\n## Setup");

    expect(headings.map((heading) => heading.id)).toEqual([
      "setup",
      "setup-1",
      "setup-2",
    ]);
  });

  it("strips inline markdown before generating ids", () => {
    const headings = extractHeadings("## What **actually** matters");

    expect(headings[0]).toEqual({
      id: "what-actually-matters",
      text: "What actually matters",
      level: 2,
    });
  });
});

describe("calculateReadingTime", () => {
  it("always returns at least one minute", () => {
    expect(calculateReadingTime("Short note.")).toBe(1);
  });

  it("scales with the word count", () => {
    const source = Array.from({ length: 440 }, () => "word").join(" ");
    expect(calculateReadingTime(source)).toBe(2);
  });
});
