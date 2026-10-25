import type { Page } from "@playwright/test";

export async function seedSchool(page: Page) {
  await page.addInitScript(() => {
    window.localStorage.setItem(
      "csg:school:v1",
      JSON.stringify({
        id: "scc",
        name: "Saint Columban College",
        shortName: "SCC",
        place: "Pagadian City",
        edition: "scc",
      }),
    );
    window.localStorage.setItem("csg:school-prompt:v1", "true");
  });
}
