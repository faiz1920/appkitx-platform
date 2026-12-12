import { expect, test, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";

const resultValue = (page: Page) => page.locator("[data-result-value]");
const resultSummary = (page: Page) => page.locator("[data-result-summary]");
const canMiss = (page: Page) => page.locator("[data-can-miss]");
const mustAttend = (page: Page) => page.locator("[data-must-attend]");

const fill = async (
  page: Page,
  attended: string,
  held: string,
  target: string,
) => {
  await page.getByLabel("Classes attended", { exact: true }).fill(attended);
  await page.getByLabel("Classes held", { exact: true }).fill(held);
  await page.getByLabel("Required attendance (%)").fill(target);
  await page.getByRole("button", { name: "Calculate" }).click();
};

test("loads with the correct title, heading, and breadcrumb", async ({
  page,
}) => {
  await page.goto("/attendance-calculator");

  await expect(page).toHaveTitle("Attendance Percentage Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Attendance Percentage Calculator",
  );

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(
    breadcrumb.getByText("Attendance Percentage Calculator"),
  ).toBeVisible();
});

test("counts the classes that can be missed above the target", async ({
  page,
}) => {
  await page.goto("/attendance-calculator");
  await fill(page, "9", "10", "75");

  await expect(resultValue(page)).toHaveText("90.00");
  await expect(resultSummary(page)).toHaveText(
    "You are above the 75% target. You can miss 2 more classes.",
  );
  await expect(canMiss(page)).toHaveText("2");
  await expect(mustAttend(page)).toHaveText("0");
});

test("reports no room to skip when the target is exact", async ({ page }) => {
  await page.goto("/attendance-calculator");
  await fill(page, "3", "4", "75");

  await expect(resultValue(page)).toHaveText("75.00");
  await expect(resultSummary(page)).toHaveText(
    "You are at or above the 75% target, but you cannot miss another class.",
  );
  await expect(canMiss(page)).toHaveText("0");
});

test("counts the classes needed to recover", async ({ page }) => {
  await page.goto("/attendance-calculator");
  await fill(page, "7", "10", "75");

  await expect(resultValue(page)).toHaveText("70.00");
  await expect(resultSummary(page)).toHaveText(
    "You are below the 75% target. Attend 2 classes in a row to reach it.",
  );
  await expect(canMiss(page)).toHaveText("0");
  await expect(mustAttend(page)).toHaveText("2");
});

test("marks a 100% target unreachable after a missed class", async ({
  page,
}) => {
  await page.goto("/attendance-calculator");
  await fill(page, "9", "10", "100");

  await expect(resultSummary(page)).toHaveText(
    "A class has already been missed, so 100% attendance is no longer reachable.",
  );
  await expect(mustAttend(page)).toHaveText("Not possible");
});

test("validates empty, fractional, impossible, and out-of-range input", async ({
  page,
}) => {
  await page.goto("/attendance-calculator");

  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(page.getByText("Enter the classes attended.")).toBeVisible();
  await expect(page.getByText("Enter the classes held.")).toBeVisible();

  await page.getByLabel("Classes attended", { exact: true }).fill("8.5");
  await page.getByLabel("Classes held", { exact: true }).fill("10");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    page.getByText("Enter a whole number of classes."),
  ).toBeVisible();

  await page.getByLabel("Classes attended", { exact: true }).fill("11");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    page.getByText("Classes attended cannot exceed classes held."),
  ).toBeVisible();

  await page.getByLabel("Classes attended", { exact: true }).fill("9");
  await page.getByLabel("Classes held", { exact: true }).fill("0");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    page.getByText("Enter a number of classes between 1 and 10,000."),
  ).toBeVisible();

  await page.getByLabel("Classes held", { exact: true }).fill("10");
  await page.getByLabel("Required attendance (%)").fill("101");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(
    page.getByText("Enter a percentage between 1 and 100."),
  ).toBeVisible();
  await expect(resultValue(page)).toHaveText("—");
});

test("resets inputs, target, and result", async ({ page }) => {
  await page.goto("/attendance-calculator");
  await fill(page, "9", "10", "80");
  await expect(resultValue(page)).toHaveText("90.00");

  await page.getByRole("button", { name: "Reset" }).click();

  await expect(
    page.getByLabel("Classes attended", { exact: true }),
  ).toHaveValue("");
  await expect(page.getByLabel("Classes held", { exact: true })).toHaveValue(
    "",
  );
  await expect(page.getByLabel("Required attendance (%)")).toHaveValue("75");
  await expect(resultValue(page)).toHaveText("—");
  await expect(resultSummary(page)).toHaveText("Results appear here");
  await expect(canMiss(page)).toHaveText("—");
  await expect(mustAttend(page)).toHaveText("—");
});

test("copies the summary with accessible success feedback", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/attendance-calculator");
  await fill(page, "9", "10", "75");

  const copy = page.getByRole("button", { name: "Copy result" });
  const success = page.locator("[data-copy-status-success]");
  await expect(copy).toBeEnabled();
  await copy.click();

  await expect(success).toBeVisible();
  await expect(success).toContainText("Copied to clipboard.");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe(
    "You are above the 75% target. You can miss 2 more classes.",
  );
});

test("keeps the form and result usable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/attendance-calculator");

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await expect(page.getByRole("button", { name: "Calculate" })).toBeVisible();
});

test("the Spanish page is localized and calculates", async ({ page }) => {
  await page.goto("/es/attendance-calculator");

  await expect(page).toHaveTitle(
    "Calculadora de porcentaje de asistencia — AppKitX",
  );
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de porcentaje de asistencia",
  );

  await page.getByLabel("Clases asistidas", { exact: true }).fill("7");
  await page.getByLabel("Clases impartidas", { exact: true }).fill("10");
  await page.getByLabel("Asistencia requerida (%)").fill("75");
  await page.getByRole("button", { name: "Calcular" }).click();

  await expect(resultValue(page)).toHaveText("70,00");
  await expect(resultSummary(page)).toHaveText(
    "Estás por debajo del objetivo del 75 %. Asiste a 2 clases seguidas para alcanzarlo.",
  );
  await expect(mustAttend(page)).toHaveText("2");
});

test("exposes canonical, alternates, structured data, and sitemap entries", async ({
  page,
  request,
}) => {
  await page.goto("/attendance-calculator/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/attendance-calculator/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/attendance-calculator/");

  const documents = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "")),
    );

  const application = documents.find(
    (document) => document["@type"] === "WebApplication",
  );
  expect(application).toMatchObject({
    name: "Attendance Percentage Calculator",
    url: "https://appkitx.com/attendance-calculator/",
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
  expect(urls).toHaveLength(100);
  expect(urls).toContain("https://appkitx.com/attendance-calculator/");
  expect(urls).toContain("https://appkitx.com/es/attendance-calculator/");
});

test("is discoverable from the homepage, category, and search", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.locator("#tools").getByRole("link", {
      name: /^Attendance Percentage Calculator/,
    }),
  ).toHaveAttribute("href", "/attendance-calculator/");

  await page.goto("/calculators/");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /^Attendance Percentage Calculator/ }),
  ).toHaveAttribute("href", "/attendance-calculator/");

  await page.goto("/");
  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("attendance");
  await expect(page.getByRole("option").first()).toContainText(
    "Attendance Percentage Calculator",
  );
});
