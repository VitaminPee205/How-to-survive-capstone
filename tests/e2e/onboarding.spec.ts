import { expect, test } from "@playwright/test";

test("asks for the school on the first visit and remembers the choice", async ({
  page,
}) => {
  await page.goto("/");

  const dialog = page.getByRole("dialog", { name: "Which school are you from?" });
  await expect(dialog).toBeVisible();

  await dialog.getByRole("radio", { name: /Saint Columban College/ }).check();
  await dialog.getByRole("button", { name: "Continue" }).click();

  await expect(dialog).toBeHidden();
  await expect(
    page.getByRole("button", {
      name: /^SCC — Saint Columban College/,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open the SCC edition" }).first(),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Read the SCC SRS/ })).toBeVisible();

  await page.reload();

  await expect(dialog).toBeHidden();
  await expect(
    page.getByRole("button", {
      name: /^SCC — Saint Columban College/,
    }),
  ).toBeVisible();
});

test("accepts a school and place that are not in the list", async ({ page }) => {
  await page.goto("/");

  const dialog = page.getByRole("dialog", { name: "Which school are you from?" });
  await dialog.getByRole("radio", { name: /Another school/ }).check();
  await dialog.getByLabel("School name").fill("Sample University");
  await dialog.getByLabel("City / place").fill("Sample City");
  await dialog.getByRole("button", { name: "Continue" }).click();

  await expect(dialog).toBeHidden();
  await expect(
    page.getByRole("button", {
      name: /^Sample University — Sample City/,
    }),
  ).toBeVisible();
  await expect(page.getByText(/Sample University · Sample City/).first()).toBeVisible();
});

test("non-SCC schools get the general edition content", async ({ page }) => {
  await page.goto("/");

  const dialog = page.getByRole("dialog", { name: "Which school are you from?" });
  await dialog.getByRole("radio", { name: /Another school/ }).check();
  await dialog.getByLabel("School name").fill("Sample University");
  await dialog.getByLabel("City / place").fill("Sample City");
  await dialog.getByRole("button", { name: "Continue" }).click();

  await expect(
    page.getByRole("heading", { name: "Documents that make the work auditable" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Built around the SRS your panel actually expects",
    }),
  ).toBeHidden();
  await expect(
    page.getByText(/You selected Sample University · Sample City/),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "SCC IT edition" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Open the SCC edition" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Find your phase" }).first()).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Open the general standards track" }).first(),
  ).toBeVisible();
});

test("can skip the school prompt", async ({ page }) => {
  await page.goto("/");

  const dialog = page.getByRole("dialog", { name: "Which school are you from?" });
  await dialog.getByRole("button", { name: "Skip for now" }).click();
  await expect(dialog).toBeHidden();

  await page.reload();

  await expect(dialog).toBeHidden();
  await expect(page.getByRole("button", { name: "Choose school" })).toBeVisible();
});

test("the mobile menu can open the school picker", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const dialog = page.getByRole("dialog", { name: "Which school are you from?" });
  await dialog.getByRole("button", { name: "Skip for now" }).click();

  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("dialog", { name: "Site menu" });
  await menu.getByRole("button", { name: /Choose your school/ }).click();

  await expect(dialog).toBeVisible();
});
