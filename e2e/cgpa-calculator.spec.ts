import { expect, test, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";

const resultValue = (page: Page) => page.locator("[data-result-value]");
const resultUnit = (page: Page) => page.locator("[data-result-unit]");
const resultCaption = (page: Page) => page.locator("[data-result-caption]");
const formula = (page: Page) => page.locator("[data-formula]");

const selectMode = async (page: Page, name: string) => {
  await page.locator(".segmented label").filter({ hasText: name }).click();
  await expect(page.getByRole("radio", { name })).toBeChecked();
};

test("loads with the correct title, heading, and breadcrumb", async ({
  page,
}) => {
  await page.goto("/cgpa-calculator");

  await expect(page).toHaveTitle("CGPA to Percentage Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "CGPA to Percentage Calculator",
  );

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(
    breadcrumb.getByText("CGPA to Percentage Calculator"),
  ).toBeVisible();
});

test("converts CGPA to percentage with the default CBSE multiplier", async ({
  page,
}) => {
  await page.goto("/cgpa-calculator");

  await page.getByLabel("CGPA", { exact: true }).fill("8.2");
  await page.getByLabel("Multiplier").fill("9.5");
  await page.getByRole("button", { name: "Calculate" }).click();

  await expect(resultValue(page)).toHaveText("77.90");
  await expect(resultUnit(page)).toHaveText("%");
  await expect(resultCaption(page)).toHaveText(
    "8.20 CGPA with a 9.50 multiplier.",
  );
  await expect(formula(page)).toHaveText("8.20 × 9.50 = 77.90");

  await page.screenshot({
    path: "test-results/cgpa-calculator.png",
    fullPage: true,
  });
});

test("converts CGPA to percentage with a custom multiplier", async ({
  page,
}) => {
  await page.goto("/cgpa-calculator");

  await page.getByLabel("CGPA", { exact: true }).fill("7.5");
  await page.getByLabel("Multiplier").fill("10");
  await page.getByRole("button", { name: "Calculate" }).click();

  await expect(resultValue(page)).toHaveText("75.00");
  await expect(resultCaption(page)).toHaveText(
    "7.50 CGPA with a 10.00 multiplier.",
  );
  await expect(formula(page)).toHaveText("7.50 × 10.00 = 75.00");
});

test("converts percentage back to CGPA", async ({ page }) => {
  await page.goto("/cgpa-calculator");

  await selectMode(page, "Percentage → CGPA");
  await page.getByLabel("Percentage (%)").fill("82");
  await page.getByLabel("Multiplier").fill("9.5");
  await page.getByRole("button", { name: "Calculate" }).click();

  await expect(resultValue(page)).toHaveText("8.63");
  await expect(resultUnit(page)).toHaveText("CGPA");
  await expect(resultCaption(page)).toHaveText("82.00% divided by 9.50.");
  await expect(formula(page)).toHaveText("82.00 ÷ 9.50 = 8.63");
});

test("validates empty, invalid, and out-of-range inputs", async ({ page }) => {
  await page.goto("/cgpa-calculator");

  const value = page.getByLabel("CGPA", { exact: true });
  const multiplier = page.getByLabel("Multiplier");
  const calculate = page.getByRole("button", { name: "Calculate" });

  await calculate.click();
  await expect(page.getByText("Enter a value.")).toBeVisible();
  await expect(page.getByText("Enter a multiplier.")).toBeVisible();
  await expect(value).toHaveAttribute("aria-invalid", "true");
  await expect(multiplier).toHaveAttribute("aria-invalid", "true");

  await value.fill("101");
  await multiplier.fill("9.5");
  await calculate.click();
  await expect(
    page.getByText("Enter a value between 0 and 100."),
  ).toBeVisible();
  await expect(resultValue(page)).toHaveText("—");

  await value.fill("8");
  await multiplier.fill("0");
  await calculate.click();
  await expect(
    page.getByText("Enter a multiplier between 1 and 100."),
  ).toBeVisible();

  await value.fill("8");
  await multiplier.fill("9.5");
  await calculate.click();
  await expect(resultValue(page)).toHaveText("76.00");
  await expect(page.getByText("Enter a value between 0 and 100.")).toBeHidden();
});

test("rejects ambiguous separators with the localized format error", async ({
  page,
}) => {
  await page.goto("/cgpa-calculator");

  const value = page.getByLabel("CGPA", { exact: true });
  await value.fill("1,23,456");
  await page.getByLabel("Multiplier").fill("9.5");
  await page.getByRole("button", { name: "Calculate" }).click();

  await expect(value).toHaveAttribute("aria-invalid", "true");
  await expect(
    page.getByText(
      "Check the number format: use one decimal separator, for example 19.99.",
    ),
  ).toBeVisible();
  await expect(resultValue(page)).toHaveText("—");
});

test("resets inputs, mode, and result", async ({ page }) => {
  await page.goto("/cgpa-calculator");

  await selectMode(page, "Percentage → CGPA");
  await page.getByLabel("Percentage (%)").fill("82");
  await page.getByLabel("Multiplier").fill("9.5");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(resultValue(page)).toHaveText("8.63");

  await page.getByRole("button", { name: "Reset" }).click();

  await expect(
    page.getByRole("radio", { name: "CGPA → percentage" }),
  ).toBeChecked();
  await expect(page.getByLabel("CGPA", { exact: true })).toHaveValue("");
  await expect(page.getByLabel("Multiplier")).toHaveValue("");
  await expect(resultValue(page)).toHaveText("—");
  await expect(resultUnit(page)).toHaveText("");
  await expect(resultCaption(page)).toHaveText("Results appear here");
  await expect(formula(page)).toHaveText("CGPA × multiplier");
});

test("copies the result with accessible success feedback", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/cgpa-calculator");

  const copy = page.getByRole("button", { name: "Copy result" });
  const success = page.locator("[data-copy-status-success]");

  await expect(copy).toBeDisabled();

  await page.getByLabel("CGPA", { exact: true }).fill("8.2");
  await page.getByLabel("Multiplier").fill("9.5");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(copy).toBeEnabled();

  await copy.click();

  await expect(success).toBeVisible();
  await expect(success).toContainText("Copied to clipboard.");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe("77.90%");
});

test("keeps the form and result usable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/cgpa-calculator");

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);

  for (const name of ["CGPA → percentage", "Percentage → CGPA"]) {
    await expect(page.getByRole("radio", { name })).toBeAttached();
  }
  await expect(page.getByRole("button", { name: "Calculate" })).toBeVisible();
});

test("the Spanish page is localized and converts", async ({ page }) => {
  await page.goto("/es/cgpa-calculator");

  await expect(page).toHaveTitle("Calculadora de CGPA a porcentaje — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de CGPA a porcentaje",
  );

  await page.getByLabel("CGPA", { exact: true }).fill("8.2");
  await page.getByLabel("Multiplicador").fill("9.5");
  await page.getByRole("button", { name: "Calcular" }).click();

  await expect(resultValue(page)).toHaveText("77,90");
  await expect(resultUnit(page)).toHaveText("%");
  await expect(formula(page)).toHaveText("8,20 × 9,50 = 77,90");
});

test("exposes canonical, alternates, structured data, and sitemap entries", async ({
  page,
  request,
}) => {
  await page.goto("/cgpa-calculator/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/cgpa-calculator/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/cgpa-calculator/");

  const documents = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "")),
    );

  const application = documents.find(
    (document) => document["@type"] === "WebApplication",
  );
  expect(application).toMatchObject({
    name: "CGPA to Percentage Calculator",
    url: "https://appkitx.com/cgpa-calculator/",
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
  expect(urls).toContain("https://appkitx.com/cgpa-calculator/");
  expect(urls).toContain("https://appkitx.com/es/cgpa-calculator/");
});

test("is discoverable from the homepage, category, and search", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.locator("#tools").getByRole("link", {
      name: "CGPA to Percentage Calculator",
    }),
  ).toHaveAttribute("href", "/cgpa-calculator/");

  await page.goto("/calculators/");
  await expect(
    page.getByRole("link", { name: "CGPA to Percentage Calculator" }).first(),
  ).toHaveAttribute("href", "/cgpa-calculator/");

  await page.goto("/");
  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("cgpa");
  await expect(page.getByRole("option").first()).toContainText(
    "CGPA to Percentage Calculator",
  );
});
