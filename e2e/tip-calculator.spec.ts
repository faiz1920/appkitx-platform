import { expect, test, type Locator, type Page } from "@playwright/test";
import { tabTo } from "./keyboard";

/*
 * Tip Calculator: live results, preset and custom percentages, splits,
 * display rounding, validation and focus, reset, keyboard and target sizes,
 * localization, privacy, SEO, discovery, and 320px layout.
 */

const bill = (page: Page) => page.getByLabel("Bill amount", { exact: true });
const percent = (page: Page) =>
  page.getByLabel("Tip percentage", { exact: true });
const people = (page: Page) =>
  page.getByLabel("Number of people", { exact: true });
const calculate = (page: Page) =>
  page.getByRole("button", { name: "Calculate", exact: true });
const reset = (page: Page) =>
  page.getByRole("button", { name: "Reset", exact: true });
const preset = (page: Page, value: number) =>
  page.locator(`[data-tip-preset="${value}"]`);
const perPerson = (page: Page) => page.locator("[data-per-person]");
const resultLabel = (page: Page) => page.locator("[data-result-label]");
const resultCaption = (page: Page) => page.locator("[data-result-caption]");
const billRow = (page: Page) => page.locator("[data-breakdown-bill]");
const tipRow = (page: Page) => page.locator("[data-breakdown-tip]");
const tipRowLabel = (page: Page) => page.locator("[data-breakdown-tip-label]");
const totalRow = (page: Page) => page.locator("[data-breakdown-total]");
const peopleRow = (page: Page) => page.locator("[data-breakdown-people]");
const formError = (page: Page) => page.locator("[data-form-error]");
const error = (page: Page, field: "bill" | "percent" | "people") =>
  page.locator(`[data-error-${field}]`);

const fillBill = async (page: Page, value: string) => {
  await bill(page).fill(value);
};

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

test("loads with defaults, an empty result, and no automatic calculation", async ({
  page,
}) => {
  await page.goto("/tip-calculator");

  await expect(page).toHaveTitle("Tip Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Tip Calculator",
  );

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(breadcrumb.getByText("Tip Calculator")).toBeVisible();

  await expect(bill(page)).toHaveValue("");
  await expect(percent(page)).toHaveValue("15");
  await expect(people(page)).toHaveValue("1");
  await expect(preset(page, 15)).toHaveAttribute("aria-pressed", "true");
  await expect(preset(page, 10)).toHaveAttribute("aria-pressed", "false");

  await expect(perPerson(page)).toHaveText("—");
  await expect(resultLabel(page)).toHaveText("Total per person");
  await expect(resultCaption(page)).toHaveText(
    "Enter a bill amount to see the total per person.",
  );
  await expect(billRow(page)).toHaveText("—");
  await expect(formError(page)).toBeHidden();
});

test("calculates a standard one-person tip live", async ({ page }) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "100");

  await expect(perPerson(page)).toHaveText("115.00");
  await expect(resultLabel(page)).toHaveText("Total for one person");
  await expect(resultCaption(page)).toHaveText(
    "One person pays the full bill plus tip.",
  );
  await expect(billRow(page)).toHaveText("100.00");
  await expect(tipRowLabel(page)).toHaveText("Tip (15%)");
  await expect(tipRow(page)).toHaveText("15.00");
  await expect(totalRow(page)).toHaveText("115.00");
  await expect(peopleRow(page)).toHaveText("1");

  await page.screenshot({
    path: "test-results/tip-calculator-en.png",
    fullPage: true,
  });
});

test("applies every preset percentage and marks the selection", async ({
  page,
}) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "200");

  const expected: Array<[number, string, string]> = [
    [10, "220.00", "20.00"],
    [15, "230.00", "30.00"],
    [18, "236.00", "36.00"],
    [20, "240.00", "40.00"],
    [25, "250.00", "50.00"],
  ];

  for (const [value, total, tip] of expected) {
    await expect(preset(page, value)).toBeVisible();
    await preset(page, value).click();

    await expect(percent(page)).toHaveValue(String(value));
    await expect(preset(page, value)).toHaveAttribute("aria-pressed", "true");
    await expect(perPerson(page)).toHaveText(total);
    await expect(tipRow(page)).toHaveText(tip);
    await expect(totalRow(page)).toHaveText(total);

    for (const other of [10, 15, 18, 20, 25].filter((p) => p !== value)) {
      await expect(preset(page, other)).toHaveAttribute(
        "aria-pressed",
        "false",
      );
    }
  }
});

test("supports a custom decimal percentage", async ({ page }) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "80");
  await percent(page).fill("12.5");

  await expect(perPerson(page)).toHaveText("90.00");
  await expect(tipRowLabel(page)).toHaveText("Tip (12.5%)");
  await expect(tipRow(page)).toHaveText("10.00");
  await expect(totalRow(page)).toHaveText("90.00");
  for (const value of [10, 15, 18, 20, 25]) {
    await expect(preset(page, value)).toHaveAttribute("aria-pressed", "false");
  }
});

test("splits the total and distinguishes a one-person bill", async ({
  page,
}) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "100");
  await people(page).fill("3");

  await expect(perPerson(page)).toHaveText("38.33");
  await expect(resultLabel(page)).toHaveText("Total per person");
  await expect(resultCaption(page)).toHaveText(
    "Tip included and split evenly between 3 people.",
  );
  await expect(peopleRow(page)).toHaveText("3");
  await expect(totalRow(page)).toHaveText("115.00");

  await people(page).fill("1");
  await expect(perPerson(page)).toHaveText("115.00");
  await expect(resultLabel(page)).toHaveText("Total for one person");
  await expect(resultCaption(page)).toHaveText(
    "One person pays the full bill plus tip.",
  );
});

test("recalculates when valid inputs change", async ({ page }) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "100");
  await expect(perPerson(page)).toHaveText("115.00");

  await fillBill(page, "200");
  await expect(perPerson(page)).toHaveText("230.00");

  await percent(page).fill("20");
  await expect(perPerson(page)).toHaveText("240.00");

  await people(page).fill("4");
  await expect(perPerson(page)).toHaveText("60.00");
  await expect(totalRow(page)).toHaveText("240.00");
});

test("supports a zero tip and a zero bill", async ({ page }) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "100");
  await percent(page).fill("0");

  await expect(perPerson(page)).toHaveText("100.00");
  await expect(tipRow(page)).toHaveText("0.00");
  await expect(totalRow(page)).toHaveText("100.00");

  await fillBill(page, "0");
  await expect(perPerson(page)).toHaveText("0.00");
  await expect(totalRow(page)).toHaveText("0.00");
});

test("keeps full precision and rounds only for display", async ({ page }) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "100.05");
  await expect(perPerson(page)).toHaveText("115.06");

  await people(page).fill("3");
  await expect(perPerson(page)).toHaveText("38.35");
  await expect(totalRow(page)).toHaveText("115.06");
});

test("validates empty, negative, fractional, and zero-party input", async ({
  page,
}) => {
  await page.goto("/tip-calculator");

  await calculate(page).click();
  await expect(error(page, "bill")).toContainText("Enter a bill amount.");
  await expect(bill(page)).toHaveAttribute("aria-invalid", "true");
  await expect(bill(page)).toBeFocused();
  await expect(perPerson(page)).toHaveText("—");

  await fillBill(page, "-10");
  await calculate(page).click();
  await expect(error(page, "bill")).toContainText(
    "The bill amount cannot be negative.",
  );
  await expect(bill(page)).toBeFocused();

  await fillBill(page, "100");
  await percent(page).fill("-5");
  await calculate(page).click();
  await expect(error(page, "percent")).toContainText(
    "The tip percentage cannot be negative.",
  );
  await expect(percent(page)).toBeFocused();

  await percent(page).fill("15");
  await people(page).fill("2.5");
  await calculate(page).click();
  await expect(error(page, "people")).toContainText(
    "Enter a whole number of people, not a fraction.",
  );
  await expect(people(page)).toBeFocused();
  await expect(people(page)).toHaveValue("2.5");

  await people(page).fill("0");
  await calculate(page).click();
  await expect(error(page, "people")).toContainText(
    "There must be at least one person.",
  );

  await people(page).fill("");
  await calculate(page).click();
  await expect(error(page, "people")).toContainText(
    "Enter the number of people.",
  );

  await people(page).fill("2");
  await calculate(page).click();
  await expect(error(page, "people")).toBeHidden();
  await expect(perPerson(page)).toHaveText("57.50");
});

test("rejects a result that would not be finite", async ({ page }) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "9".repeat(308));
  await calculate(page).click();

  await expect(formError(page)).toBeVisible();
  await expect(formError(page)).toContainText(
    "These values are too large to calculate. Enter a smaller bill or tip.",
  );
  await expect(perPerson(page)).toHaveText("—");
});

test("reset restores the defaults and clears the result", async ({ page }) => {
  await page.goto("/tip-calculator");
  await fillBill(page, "250");
  await percent(page).fill("22.5");
  await people(page).fill("4");
  await expect(perPerson(page)).toBeVisible();

  await reset(page).click();

  await expect(bill(page)).toHaveValue("");
  await expect(percent(page)).toHaveValue("15");
  await expect(people(page)).toHaveValue("1");
  await expect(preset(page, 15)).toHaveAttribute("aria-pressed", "true");
  await expect(perPerson(page)).toHaveText("—");
  await expect(resultCaption(page)).toHaveText(
    "Enter a bill amount to see the total per person.",
  );
  await expect(billRow(page)).toHaveText("—");
  await expect(bill(page)).toBeFocused();
});

test("is keyboard operable and keeps 44px targets with focus rings", async ({
  page,
  browserName,
}) => {
  await page.goto("/tip-calculator");

  await tabTo(page, browserName, bill(page));
  await ring(bill(page));
  await bill(page).fill("100");

  await tabTo(page, browserName, percent(page));
  await ring(percent(page));

  await tabTo(page, browserName, preset(page, 10));
  await ring(preset(page, 10));
  await page.keyboard.press("Enter");
  await expect(percent(page)).toHaveValue("10");
  await expect(preset(page, 10)).toHaveAttribute("aria-pressed", "true");

  await tabTo(page, browserName, people(page));
  await people(page).fill("2");
  await expect(perPerson(page)).toHaveText("55.00");

  for (const control of [
    bill(page),
    percent(page),
    people(page),
    preset(page, 10),
    calculate(page),
    reset(page),
  ]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  }
});

test("exposes accessible names, groups, and error associations", async ({
  page,
}) => {
  await page.goto("/tip-calculator");

  await expect(page.getByRole("group", { name: "Quick tips" })).toBeVisible();
  await expect(page.getByRole("group", { name: "Range" })).toHaveCount(0);

  const region = page.locator("[data-result-region]");
  await expect(region).toHaveAttribute("aria-live", "polite");

  await expect(people(page)).toHaveAttribute("type", "number");
  await expect(people(page)).toHaveAttribute("min", "1");

  await calculate(page).click();
  const describedBy = await bill(page).getAttribute("aria-describedby");
  expect(describedBy).toContain("tip-error-bill");
  await expect(page.locator("#tip-error-bill")).toContainText(
    "Enter a bill amount.",
  );
  await expect(bill(page)).toBeFocused();
});

test("the Spanish page is localized and formats amounts", async ({ page }) => {
  await page.goto("/es/tip-calculator");

  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de propinas",
  );
  await expect(page.getByLabel("Importe de la cuenta")).toBeVisible();
  await expect(page.getByLabel("Porcentaje de propina")).toBeVisible();
  await expect(page.getByLabel("Número de personas")).toBeVisible();
  await expect(page.getByRole("button", { name: "Calcular" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Restablecer" })).toBeVisible();
  await expect(page.locator('[data-tip-preset="15"]')).toHaveText("15 %");

  await page.getByLabel("Importe de la cuenta").fill("50,50");
  await page.getByLabel("Número de personas").fill("2");

  await expect(perPerson(page)).toHaveText("29,04");
  await expect(tipRow(page)).toHaveText("7,58");
  await expect(totalRow(page)).toHaveText("58,08");
  await expect(tipRowLabel(page)).toHaveText("Propina (15 %)");
  await expect(resultLabel(page)).toHaveText("Total por persona");
  await expect(resultCaption(page)).toHaveText(
    "Propina incluida y repartida a partes iguales entre 2 personas.",
  );

  await page.getByLabel("Número de personas").fill("0");
  await page.getByRole("button", { name: "Calcular" }).click();
  await expect(error(page, "people")).toContainText(
    "Debe haber al menos una persona.",
  );

  await page.screenshot({
    path: "test-results/tip-calculator-es.png",
    fullPage: true,
  });
});

test("keeps the form and result usable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/tip-calculator");
  await fillBill(page, "1234.56");
  await people(page).fill("7");

  await expect(perPerson(page)).toHaveText("202.82");

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);

  for (const value of [10, 15, 18, 20, 25]) {
    await expect(preset(page, value)).toBeVisible();
  }
  await expect(perPerson(page)).toBeVisible();
  await expect(totalRow(page)).toBeVisible();

  await page.screenshot({
    path: "test-results/tip-calculator-320.png",
    fullPage: true,
  });
});

test("never transmits or stores bill, tip, or party size", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(`${request.url()} ${request.postData() ?? ""}`);
  });

  await page.goto("/tip-calculator");
  await fillBill(page, "9876.54");
  await percent(page).fill("17.5");
  await people(page).fill("3");
  await expect(perPerson(page)).toHaveText("3,868.31");
  await page.waitForTimeout(300);

  for (const value of ["9876.54", "1,728.39", "3,868.31"]) {
    expect(
      requests.some((request) => request.includes(value)),
      "calculation values must never appear in a request URL or body",
    ).toBe(false);
  }

  const origin = new URL(page.url()).origin;
  expect(
    requests.every((request) => request.startsWith(origin)),
    "the calculator must not call a third-party service",
  ).toBe(true);

  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: localStorage,
      session: sessionStorage,
      cookies: document.cookie,
    }),
  );
  for (const value of ["9876.54", "1,728.39", "3,868.31"]) {
    expect(storage).not.toContain(value);
  }
});

test("exposes canonical, alternates, structured data, and sitemap entries", async ({
  page,
  request,
}) => {
  await page.goto("/tip-calculator/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/tip-calculator/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"]'),
  ).toHaveAttribute("href", "https://appkitx.com/tip-calculator/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/tip-calculator/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", "https://appkitx.com/tip-calculator/");

  const documents = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "")),
    );

  const breadcrumb = documents.find(
    (document) => document["@type"] === "BreadcrumbList",
  );
  expect(breadcrumb).toBeDefined();

  const application = documents.find(
    (document) => document["@type"] === "WebApplication",
  );
  expect(application).toMatchObject({
    name: "Tip Calculator",
    url: "https://appkitx.com/tip-calculator/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });
  expect(application).not.toHaveProperty("aggregateRating");
  expect(application).not.toHaveProperty("offers");

  await page.goto("/es/tip-calculator/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/es/tip-calculator/",
  );

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(100);
  expect(urls).toContain("https://appkitx.com/tip-calculator/");
  expect(urls).toContain("https://appkitx.com/es/tip-calculator/");
  expect(sitemap).not.toContain("pc-builder");

  expect((await request.get("/pc-builder/")).status()).toBe(404);
  expect((await request.get("/es/pc-builder/")).status()).toBe(404);
});

test("is discoverable from the category, homepage, and search", async ({
  page,
}) => {
  await page.goto("/calculators/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /Tip Calculator/ }),
  ).toHaveAttribute("href", "/tip-calculator/");

  await page.goto("/es/calculators/");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /Calculadora de propinas/ }),
  ).toHaveAttribute("href", "/es/tip-calculator/");

  await page.goto("/");
  await expect(
    page.locator("#tools").getByRole("link", { name: "Tip Calculator" }),
  ).toHaveAttribute("href", "/tip-calculator/");

  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("tip calculator");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Tip Calculator");
  await expect(page.getByRole("option")).toHaveAttribute(
    "href",
    "/tip-calculator/",
  );
});

test("renders without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (failure) => errors.push(String(failure)));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/tip-calculator");
  await fillBill(page, "120");
  await people(page).fill("3");
  await preset(page, 20).click();
  await percent(page).fill("18.5");
  await reset(page).click();

  expect(errors).toEqual([]);
});
