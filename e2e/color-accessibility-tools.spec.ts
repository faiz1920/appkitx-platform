import { expect, test, type Locator, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";
import { tabTo } from "./keyboard";

/*
 * Color & Accessibility cluster: contrast checker, color converter, color
 * vision simulator, the category page, localization, keyboard/focus/targets,
 * privacy, structured data, sitemap, discovery, and 320px layout.
 */

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

const contrast = {
  foreground: (page: Page) => page.locator("[data-foreground]"),
  background: (page: Page) => page.locator("[data-background]"),
  foregroundPicker: (page: Page) => page.locator("[data-foreground-picker]"),
  backgroundPicker: (page: Page) => page.locator("[data-background-picker]"),
  ratio: (page: Page) => page.locator("[data-contrast-ratio]"),
  check: (page: Page, name: string) => page.locator(`[data-check-${name}]`),
  swap: (page: Page) => page.getByRole("button", { name: "Swap colors" }),
  reset: (page: Page) => page.getByRole("button", { name: "Reset" }),
  copy: (page: Page) => page.getByRole("button", { name: "Copy result" }),
  preview: (page: Page) => page.locator("[data-preview-surface]"),
  previewBg: (page: Page) => page.locator("[data-preview-bg]"),
  previewNormal: (page: Page) => page.locator('[data-preview-text="normal"]'),
  error: (page: Page, field: "foreground" | "background") =>
    page.locator(`[data-error-${field}]`),
};

const converter = {
  input: (page: Page) => page.locator("[data-color-input]"),
  picker: (page: Page) => page.locator("[data-color-picker]"),
  preview: (page: Page) => page.locator("[data-color-preview]"),
  previewRect: (page: Page) => page.locator("[data-color-preview-rect]"),
  output: (page: Page, format: "hex" | "rgb" | "hsl") =>
    page.locator(`[data-output="${format}"]`),
  copy: (page: Page, label: string) =>
    page.getByRole("button", { name: `Copy ${label}` }),
  reset: (page: Page) => page.getByRole("button", { name: "Reset" }),
  error: (page: Page) => page.locator("[data-error]"),
};

const simulator = {
  input: (page: Page, slot: string) =>
    page.locator(`[data-sim-input="${slot}"]`),
  picker: (page: Page, slot: string) =>
    page.locator(`[data-sim-picker="${slot}"]`),
  simulated: (page: Page, type: string, slot: string) =>
    page.locator(`[data-simulated-hex="${type}-${slot}"]`),
  original: (page: Page, slot: string) =>
    page.locator(`[data-original-hex="${slot}"]`),
  error: (page: Page, slot: string) => page.locator(`[data-error="${slot}"]`),
  reset: (page: Page) => page.getByRole("button", { name: "Reset" }),
  status: (page: Page) => page.locator("[data-live-status]"),
};

test("color contrast checker loads with accessible defaults and live results", async ({
  page,
}) => {
  await page.goto("/color-contrast-checker");

  await expect(page).toHaveTitle("Color Contrast Checker — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Color Contrast Checker",
  );
  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(breadcrumb.getByText("Color Contrast Checker")).toBeVisible();

  await expect(contrast.foreground(page)).toHaveValue("#0f172a");
  await expect(contrast.background(page)).toHaveValue("#ffffff");
  await expect(contrast.ratio(page)).toHaveText("17.85:1");
  await expect(contrast.check(page, "normal-aa")).toHaveText("AA Pass");
  await expect(contrast.check(page, "normal-aaa")).toHaveText("AAA Pass");
  await expect(contrast.check(page, "large-aa")).toHaveText("AA Pass");
  await expect(contrast.check(page, "large-aaa")).toHaveText("AAA Pass");
  await expect(contrast.check(page, "non-text-aa")).toHaveText("AA Pass");
  await expect(contrast.previewBg(page)).toHaveAttribute("fill", "#FFFFFF");
  await expect(contrast.previewNormal(page)).toHaveAttribute("fill", "#0F172A");
  await expect(contrast.copy(page)).toBeEnabled();
  await expect(page.locator("[data-ratio-caption]")).toHaveText(
    "Foreground against background",
  );

  await page.screenshot({
    path: "test-results/color-contrast-checker-en.png",
    fullPage: true,
  });
});

test("contrast checker updates thresholds, swaps, resets, and copies the ratio", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/color-contrast-checker");

  await contrast.foreground(page).fill("#777777");
  await expect(contrast.ratio(page)).toHaveText("4.48:1");
  await expect(contrast.check(page, "normal-aa")).toHaveText("AA Fail");
  await expect(contrast.check(page, "normal-aaa")).toHaveText("AAA Fail");
  await expect(contrast.check(page, "large-aa")).toHaveText("AA Pass");
  await expect(contrast.check(page, "large-aaa")).toHaveText("AAA Fail");
  await expect(contrast.check(page, "non-text-aa")).toHaveText("AA Pass");
  await expect(contrast.previewBg(page)).toHaveAttribute("fill", "#FFFFFF");
  await expect(contrast.previewNormal(page)).toHaveAttribute("fill", "#777777");

  await contrast.foreground(page).fill("#767676");
  await expect(contrast.ratio(page)).toHaveText("4.54:1");
  await expect(contrast.check(page, "normal-aa")).toHaveText("AA Pass");
  await expect(contrast.check(page, "normal-aaa")).toHaveText("AAA Fail");
  await expect(contrast.check(page, "large-aaa")).toHaveText("AAA Pass");

  await contrast.swap(page).click();
  await expect(contrast.foreground(page)).toHaveValue("#ffffff");
  await expect(contrast.background(page)).toHaveValue("#767676");
  await expect(contrast.ratio(page)).toHaveText("4.54:1");
  await expect(contrast.previewBg(page)).toHaveAttribute("fill", "#767676");

  await contrast.copy(page).click();
  await expect(contrast.copy(page)).toBeEnabled();
  await expect(page.getByText("Copied to clipboard.")).toBeVisible();
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe("4.54:1");

  await contrast.reset(page).click();
  await expect(contrast.foreground(page)).toHaveValue("#0f172a");
  await expect(contrast.background(page)).toHaveValue("#ffffff");
  await expect(contrast.ratio(page)).toHaveText("17.85:1");
  await expect(contrast.foreground(page)).toBeFocused();
});

test("contrast checker validates hex fields and syncs native color pickers", async ({
  page,
}) => {
  await page.goto("/color-contrast-checker");

  await contrast.foreground(page).fill("#12");
  await expect(contrast.error(page, "foreground")).toBeVisible();
  await expect(contrast.error(page, "foreground")).toContainText(
    "Use a 3- or 6-digit hex color",
  );
  await expect(contrast.foreground(page)).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(contrast.ratio(page)).toHaveText("—");
  await expect(contrast.copy(page)).toBeDisabled();

  await contrast.foreground(page).fill("");
  await expect(contrast.error(page, "foreground")).toContainText(
    "Enter a foreground hex color.",
  );

  await contrast.foreground(page).fill("#094");
  await expect(contrast.error(page, "foreground")).toBeHidden();
  await expect(contrast.foregroundPicker(page)).toHaveValue("#009944");
  await expect(contrast.ratio(page)).toHaveText("3.72:1");

  await contrast.backgroundPicker(page).evaluate((el) => {
    const input = el as HTMLInputElement;
    input.value = "#000000";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await expect(contrast.background(page)).toHaveValue("#000000");
  await expect(contrast.ratio(page)).toHaveText("5.64:1");
});

test("color converter converts live, validates, copies, and resets", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/color-converter");

  await expect(page).toHaveTitle("Color Converter — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Color Converter",
  );
  await expect(converter.input(page)).toHaveValue("#0f766e");
  await expect(converter.output(page, "hex")).toHaveText("#0F766E");
  await expect(converter.output(page, "rgb")).toHaveText("rgb(15, 118, 110)");
  await expect(converter.output(page, "hsl")).toHaveText(
    "hsl(175.34, 77.44%, 26.08%)",
  );
  await expect(converter.preview(page)).toHaveAttribute(
    "aria-label",
    "Preview: #0F766E",
  );
  await expect(converter.previewRect(page)).toHaveAttribute("fill", "#0F766E");

  await page.screenshot({
    path: "test-results/color-converter-en.png",
    fullPage: true,
  });

  await converter.input(page).fill("rgba(255, 0, 128, 0.5)");
  await expect(converter.output(page, "hex")).toHaveText("#FF008080");
  await expect(converter.output(page, "rgb")).toHaveText(
    "rgba(255, 0, 128, 0.5)",
  );
  await expect(converter.output(page, "hsl")).toHaveText(
    "hsla(329.88, 100%, 50%, 0.5)",
  );
  await expect(converter.previewRect(page)).toHaveAttribute(
    "fill",
    "#FF008080",
  );

  await converter.input(page).fill("rgb(300, 0, 0)");
  await expect(converter.error(page)).toBeVisible();
  await expect(converter.error(page)).toContainText("outside the valid range");
  await expect(converter.output(page, "hex")).toHaveText("—");
  await expect(converter.copy(page, "HEX")).toBeDisabled();

  await converter.input(page).fill("");
  await expect(converter.error(page)).toContainText("Enter a color value.");
  await expect(converter.preview(page)).toHaveAttribute(
    "aria-label",
    "Preview",
  );

  await converter.picker(page).evaluate((el) => {
    const input = el as HTMLInputElement;
    input.value = "#ff0000";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await expect(converter.input(page)).toHaveValue("#ff0000");
  await expect(converter.output(page, "hex")).toHaveText("#FF0000");
  await expect(converter.output(page, "rgb")).toHaveText("rgb(255, 0, 0)");
  await expect(converter.output(page, "hsl")).toHaveText("hsl(0, 100%, 50%)");

  await converter.reset(page).click();
  await expect(converter.input(page)).toHaveValue("#0f766e");
  await expect(converter.input(page)).toBeFocused();

  await converter.copy(page, "HEX").click();
  await expect(page.getByText("Copied to clipboard.")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "#0F766E",
  );
});

test("color blindness simulator updates all four simulations and validates hex", async ({
  page,
}) => {
  await page.goto("/color-blindness-simulator");

  await expect(page).toHaveTitle("Color Blindness Simulator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Color Blindness Simulator",
  );
  await expect(
    page.getByRole("heading", { level: 2, name: "Protanopia" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Deuteranopia" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Tritanopia" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Achromatopsia" }),
  ).toBeVisible();

  await expect(simulator.original(page, "primary")).toHaveText("#0F766E");
  await expect(simulator.simulated(page, "protanopia", "primary")).toHaveText(
    "#6F6F6E",
  );
  await expect(simulator.simulated(page, "deuteranopia", "primary")).toHaveText(
    "#62656F",
  );
  await expect(page.locator('[data-sample-bg="protanopia"]')).toHaveAttribute(
    "fill",
    "#FFFFFF",
  );
  await expect(page.locator('[data-sample-text="protanopia"]')).toHaveAttribute(
    "fill",
    "#10192B",
  );

  await page.screenshot({
    path: "test-results/color-blindness-simulator-en.png",
    fullPage: true,
  });

  await simulator.input(page, "primary").fill("#ff0000");
  await expect(simulator.original(page, "primary")).toHaveText("#FF0000");
  await expect(simulator.simulated(page, "protanopia", "primary")).toHaveText(
    "#6D5F00",
  );
  await expect(simulator.simulated(page, "deuteranopia", "primary")).toHaveText(
    "#A39000",
  );
  await expect(simulator.simulated(page, "tritanopia", "primary")).toHaveText(
    "#FF000F",
  );
  await expect(
    simulator.simulated(page, "achromatopsia", "primary"),
  ).toHaveText("#7F7F7F");
  await expect(simulator.status(page)).toHaveText("Palette updated.");

  await simulator.input(page, "secondary").fill("#12");
  await expect(simulator.error(page, "secondary")).toBeVisible();
  await expect(simulator.error(page, "secondary")).toContainText(
    "3- or 6-digit hex color",
  );
  await expect(simulator.input(page, "secondary")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(simulator.original(page, "secondary")).toHaveText("#F59E0B");

  await simulator.input(page, "secondary").fill("#0f0");
  await expect(simulator.error(page, "secondary")).toBeHidden();
  await expect(simulator.original(page, "secondary")).toHaveText("#00FF00");
  await expect(simulator.simulated(page, "protanopia", "secondary")).toHaveText(
    "#FFE500",
  );

  await simulator.picker(page, "text").evaluate((el) => {
    const input = el as HTMLInputElement;
    input.value = "#ffffff";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await expect(simulator.input(page, "text")).toHaveValue("#ffffff");
  await expect(simulator.original(page, "text")).toHaveText("#FFFFFF");

  await simulator.reset(page).click();
  await expect(simulator.input(page, "primary")).toHaveValue("#0f766e");
  await expect(simulator.original(page, "primary")).toHaveText("#0F766E");
  await expect(simulator.input(page, "primary")).toBeFocused();
});

test("the color & accessibility category page is localized and linked", async ({
  page,
}) => {
  const response = await page.goto("/color-accessibility/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Color & Accessibility",
  );
  await expect(
    page.getByRole("main").getByRole("heading", { level: 2 }),
  ).toHaveText("Free color & accessibility tools");

  const cards = page
    .getByRole("main")
    .getByRole("link")
    .filter({ hasText: "Open tool" });
  await expect(cards).toHaveCount(3);
  await expect(cards.nth(0)).toContainText("Color Contrast Checker");
  await expect(cards.nth(0)).toHaveAttribute(
    "href",
    "/color-contrast-checker/",
  );
  await expect(cards.nth(1)).toContainText("Color Converter");
  await expect(cards.nth(1)).toHaveAttribute("href", "/color-converter/");
  await expect(cards.nth(2)).toContainText("Color Blindness Simulator");
  await expect(cards.nth(2)).toHaveAttribute(
    "href",
    "/color-blindness-simulator/",
  );

  await page.screenshot({
    path: "test-results/category-color-accessibility-en.png",
    fullPage: true,
  });

  await page.goto("/es/color-accessibility/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Color y accesibilidad",
  );
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /Comprobador de contraste/ }),
  ).toHaveAttribute("href", "/es/color-contrast-checker/");

  await page.goto("/");
  await expect(
    page
      .locator("#categories")
      .getByRole("link", { name: "Color & Accessibility" }),
  ).toHaveAttribute("href", "/color-accessibility/");

  await page.goto("/color-contrast-checker");
  await expect(
    page.locator("[data-related-tools]").getByRole("link", {
      name: /Color Converter/,
    }),
  ).toHaveAttribute("href", "/color-converter/");
});

test("Spanish color tool pages are localized", async ({ page }) => {
  await page.goto("/es/color-contrast-checker");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Comprobador de contraste de color",
  );
  await expect(
    page.getByLabel("Color de primer plano", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByLabel("Color de fondo", { exact: true }),
  ).toBeVisible();
  await expect(contrast.ratio(page)).toHaveText("17,85:1");
  await expect(contrast.check(page, "normal-aa")).toHaveText("AA Cumple");
  await expect(
    page.getByRole("button", { name: "Intercambiar colores" }),
  ).toBeVisible();

  await page.goto("/es/color-converter");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Conversor de color",
  );
  await expect(page.getByLabel("Valor de color")).toHaveValue("#0f766e");
  await expect(page.getByLabel("Elegir color")).toBeVisible();
  await expect(converter.output(page, "rgb")).toHaveText("rgb(15, 118, 110)");

  await page.goto("/es/color-blindness-simulator");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Simulador de daltonismo",
  );
  await expect(page.getByLabel("Primario", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: "Protanopía" }),
  ).toBeVisible();
});

test("color tools are keyboard operable with focus rings and 44px targets", async ({
  page,
  browserName,
}) => {
  await page.goto("/color-contrast-checker");
  if (browserName !== "webkit") {
    await tabTo(page, browserName, contrast.foregroundPicker(page));
    await ring(contrast.foregroundPicker(page));
  }
  await tabTo(page, browserName, contrast.foreground(page));
  await ring(contrast.foreground(page));
  if (browserName !== "webkit") {
    await tabTo(page, browserName, contrast.backgroundPicker(page));
    await ring(contrast.backgroundPicker(page));
  }
  await tabTo(page, browserName, contrast.background(page));
  await ring(contrast.background(page));
  await tabTo(page, browserName, contrast.swap(page));
  await ring(contrast.swap(page));
  await tabTo(page, browserName, contrast.reset(page));
  await ring(contrast.reset(page));

  for (const control of [
    contrast.foregroundPicker(page),
    contrast.foreground(page),
    contrast.backgroundPicker(page),
    contrast.background(page),
    contrast.swap(page),
    contrast.reset(page),
  ]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  }

  await page.goto("/color-converter");
  await tabTo(page, browserName, converter.input(page));
  await ring(converter.input(page));
  if (browserName !== "webkit") {
    await tabTo(page, browserName, converter.picker(page));
    await ring(converter.picker(page));
  }

  await page.goto("/color-blindness-simulator");
  if (browserName !== "webkit") {
    await tabTo(page, browserName, simulator.picker(page, "primary"));
    await ring(simulator.picker(page, "primary"));
  }
  await tabTo(page, browserName, simulator.input(page, "primary"));
  await ring(simulator.input(page, "primary"));
});

test("color tools keep 320px layouts and expose no console errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (failure) => errors.push(String(failure)));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.setViewportSize({ width: 320, height: 720 });

  for (const path of [
    "/color-contrast-checker",
    "/color-converter",
    "/color-blindness-simulator",
    "/color-accessibility/",
    "/es/color-contrast-checker",
  ]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, `${path} horizontal overflow`).toBeLessThanOrEqual(0);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }

  await page.goto("/color-contrast-checker");
  await contrast.foreground(page).fill("#777777");
  await page.waitForTimeout(600);
  expect(errors).toEqual([]);
});

test("color tools never transmit or store entered colors", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(`${request.url()} ${request.postData() ?? ""}`);
  });

  const secret = "#123456";
  await page.goto("/color-contrast-checker");
  await contrast.foreground(page).fill(secret);

  await page.goto("/color-converter");
  await converter.input(page).fill("rgba(18, 52, 86, 0.75)");

  await page.goto("/color-blindness-simulator");
  await simulator.input(page, "secondary").fill(secret);
  await page.waitForTimeout(300);

  for (const value of ["123456", "18, 52, 86", "0.75"]) {
    expect(
      requests.some((request) => request.includes(value)),
      `${value} must never appear in a request URL or body`,
    ).toBe(false);
  }
  const origin = new URL(page.url()).origin;
  expect(
    requests.every((request) => request.startsWith(origin)),
    "color tools must not call a third-party service",
  ).toBe(true);

  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: localStorage,
      session: sessionStorage,
      cookies: document.cookie,
    }),
  );
  for (const value of ["123456", "18, 52, 86", "0.75"]) {
    expect(storage).not.toContain(value);
  }
});

test("color tool pages expose canonical, alternates, structured data, sitemap entries, and search discovery", async ({
  page,
  request,
}) => {
  await page.goto("/color-contrast-checker/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/color-contrast-checker/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/color-contrast-checker/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", "https://appkitx.com/color-contrast-checker/");

  const documents = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "")),
    );
  const application = documents.find(
    (document) => document["@type"] === "WebApplication",
  );
  expect(application).toMatchObject({
    name: "Color Contrast Checker",
    url: "https://appkitx.com/color-contrast-checker/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });
  expect(application).not.toHaveProperty("aggregateRating");
  expect(application).not.toHaveProperty("offers");

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(413);
  for (const path of [
    "color-contrast-checker",
    "color-converter",
    "color-blindness-simulator",
    "color-accessibility",
  ]) {
    expect(urls).toContain(`https://appkitx.com/${path}/`);
    expect(urls).toContain(`https://appkitx.com/es/${path}/`);
  }
  expect(sitemap).not.toContain("pc-builder");

  await page.goto("/");
  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("hex to rgb");
  await expect(page.getByRole("option").first()).toContainText(
    "Color Converter",
  );
  await expect(page.getByRole("option").first()).toHaveAttribute(
    "href",
    "/color-converter/",
  );
});
