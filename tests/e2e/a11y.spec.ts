import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { seedSchool } from "./seed-school";

test.describe.configure({ timeout: 120_000 });

test.beforeEach(async ({ page }) => {
  await seedSchool(page);
});

const routes = [
  "/",
  "/guides",
  "/guides/what-capstone-actually-is",
  "/guides/free-apis-and-cheap-hosting",
  "/diagrams",
  "/diagrams/class-diagram",
  "/diagrams/sequence-diagram",
  "/roadmap",
  "/standards",
  "/standards/srs",
  "/standards/traceability",
  "/roles",
  "/roles/project-manager",
  "/roles/developer",
  "/roles/qa",
  "/scc",
  "/scc/srs",
  "/scc/timeline",
  "/login",
  "/register",
  "/account",
  "/quiz",
  "/templates",
  "/faq",
  "/glossary",
  "/about",
  "/privacy",
];

test("key pages have no serious accessibility violations", async ({ page }) => {
  const issues: Array<{ route: string; id: string; impact: string | null }> = [];

  for (const route of routes) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    for (const violation of results.violations) {
      if (violation.impact === "serious" || violation.impact === "critical") {
        issues.push({
          route,
          id: violation.id,
          impact: violation.impact,
        });
      }
    }
  }

  expect(issues).toEqual([]);
});

test("school picker is accessible when open", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /change school/ }).click();
  await expect(
    page.getByRole("dialog", { name: "Which school are you from?" }),
  ).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  const serious = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );

  expect(serious.map((violation) => violation.id)).toEqual([]);
});

test("search dialog is accessible when open", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(
    page.getByPlaceholder("Search guides, standards, SCC, and roles..."),
  ).toBeVisible();

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  const serious = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );

  expect(serious.map((violation) => violation.id)).toEqual([]);
});

test("dark mode applies from system preference and can be toggled", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");

  const html = page.locator("html");
  await expect(html).toHaveClass(/dark/);

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const serious = results.violations.filter(
    (violation) => violation.impact === "serious" || violation.impact === "critical",
  );
  expect(serious.map((violation) => violation.id)).toEqual([]);

  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(html).not.toHaveClass(/dark/);

  await page.reload();
  await expect(html).not.toHaveClass(/dark/);
});

test("key pages do not overflow horizontally", async ({ page }) => {
  const widths = [360, 390, 768, 1024, 1440];
  const checkRoutes = [
    "/",
    "/guides",
    "/guides/what-capstone-actually-is",
    "/guides/free-apis-and-cheap-hosting",
    "/diagrams",
    "/diagrams/class-diagram",
    "/diagrams/sequence-diagram",
    "/roadmap",
    "/standards",
    "/standards/srs",
    "/standards/traceability",
    "/roles",
    "/roles/project-manager",
    "/scc",
    "/scc/srs",
    "/scc/timeline",
    "/login",
    "/register",
    "/account",
    "/templates",
  ];

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });

    for (const route of checkRoutes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(
        () =>
          new Promise<void>((resolve) => {
            requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
          }),
      );
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${route} overflows at ${width}px`).toBeLessThanOrEqual(1);
    }
  }
});

test("self-hosted fonts load", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const loaded = await page.evaluate(() => {
    const loadedFamilies = new Set(
      Array.from(document.fonts)
        .filter((font) => font.status === "loaded")
        .map((font) => font.family.replace(/^["']|["']$/g, "")),
    );
    return (
      loadedFamilies.has("Archivo Variable") && loadedFamilies.has("Onest Variable")
    );
  });

  expect(loaded).toBe(true);
});
