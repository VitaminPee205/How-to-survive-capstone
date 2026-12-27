import { expect, test, type Page } from "@playwright/test";

import { seedSchool } from "./seed-school";

test.describe.configure({ timeout: 120_000 });

test.beforeEach(async ({ page }) => {
  await seedSchool(page);
});

function collectErrors(page: Page) {
  const errors: string[] = [];

  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  return errors;
}

test("core pages render without console errors", async ({ page }) => {
  const errors = collectErrors(page);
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

  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("h1")).toBeVisible();
  }

  expect(errors).toEqual([]);
});

test("guide pages show a generated flowchart", async ({ page }) => {
  await page.goto("/guides/what-capstone-actually-is");

  const flow = page.getByRole("region", { name: /Guide flow/ });
  await expect(flow).toBeVisible();
  await expect(
    flow.getByRole("link", { name: /Capstone is a proof of work/ }),
  ).toBeVisible();
  await expect(flow.getByRole("link", { name: /Next step/ })).toHaveCount(0);
});

test("search opens with the keyboard and navigates to a guide", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");

  const input = page.getByPlaceholder("Search guides, standards, SCC, and roles...");
  await expect(input).toBeVisible();
  await input.fill("scope");

  const result = page.getByRole("option", { name: /Scoping to an MVP/ });
  await expect(result).toBeVisible();
  await result.click();

  await expect(page).toHaveURL(/\/guides\/scoping-to-an-mvp$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Scoping to an MVP");
});

test("search finds a standards document", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");

  const input = page.getByPlaceholder("Search guides, standards, SCC, and roles...");
  await input.fill("SRS");

  const result = page.getByRole("option", {
    name: /^Software Requirements Specification/,
  });
  await expect(result).toBeVisible();
  await result.click();

  await expect(page).toHaveURL(/\/standards\/srs$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Software Requirements Specification",
  );
});

test("search finds the SCC SRS", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");

  const input = page.getByPlaceholder("Search guides, standards, SCC, and roles...");
  await input.fill("SCC SRS");

  const result = page.getByRole("option", {
    name: /SCC IT Software Requirements Specification/,
  });
  await expect(result).toBeVisible();
  await result.click();

  await expect(page).toHaveURL(/\/scc\/srs$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The SCC IT Software Requirements Specification",
  );
});

test("SCC timeline filters by term and document", async ({ page }) => {
  await page.goto("/scc/timeline");

  const milestones = page.locator("[data-milestone]");
  await expect(milestones).toHaveCount(9);

  const termGroup = page.getByRole("group", { name: "Filter by academic term" });
  await termGroup.getByRole("button", { name: /3rd Year · 2nd Semester/ }).click();
  await expect(milestones).toHaveCount(5);

  await termGroup.getByRole("button", { name: "All terms", exact: true }).click();
  await expect(milestones).toHaveCount(9);

  await page.getByRole("combobox", { name: "Document" }).selectOption("SRS");
  const filteredCount = await milestones.count();
  expect(filteredCount).toBeGreaterThan(0);
  for (let index = 0; index < filteredCount; index += 1) {
    await expect(milestones.nth(index)).toContainText("SRS");
  }
});

test("saved guides persist in local storage", async ({ page }) => {
  await page.goto("/guides/what-capstone-actually-is");

  const save = page.getByRole("button", { name: "Save", exact: true });
  await save.click();

  await expect(page.getByRole("button", { name: "Saved", exact: true })).toBeVisible();

  await page.reload();
  await expect(page.getByRole("button", { name: "Saved", exact: true })).toBeVisible();
});

test("quiz can be completed and returns a score", async ({ page }) => {
  await page.goto("/quiz");

  const questions = page.locator("fieldset");
  await expect(questions).toHaveCount(10);

  for (let index = 0; index < 10; index += 1) {
    await questions.nth(index).getByRole("radio").first().check();
  }

  await page.getByRole("button", { name: "See my score" }).click();
  await expect(page.getByText("Your result")).toBeVisible();
  await expect(page.getByRole("link", { name: /Open the roadmap/i })).toBeVisible();
});

test("mobile navigation opens and routes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.getByRole("button", { name: "Open menu" }).click();

  const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
  await expect(mobileNav).toBeVisible();

  await mobileNav.getByRole("link", { name: "Roadmap" }).click();
  await expect(page).toHaveURL(/\/roadmap$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "The Capstone Roadmap",
  );
});

test("roadmap shapes open the milestone drawer and toggle status", async ({ page }) => {
  await page.goto("/roadmap");

  const shape = page.getByRole("button", {
    name: /Problem Worth Solving \(pending\)/i,
  });
  await expect(shape).toBeVisible();
  await shape.click();

  const dialog = page.getByRole("dialog", { name: "Problem Worth Solving" });
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Done", exact: true }).click();
  await dialog.getByRole("button", { name: "Close drawer" }).click();

  await expect(
    page.getByRole("button", { name: /Problem Worth Solving \(completed\)/i }),
  ).toBeVisible();
});
