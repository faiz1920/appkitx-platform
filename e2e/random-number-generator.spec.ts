import { expect, test, type Locator, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";
import { tabTo } from "./keyboard";

/*
 * Random Number Generator: inclusive ranges, duplicate and unique batches,
 * display-only sorting, validation, per-value and batch copy, reset,
 * keyboard behavior, localization, privacy, SEO, discovery, the unsupported
 * browser state, and 320px layout.
 */

const min = (page: Page) => page.getByLabel("Minimum", { exact: true });
const max = (page: Page) => page.getByLabel("Maximum", { exact: true });
const quantity = (page: Page) => page.getByLabel("How many numbers");
const generate = (page: Page) =>
  page.getByRole("button", { name: "Generate numbers" });
const reset = (page: Page) => page.getByRole("button", { name: "Reset" });
const copyAll = (page: Page) => page.getByRole("button", { name: "Copy all" });
const uniqueSwitch = (page: Page) =>
  page.getByRole("switch", { name: "Unique numbers" });
const sortSwitch = (page: Page) =>
  page.getByRole("switch", { name: "Sort ascending" });
const rows = (page: Page) => page.locator("[data-rng-list] li");
const values = (page: Page) => page.locator("[data-rng-list] [data-rng-value]");
const count = (page: Page) => page.locator("[data-rng-count]");
const empty = (page: Page) => page.locator("[data-rng-empty]");
const feedback = (page: Page) => page.locator("[data-rng-feedback]");
const error = (page: Page, field: "min" | "max" | "quantity") =>
  page.locator(`[data-error-for="${field}"]`);

const setRange = async (
  page: Page,
  minimum: string,
  maximum: string,
  amount: string,
) => {
  await min(page).fill(minimum);
  await max(page).fill(maximum);
  await quantity(page).fill(amount);
};

const generateBatch = async (
  page: Page,
  minimum: string,
  maximum: string,
  amount: number,
) => {
  await setRange(page, minimum, maximum, String(amount));
  await generate(page).click();
  await expect(rows(page)).toHaveCount(amount);
};

const numbers = async (page: Page): Promise<number[]> =>
  (await values(page).allInnerTexts()).map((value) => Number(value.trim()));

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

test("loads with the empty state and no automatic generation", async ({
  page,
}) => {
  await page.goto("/random-number-generator");

  await expect(page).toHaveTitle("Random Number Generator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Random Number Generator",
  );

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(breadcrumb.getByText("Random Number Generator")).toBeVisible();

  await expect(min(page)).toHaveValue("1");
  await expect(max(page)).toHaveValue("100");
  await expect(quantity(page)).toHaveValue("1");
  await expect(uniqueSwitch(page)).not.toBeChecked();
  await expect(sortSwitch(page)).not.toBeChecked();

  await expect(rows(page)).toHaveCount(0);
  await expect(empty(page)).toBeVisible();
  await expect(copyAll(page)).toBeDisabled();
  await expect(count(page)).toHaveText("");
  await expect(feedback(page)).toBeHidden();
  await expect(page.locator("[data-rng-unsupported]")).toBeHidden();
});

test("generates the requested batch inside the inclusive range", async ({
  page,
}) => {
  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "6", 50);

  await expect(count(page)).toHaveText("50 numbers generated");
  await expect(empty(page)).toBeHidden();
  await expect(copyAll(page)).toBeEnabled();

  const batch = await numbers(page);
  expect(batch).toHaveLength(50);
  for (const value of batch) {
    expect(Number.isInteger(value)).toBe(true);
    expect(value).toBeGreaterThanOrEqual(1);
    expect(value).toBeLessThanOrEqual(6);
  }

  await page.screenshot({
    path: "test-results/random-number-generator-en.png",
    fullPage: true,
  });
});

test("returns the same value when minimum equals maximum", async ({ page }) => {
  await page.goto("/random-number-generator");
  await generateBatch(page, "7", "7", 3);

  expect(await numbers(page)).toEqual([7, 7, 7]);
  await expect(count(page)).toHaveText("3 numbers generated");
});

test("supports negative values and ranges that cross zero", async ({
  page,
}) => {
  await page.goto("/random-number-generator");
  await page.getByText("Unique numbers", { exact: true }).click();
  await expect(uniqueSwitch(page)).toBeChecked();

  await generateBatch(page, "-1", "1", 3);

  expect([...(await numbers(page))].sort((a, b) => a - b)).toEqual([-1, 0, 1]);
});

test("validates required values, range order, and quantity bounds", async ({
  page,
}) => {
  await page.goto("/random-number-generator");

  await min(page).fill("");
  await generate(page).click();
  await expect(error(page, "min")).toContainText("Enter a minimum value.");
  await expect(min(page)).toHaveAttribute("aria-invalid", "true");
  await expect(min(page)).toBeFocused();
  await expect(rows(page)).toHaveCount(0);

  await min(page).fill("1");
  await max(page).fill("");
  await generate(page).click();
  await expect(error(page, "max")).toContainText("Enter a maximum value.");
  await expect(max(page)).toBeFocused();

  await max(page).fill("1");
  await min(page).fill("10");
  await generate(page).click();
  await expect(error(page, "max")).toContainText(
    "Maximum must be greater than or equal to the minimum.",
  );
  await expect(max(page)).toBeFocused();
  await expect(rows(page)).toHaveCount(0);

  await min(page).fill("1");
  for (const invalid of ["0", "101", "1.5"]) {
    await quantity(page).fill(invalid);
    await generate(page).click();
    await expect(error(page, "quantity")).toContainText(
      "Enter a whole number from 1 to 100.",
    );
    await expect(quantity(page)).toHaveAttribute("aria-invalid", "true");
    await expect(quantity(page)).toBeFocused();
    await expect(rows(page)).toHaveCount(0);
    /* The rejected value stays as typed. */
    await expect(quantity(page)).toHaveValue(invalid);
  }

  await quantity(page).fill("2");
  await expect(error(page, "quantity")).toBeHidden();
  await expect(quantity(page)).not.toHaveAttribute("aria-invalid");
  await generate(page).click();
  await expect(rows(page)).toHaveCount(2);
});

test("unique mode returns distinct values for a full range", async ({
  page,
}) => {
  await page.goto("/random-number-generator");
  await page.getByText("Unique numbers", { exact: true }).click();
  await expect(uniqueSwitch(page)).toBeChecked();

  await generateBatch(page, "1", "10", 10);

  const batch = await numbers(page);
  expect(new Set(batch).size).toBe(10);
  expect([...batch].sort((a, b) => a - b)).toEqual([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
});

test("unique mode rejects a quantity larger than the range", async ({
  page,
}) => {
  await page.goto("/random-number-generator");
  await page.getByText("Unique numbers", { exact: true }).click();

  await setRange(page, "1", "5", "6");
  await generate(page).click();

  await expect(error(page, "quantity")).toContainText(
    "Unique mode needs at least 6 possible values. This range has 5.",
  );
  await expect(quantity(page)).toBeFocused();
  await expect(rows(page)).toHaveCount(0);
  await expect(empty(page)).toBeVisible();
});

test("sorting changes display order only and never regenerates values", async ({
  page,
}) => {
  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "100", 20);

  const original = await numbers(page);
  await page.getByText("Sort ascending", { exact: true }).click();
  await expect(sortSwitch(page)).toBeChecked();

  const sorted = await numbers(page);
  expect(sorted).toHaveLength(20);
  for (let index = 1; index < sorted.length; index += 1) {
    expect(sorted[index]).toBeGreaterThanOrEqual(sorted[index - 1] ?? 0);
  }
  expect([...sorted].sort((a, b) => a - b)).toEqual(
    [...original].sort((a, b) => a - b),
  );
  await expect(count(page)).toHaveText("20 numbers generated");

  await page.getByText("Sort ascending", { exact: true }).click();
  await expect(sortSwitch(page)).not.toBeChecked();
  expect(await numbers(page)).toEqual(original);
});

test("generating again replaces the batch with a new one", async ({ page }) => {
  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "1000000", 20);
  const first = await numbers(page);

  await generate(page).click();
  await expect(rows(page)).toHaveCount(20);

  const second = await numbers(page);
  expect(second).not.toEqual(first);
  await expect(count(page)).toHaveText("20 numbers generated");
});

test("allows duplicate values when unique mode is off", async ({ page }) => {
  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "3", 100);

  const batch = await numbers(page);
  expect(batch).toHaveLength(100);
  expect(new Set(batch).size).toBeLessThan(100);
});

test("copies one generated number from its row", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "100", 3);

  const target = (await values(page).nth(1).innerText()).trim();
  const button = page.getByRole("button", { name: "Copy number 2" });
  await button.click();

  await expect(feedback(page)).toBeVisible();
  await expect(feedback(page)).toHaveText("Copied to clipboard.");
  await expect(feedback(page)).toHaveClass(/text-success/);
  await expect(button.locator("[data-rng-copied-icon]")).toBeVisible();

  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe(target);
});

test("copies the whole batch in the displayed order", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "100", 10);

  await page.getByText("Sort ascending", { exact: true }).click();
  const displayed = await values(page).allInnerTexts();
  await copyAll(page).click();

  await expect(feedback(page)).toHaveText("Copied to clipboard.");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toBe(displayed.map((value) => value.trim()).join("\n"));
});

test("reports a clipboard failure without losing the values", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: () => Promise.reject(new Error("permission denied")),
      },
    });
  });
  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "10", 3);

  await copyAll(page).click();

  await expect(feedback(page)).toBeVisible();
  await expect(feedback(page)).toHaveText(
    "Copy failed — select the number and copy it manually.",
  );
  await expect(feedback(page)).toHaveClass(/text-error/);
  await expect(rows(page)).toHaveCount(3);
});

test("reset restores the defaults and clears the results", async ({ page }) => {
  await page.goto("/random-number-generator");
  await setRange(page, "-20", "20", "5");
  await page.getByText("Unique numbers", { exact: true }).click();
  await page.getByText("Sort ascending", { exact: true }).click();
  await generate(page).click();
  await expect(rows(page)).toHaveCount(5);

  await reset(page).click();

  await expect(min(page)).toHaveValue("1");
  await expect(max(page)).toHaveValue("100");
  await expect(quantity(page)).toHaveValue("1");
  await expect(uniqueSwitch(page)).not.toBeChecked();
  await expect(sortSwitch(page)).not.toBeChecked();
  await expect(rows(page)).toHaveCount(0);
  await expect(empty(page)).toBeVisible();
  await expect(copyAll(page)).toBeDisabled();
  await expect(count(page)).toHaveText("");
  await expect(min(page)).toBeFocused();
});

test("is keyboard operable and keeps 44px targets with focus rings", async ({
  page,
  browserName,
}) => {
  await page.goto("/random-number-generator");

  await tabTo(page, browserName, min(page));
  await ring(min(page));
  await min(page).fill("1");

  await tabTo(page, browserName, max(page));
  await ring(max(page));
  await max(page).fill("10");

  await tabTo(page, browserName, quantity(page));
  await ring(quantity(page));
  await quantity(page).fill("3");

  await tabTo(page, browserName, uniqueSwitch(page));
  const uniqueLabel = page.locator("label:has(#rng-unique)");
  await ring(uniqueSwitch(page).locator(".."));
  await page.keyboard.press("Space");
  await expect(uniqueSwitch(page)).toBeChecked();

  await tabTo(page, browserName, generate(page));
  await ring(generate(page));
  await page.keyboard.press("Enter");

  await expect(rows(page)).toHaveCount(3);
  const batch = await numbers(page);
  expect(new Set(batch).size).toBe(3);

  for (const button of [generate(page), reset(page), copyAll(page)]) {
    const box = await button.boundingBox();
    if (!box) throw new Error("button is not visible");
    expect(box.height).toBeGreaterThanOrEqual(44);
  }

  const rowButton = page.getByRole("button", { name: "Copy number 1" });
  const rowBox = await rowButton.boundingBox();
  if (!rowBox) throw new Error("row copy button is not visible");
  expect(rowBox.height).toBeGreaterThanOrEqual(44);
  expect(rowBox.width).toBeGreaterThanOrEqual(44);

  const toggleBox = await uniqueLabel.boundingBox();
  if (!toggleBox) throw new Error("switch is not visible");
  /* Firefox reports 43.99997 for the 2.75rem (44px) target. */
  expect(Math.round(toggleBox.height)).toBeGreaterThanOrEqual(44);
});

test("the Spanish page is localized and generates numbers", async ({
  page,
}) => {
  await page.goto("/es/random-number-generator");

  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Generador de números aleatorios",
  );
  await expect(page.getByLabel("Mínimo")).toBeVisible();
  await expect(page.getByLabel("Máximo")).toBeVisible();
  await expect(page.getByLabel("Cuántos números")).toBeVisible();
  await expect(
    page.getByRole("switch", { name: "Números únicos" }),
  ).toBeVisible();
  await expect(
    page.getByRole("switch", { name: "Orden ascendente" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Generar números" }),
  ).toBeVisible();
  await expect(page.getByText("Aún no hay números")).toBeVisible();

  await page.getByLabel("Mínimo").fill("-5");
  await page.getByLabel("Máximo").fill("5");
  await page.getByLabel("Cuántos números").fill("5");
  await page.getByRole("button", { name: "Generar números" }).click();

  await expect(rows(page)).toHaveCount(5);
  await expect(count(page)).toHaveText("5 números generados");
  await expect(page.getByRole("button", { name: "Copiar todo" })).toBeEnabled();
  await expect(
    page.getByRole("button", { name: "Copiar número 1" }),
  ).toBeVisible();

  await page.getByLabel("Cuántos números").fill("0");
  await page.getByRole("button", { name: "Generar números" }).click();
  await expect(error(page, "quantity")).toContainText(
    "Introduce un número entero del 1 al 100.",
  );

  await page.goto("/es/random-number-generator");
  await page.getByLabel("Cuántos números").fill("3");
  await page.getByRole("button", { name: "Generar números" }).click();
  await expect(rows(page)).toHaveCount(3);
  await expect(page.getByRole("button", { name: "Restablecer" })).toBeVisible();

  await page.screenshot({
    path: "test-results/random-number-generator-es.png",
    fullPage: true,
  });
});

test("keeps results inside the viewport at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });

  for (const path of [
    "/random-number-generator",
    "/es/random-number-generator",
  ]) {
    await page.goto(path);
    const generateLabel = path.startsWith("/es/")
      ? "Generar números"
      : "Generate numbers";
    await page.locator("[data-rng-min]").fill("1");
    await page.locator("[data-rng-max]").fill("1000");
    await page.locator("[data-rng-quantity]").fill("100");
    await page.getByRole("button", { name: generateLabel }).click();
    await expect(rows(page)).toHaveCount(100);

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, `${path} overflows horizontally`).toBeLessThanOrEqual(0);
    await expect(values(page).first()).toBeVisible();
    await expect(page.locator("[data-rng-copy-all]")).toBeVisible();
  }

  await page.screenshot({
    path: "test-results/random-number-generator-320.png",
    fullPage: true,
  });
});

test("never transmits or stores generated values", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(`${request.url()} ${request.postData() ?? ""}`);
  });

  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "1000000", 20);
  const generated = await values(page).allInnerTexts();
  await page.getByText("Unique numbers", { exact: true }).click();
  await page.waitForTimeout(300);

  for (const value of generated) {
    expect(
      requests.some((request) => request.includes(value)),
      "generated numbers must never appear in a request URL or body",
    ).toBe(false);
  }

  const origin = new URL(page.url()).origin;
  expect(
    requests.every((request) => request.startsWith(origin)),
    "number generation must not call a third-party service",
  ).toBe(true);

  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: localStorage,
      session: sessionStorage,
      cookies: document.cookie,
    }),
  );
  for (const value of generated) expect(storage).not.toContain(value);
});

test("disables generation when Web Crypto is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window.crypto, "getRandomValues", {
      configurable: true,
      value: undefined,
    });
  });
  await page.goto("/random-number-generator");

  const alert = page.locator("[data-rng-unsupported]");
  await expect(alert).toBeVisible();
  await expect(alert).toHaveAttribute("role", "alert");
  await expect(alert).toContainText("Random generation is unavailable");
  await expect(generate(page)).toBeDisabled();
  await expect(empty(page)).toBeVisible();
  await expect(rows(page)).toHaveCount(0);
});

test("exposes canonical, alternates, structured data, and sitemap entries", async ({
  page,
  request,
}) => {
  await page.goto("/random-number-generator/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/random-number-generator/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"]'),
  ).toHaveAttribute("href", "https://appkitx.com/random-number-generator/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/random-number-generator/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", "https://appkitx.com/random-number-generator/");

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
    name: "Random Number Generator",
    url: "https://appkitx.com/random-number-generator/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });
  expect(application).not.toHaveProperty("aggregateRating");
  expect(application).not.toHaveProperty("offers");

  await page.goto("/es/random-number-generator/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/es/random-number-generator/",
  );

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(100);
  expect(urls).toContain("https://appkitx.com/random-number-generator/");
  expect(urls).toContain("https://appkitx.com/es/random-number-generator/");
  expect(sitemap).not.toContain("pc-builder");

  expect((await request.get("/pc-builder/")).status()).toBe(404);
  expect((await request.get("/es/pc-builder/")).status()).toBe(404);
});

test("is discoverable from the category, homepage, and search", async ({
  page,
}) => {
  await page.goto("/developer-tools/");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /Random Number Generator/ }),
  ).toHaveAttribute("href", "/random-number-generator/");

  await page.goto("/es/developer-tools/");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /Generador de números aleatorios/ }),
  ).toHaveAttribute("href", "/es/random-number-generator/");

  await page.goto("/");
  await expect(
    page
      .locator("#tools")
      .getByRole("link", { name: "Random Number Generator" }),
  ).toHaveAttribute("href", "/random-number-generator/");

  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("random number");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText(
    "Random Number Generator",
  );
  await expect(page.getByRole("option")).toHaveAttribute(
    "href",
    "/random-number-generator/",
  );
});

test("renders without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (failure) => errors.push(String(failure)));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/random-number-generator");
  await generateBatch(page, "1", "100", 10);
  await page.getByText("Sort ascending", { exact: true }).click();
  await page.getByText("Unique numbers", { exact: true }).click();
  await reset(page).click();

  expect(errors).toEqual([]);
});
