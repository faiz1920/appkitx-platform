import { expect, test, type Page } from "@playwright/test";

/*
 * SGPA Calculator: credit-weighted semester average, default 10-point
 * example scale, custom scale editing/reset, validation, result display,
 * privacy, localization, SEO, and 320px layout.
 */

const rows = (page: Page) => page.locator("[data-course-row]");
const row = (page: Page, index: number) => rows(page).nth(index);
const credits = (page: Page, index: number) =>
  row(page, index).locator("[data-course-credits]");
const grade = (page: Page, index: number) =>
  row(page, index).locator("[data-course-grade]");
const courseName = (page: Page, index: number) =>
  row(page, index).locator("[data-course-name]");
const submit = (page: Page) =>
  page.locator("[data-gpa-form] button[type=submit]");
const result = (page: Page) => page.locator("[data-gpa-result]");
const sgpaValue = (page: Page) => page.locator("[data-gpa-value]");
const totalCredits = (page: Page) => page.locator("[data-total-credits]");
const courseCount = (page: Page) => page.locator("[data-course-count]");
const resultScale = (page: Page) => page.locator("[data-result-scale]");
const activeScaleDisplay = (page: Page) =>
  page.locator("[data-active-scale-display]");
const activeScaleMap = (page: Page) => page.locator("[data-active-scale-map]");
const scaleEditor = (page: Page) => page.locator("[data-scale-editor]");
const scaleName = (page: Page) => page.locator("[data-scale-name]");
const scaleMax = (page: Page) => page.locator("[data-scale-max]");
const scaleRows = (page: Page) => page.locator("[data-scale-grade-row]");
const scaleStatus = (page: Page) => page.locator("[data-scale-status]");
const scaleErrors = (page: Page) => page.locator("[data-scale-errors]");

const fillCourse = async (
  page: Page,
  index: number,
  creditValue: string,
  gradeValue: string,
) => {
  await credits(page, index).fill(creditValue);
  await grade(page, index).selectOption(gradeValue);
};

const calculate = async (page: Page) => {
  await submit(page).click();
  await page.waitForTimeout(120);
};

test("loads with the 10-point example scale, three rows, and empty result", async ({
  page,
}) => {
  await page.goto("/sgpa-calculator/");

  await expect(page).toHaveTitle("SGPA Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "SGPA Calculator",
  );
  await expect(rows(page)).toHaveCount(3);
  await expect(grade(page, 0).locator("option")).toHaveCount(9);
  await expect(activeScaleDisplay(page)).toContainText(
    "10-point example scale",
  );
  await expect(activeScaleDisplay(page)).toContainText("maximum 10.0");
  await expect(activeScaleMap(page)).toContainText("O 10.0");
  await expect(result(page)).toBeHidden();
  await expect(page.locator("[data-gpa-empty]")).toBeVisible();
  await expect(scaleEditor(page)).not.toHaveAttribute("open", "");

  await page.screenshot({
    path: "test-results/sgpa-calculator-empty.png",
    fullPage: true,
  });
});

test("server-renders three initial course rows before hydration", async ({
  request,
}) => {
  const response = await request.get("/sgpa-calculator/");
  expect(response.status()).toBe(200);
  const html = await response.text();
  expect(html.match(/data-course-id="\d+"/g) ?? []).toHaveLength(3);
  expect(html).toContain("Course 1 name (optional)");
});

test("calculates the mixed-credit SGPA example", async ({ page }) => {
  await page.goto("/sgpa-calculator/");
  await fillCourse(page, 0, "4", "O");
  await fillCourse(page, 1, "3", "A");
  await fillCourse(page, 2, "3", "B");
  await page.getByRole("button", { name: "Add course" }).click();
  await fillCourse(page, 3, "2", "P");
  await calculate(page);

  await expect(result(page)).toBeVisible();
  await expect(sgpaValue(page)).toHaveText("8.25");
  await expect(totalCredits(page)).toHaveText("12");
  await expect(courseCount(page)).toHaveText("4 courses");
  await expect(resultScale(page)).toContainText("10-point example scale");
});

test("keeps zero-point grades in the denominator", async ({ page }) => {
  await page.goto("/sgpa-calculator/");
  await fillCourse(page, 0, "3", "O");
  await fillCourse(page, 1, "3", "F");
  await calculate(page);

  await expect(sgpaValue(page)).toHaveText("5.00");
  await expect(totalCredits(page)).toHaveText("6");
  await expect(courseCount(page)).toHaveText("2 courses");
});

test("supports decimal credits, partial empty rows, and two-decimal rounding", async ({
  page,
}) => {
  await page.goto("/sgpa-calculator/");
  await fillCourse(page, 0, "1.5", "O");
  await fillCourse(page, 1, "2.5", "A");
  await courseName(page, 2).fill("Ignored? no — incomplete row");
  await calculate(page);

  await expect(
    page.locator("[data-course-credits-error]").nth(2),
  ).toContainText("Enter credit hours.");
  await expect(result(page)).toBeHidden();

  await rows(page).nth(2).getByRole("button").click();
  await calculate(page);
  await expect(sgpaValue(page)).toHaveText("9.38");
  await expect(totalCredits(page)).toHaveText("4");
});

test("applies a custom scale and resets to the 10-point default", async ({
  page,
}) => {
  await page.goto("/sgpa-calculator/");
  await scaleEditor(page).locator("summary").click();
  await scaleName(page).fill("20-point custom");
  await scaleMax(page).fill("20");

  await page.getByRole("button", { name: "Add grade" }).click();
  const added = scaleRows(page).last();
  await added.locator("[data-scale-grade-name]").fill("S");
  await added.locator("[data-scale-points]").fill("20");
  await page.getByRole("button", { name: "Apply scale" }).click();

  await expect(scaleStatus(page)).toHaveText("Grading scale applied.");
  await expect(activeScaleDisplay(page)).toHaveText(
    "20-point custom · maximum 20.0",
  );
  await expect(grade(page, 0).locator('option[value="S"]')).toHaveCount(1);

  await fillCourse(page, 0, "3", "S");
  await calculate(page);
  await expect(sgpaValue(page)).toHaveText("20.00");
  await expect(resultScale(page)).toHaveText("20-point custom · maximum 20.0");

  await page.getByRole("button", { name: "Reset to default" }).click();
  await expect(activeScaleDisplay(page)).toContainText(
    "10-point example scale",
  );
  await expect(result(page)).toBeHidden();
  await expect(scaleStatus(page)).toContainText(
    "Default 10.0 scale restored. Re-select the grades marked below.",
  );
});

test("rejects invalid custom scale edits", async ({ page }) => {
  await page.goto("/sgpa-calculator/");
  await scaleEditor(page).locator("summary").click();
  await scaleName(page).fill("");
  await page.getByRole("button", { name: "Apply scale" }).click();
  await expect(scaleErrors(page)).toContainText("Enter a scale name.");
  await expect(activeScaleDisplay(page)).toContainText(
    "10-point example scale",
  );
});

test("localizes the Spanish page and uses Spanish decimals", async ({
  page,
}) => {
  await page.goto("/es/sgpa-calculator/");
  await expect(page).toHaveTitle("Calculadora de SGPA — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de SGPA",
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(submit(page)).toHaveText("Calcular SGPA");

  await fillCourse(page, 0, "4", "O");
  await fillCourse(page, 1, "3", "A");
  await fillCourse(page, 2, "3", "B");
  await page.getByRole("button", { name: "Agregar curso" }).click();
  await fillCourse(page, 3, "2", "P");
  await calculate(page);
  await expect(sgpaValue(page)).toHaveText("8,25");
  await expect(totalCredits(page)).toHaveText("12");

  await page.screenshot({
    path: "test-results/sgpa-calculator-es.png",
    fullPage: true,
  });
});

test("exposes canonical, alternates, structured data, and sitemap entry", async ({
  page,
  request,
}) => {
  await page.goto("/sgpa-calculator/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/sgpa-calculator/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/sgpa-calculator/");
  const documents = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "")),
    );
  expect(
    documents.find((document) => document["@type"] === "WebApplication"),
  ).toMatchObject({
    name: "SGPA Calculator",
    url: "https://appkitx.com/sgpa-calculator/",
    inLanguage: "en",
  });
  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  expect(sitemap).toContain("https://appkitx.com/sgpa-calculator/");
  expect(sitemap).toContain("https://appkitx.com/es/sgpa-calculator/");
});

test("never transmits or stores course data or SGPA", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(`${request.url()} ${request.postData() ?? ""}`);
  });
  await page.goto("/sgpa-calculator/");
  await fillCourse(page, 0, "3", "O");
  await courseName(page, 0).fill("private-course-sgpa-4f8a");
  await calculate(page);
  await expect(result(page)).toBeVisible();
  expect(
    requests.some((request) => request.includes("private-course-sgpa-4f8a")),
  ).toBe(false);
});

test("fits at 320px without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/sgpa-calculator/");
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await page.screenshot({
    path: "test-results/sgpa-calculator-320.png",
    fullPage: true,
  });
});
