import { expect, test, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";

const resultValue = (page: Page) => page.locator("[data-result-value]");
const resultSummary = (page: Page) => page.locator("[data-result-summary]");
const obtainedTotal = (page: Page) => page.locator("[data-obtained-total]");
const maxTotal = (page: Page) => page.locator("[data-max-total]");
const subjectRows = (page: Page) => page.locator("[data-subject-row]");

const selectMode = async (page: Page, name: string) => {
  await page.locator(".segmented label").filter({ hasText: name }).click();
  await expect(page.getByRole("radio", { name })).toBeChecked();
};

const fillOverall = async (page: Page, obtained: string, max: string) => {
  await page.locator("#marks-obtained").fill(obtained);
  await page.locator("#marks-max").fill(max);
  await page.getByRole("button", { name: "Calculate" }).click();
};

const fillRow = async (
  page: Page,
  index: number,
  obtained: string,
  max: string,
) => {
  const row = subjectRows(page).nth(index);
  await row.getByLabel("Marks obtained").fill(obtained);
  await row.getByLabel("Out of").fill(max);
};

test("loads with the correct title, heading, and breadcrumb", async ({
  page,
}) => {
  await page.goto("/marks-calculator");

  await expect(page).toHaveTitle("Marks Percentage Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Marks Percentage Calculator",
  );

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(
    breadcrumb.getByText("Marks Percentage Calculator"),
  ).toBeVisible();
});

test("turns one total into a percentage with a summary", async ({ page }) => {
  await page.goto("/marks-calculator");
  await fillOverall(page, "380", "500");

  await expect(resultValue(page)).toHaveText("76.00");
  await expect(resultSummary(page)).toHaveText(
    "You scored 380 of 500 marks — 76.00%.",
  );
  await expect(obtainedTotal(page)).toHaveText("380");
  await expect(maxTotal(page)).toHaveText("500");
});

test("validates empty, impossible, and out-of-range overall marks", async ({
  page,
}) => {
  await page.goto("/marks-calculator");

  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(page.getByText("Enter the marks obtained.")).toBeVisible();
  await expect(page.getByText("Enter the maximum marks.")).toBeVisible();

  await fillOverall(page, "600", "500");
  await expect(
    page.getByText("Marks obtained cannot exceed the maximum marks."),
  ).toBeVisible();

  await page.locator("#marks-max").fill("0");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    page.getByText("Enter a maximum between 1 and 100,000."),
  ).toBeVisible();
  await expect(resultValue(page)).toHaveText("—");
});

test("adds subject marks into an aggregate percentage", async ({ page }) => {
  await page.goto("/marks-calculator");
  await selectMode(page, "Subject-wise");

  await expect(subjectRows(page)).toHaveCount(3);
  await expect(subjectRows(page).nth(0).getByLabel("Out of")).toHaveValue(
    "100",
  );

  await fillRow(page, 0, "78", "100");
  await fillRow(page, 1, "85", "100");
  await fillRow(page, 2, "92", "100");
  await page.getByRole("button", { name: "Calculate" }).click();

  await expect(resultValue(page)).toHaveText("85.00");
  await expect(resultSummary(page)).toHaveText(
    "You scored 255 of 300 marks — 85.00%.",
  );
  await expect(obtainedTotal(page)).toHaveText("255");
  await expect(maxTotal(page)).toHaveText("300");
});

test("adds and removes subject rows", async ({ page }) => {
  await page.goto("/marks-calculator");
  await selectMode(page, "Subject-wise");

  await page.getByRole("button", { name: "Add subject" }).click();
  await expect(subjectRows(page)).toHaveCount(4);
  await fillRow(page, 3, "50", "100");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(resultValue(page)).toHaveText("50.00");

  await subjectRows(page)
    .nth(3)
    .getByRole("button", { name: "Remove subject 4" })
    .click();
  await expect(subjectRows(page)).toHaveCount(3);
  await expect(resultValue(page)).toHaveText("—");

  await subjectRows(page)
    .nth(2)
    .getByRole("button", { name: "Remove subject 3" })
    .click();
  await subjectRows(page)
    .nth(1)
    .getByRole("button", { name: "Remove subject 2" })
    .click();
  await expect(subjectRows(page)).toHaveCount(1);
  await expect(
    subjectRows(page).nth(0).getByRole("button", { name: "Remove subject 1" }),
  ).toBeDisabled();
});

test("validates each subject row without losing the others", async ({
  page,
}) => {
  await page.goto("/marks-calculator");
  await selectMode(page, "Subject-wise");

  await fillRow(page, 0, "80", "100");

  await fillRow(page, 1, "abc", "100");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    subjectRows(page).nth(1).getByText("Enter a valid number of marks."),
  ).toBeVisible();

  await fillRow(page, 1, "120", "100");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    subjectRows(page)
      .nth(1)
      .getByText("Marks obtained cannot exceed the maximum marks."),
  ).toBeVisible();

  await fillRow(page, 1, "50", "");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    subjectRows(page).nth(1).getByText("Enter the maximum marks."),
  ).toBeVisible();

  await fillRow(page, 1, "50", "0");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    subjectRows(page)
      .nth(1)
      .getByText("Enter a maximum between 1 and 100,000."),
  ).toBeVisible();

  await fillRow(page, 1, "50", "100");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(resultValue(page)).toHaveText("65.00");
  await expect(obtainedTotal(page)).toHaveText("130");
});

test("resets the mode, subject rows, and result", async ({ page }) => {
  await page.goto("/marks-calculator");
  await selectMode(page, "Subject-wise");
  await fillRow(page, 0, "78", "100");
  await page.getByRole("button", { name: "Add subject" }).click();
  await expect(subjectRows(page)).toHaveCount(4);
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(resultValue(page)).toHaveText("78.00");

  await page.getByRole("button", { name: "Reset" }).click();

  await expect(page.getByRole("radio", { name: "One total" })).toBeChecked();
  await expect(page.locator("#marks-obtained")).toBeVisible();
  await expect(page.locator("#marks-obtained")).toHaveValue("");
  await expect(subjectRows(page)).toHaveCount(3);
  await expect(resultValue(page)).toHaveText("—");
  await expect(resultSummary(page)).toHaveText("Results appear here");
  await expect(obtainedTotal(page)).toHaveText("—");
});

test("copies the summary with accessible success feedback", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/marks-calculator");
  await fillOverall(page, "380", "500");

  const copy = page.getByRole("button", { name: "Copy result" });
  const success = page.locator("[data-copy-status-success]");
  await expect(copy).toBeEnabled();
  await copy.click();

  await expect(success).toBeVisible();
  await expect(success).toContainText("Copied to clipboard.");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe("You scored 380 of 500 marks — 76.00%.");
});

test("keeps the form, rows, and result usable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/marks-calculator");
  await selectMode(page, "Subject-wise");

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await expect(page.getByRole("button", { name: "Add subject" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Calculate" })).toBeVisible();
});

test("the Spanish page is localized and calculates", async ({ page }) => {
  await page.goto("/es/marks-calculator");

  await expect(page).toHaveTitle(
    "Calculadora de porcentaje de notas — AppKitX",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de porcentaje de notas",
  );

  await page.locator("#marks-obtained").fill("380");
  await page.locator("#marks-max").fill("500");
  await page.getByRole("button", { name: "Calcular" }).click();

  await expect(resultValue(page)).toHaveText("76,00");
  await expect(resultSummary(page)).toHaveText(
    "Has conseguido 380 de 500 puntos: 76,00 %.",
  );

  await selectMode(page, "Por asignatura");
  const rows = subjectRows(page);
  await rows.nth(0).getByLabel("Notas obtenidas").fill("78");
  await rows.nth(0).getByLabel("Sobre").fill("100");
  await page.getByRole("button", { name: "Calcular" }).click();
  await expect(resultValue(page)).toHaveText("78,00");
});

test("exposes canonical, alternates, structured data, and sitemap entries", async ({
  page,
  request,
}) => {
  await page.goto("/marks-calculator/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/marks-calculator/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/marks-calculator/");

  const documents = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "")),
    );

  const application = documents.find(
    (document) => document["@type"] === "WebApplication",
  );
  expect(application).toMatchObject({
    name: "Marks Percentage Calculator",
    url: "https://appkitx.com/marks-calculator/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });
  expect(
    documents.find((document) => document["@type"] === "BreadcrumbList"),
  ).toBeDefined();

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(102);
  expect(urls).toContain("https://appkitx.com/marks-calculator/");
  expect(urls).toContain("https://appkitx.com/es/marks-calculator/");
});

test("is discoverable from the homepage, category, and search", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.locator("#tools").getByRole("link", {
      name: /^Marks Percentage Calculator/,
    }),
  ).toHaveAttribute("href", "/marks-calculator/");

  await page.goto("/calculators/");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /^Marks Percentage Calculator/ }),
  ).toHaveAttribute("href", "/marks-calculator/");

  await page.goto("/");
  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("marks");
  await expect(page.getByRole("option").first()).toContainText(
    "Marks Percentage Calculator",
  );
});
