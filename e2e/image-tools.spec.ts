import { statSync } from "node:fs";
import { expect, test, type Locator, type Page } from "@playwright/test";
import { makeTestPng } from "./image-fixture";
import { tabTo } from "./keyboard";

/*
 * Image tools cluster: local compression and resize/conversion, validation,
 * downloads, reset, keyboard/focus/targets, localization, privacy, CSP-safe
 * behavior (no console errors), category page, SEO, sitemap, and search.
 */

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

const png = makeTestPng(320, 240);
const sample = { name: "sample.png", mimeType: "image/png", buffer: png };

const compressor = {
  file: (page: Page) => page.locator("[data-file]"),
  error: (page: Page) => page.locator("[data-error-file]"),
  formatOption: (page: Page, format: string) =>
    page.locator(`[data-format-option="${format}"]`),
  formatInput: (page: Page, format: string) =>
    page.locator(`[data-format-option="${format}"] input`),
  quality: (page: Page) => page.locator("[data-quality]"),
  qualityValue: (page: Page) => page.locator("[data-quality-value]"),
  qualityNote: (page: Page) => page.locator("[data-quality-note]"),
  preview: (page: Page) => page.locator("[data-preview-section]"),
  originalCanvas: (page: Page) => page.locator("[data-original-canvas]"),
  resultCanvas: (page: Page) => page.locator("[data-result-canvas]"),
  fileSummary: (page: Page) => page.locator("[data-file-summary]"),
  outputSize: (page: Page) => page.locator("[data-output-size]"),
  outputChange: (page: Page) => page.locator("[data-output-change]"),
  outputName: (page: Page) => page.locator("[data-output-name]"),
  warning: (page: Page) => page.locator("[data-larger-warning]"),
  status: (page: Page) => page.locator("[data-status]"),
  download: (page: Page) => page.locator("[data-download]"),
  reset: (page: Page) => page.locator("[data-reset]"),
};

const resizer = {
  file: (page: Page) => page.locator("[data-file]"),
  error: (page: Page) => page.locator("[data-error-file]"),
  width: (page: Page) => page.locator("[data-width]"),
  height: (page: Page) => page.locator("[data-height]"),
  widthError: (page: Page) => page.locator("[data-error-width]"),
  heightError: (page: Page) => page.locator("[data-error-height]"),
  dimensionsError: (page: Page) => page.locator("[data-error-dimensions]"),
  lock: (page: Page) => page.getByRole("switch", { name: "Lock aspect ratio" }),
  lockLabel: (page: Page) =>
    page.getByText("Lock aspect ratio", { exact: true }),
  formatOption: (page: Page, format: string) =>
    page.locator(`[data-format-option="${format}"]`),
  formatInput: (page: Page, format: string) =>
    page.locator(`[data-format-option="${format}"] input`),
  quality: (page: Page) => page.locator("[data-quality]"),
  qualityValue: (page: Page) => page.locator("[data-quality-value]"),
  qualityNote: (page: Page) => page.locator("[data-quality-note]"),
  preview: (page: Page) => page.locator("[data-preview-section]"),
  originalCanvas: (page: Page) => page.locator("[data-original-canvas]"),
  resultCanvas: (page: Page) => page.locator("[data-result-canvas]"),
  fileSummary: (page: Page) => page.locator("[data-file-summary]"),
  outputSize: (page: Page) => page.locator("[data-output-size]"),
  outputDimensions: (page: Page) => page.locator("[data-output-dimensions]"),
  outputChange: (page: Page) => page.locator("[data-output-change]"),
  outputName: (page: Page) => page.locator("[data-output-name]"),
  status: (page: Page) => page.locator("[data-status]"),
  download: (page: Page) => page.locator("[data-download]"),
  reset: (page: Page) => page.locator("[data-reset]"),
};

const waitForCompressed = async (page: Page) => {
  await expect(compressor.outputSize(page)).not.toHaveText("—");
  await expect(compressor.download(page)).toBeEnabled();
};

test("image compressor compresses a local image, switches formats, copies nothing, and downloads", async ({
  page,
}) => {
  await page.goto("/image-compressor");
  await expect(page).toHaveTitle("Image Compressor — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Image Compressor",
  );
  await expect(compressor.outputSize(page)).toHaveText("—");
  await expect(compressor.download(page)).toBeDisabled();
  await expect(compressor.preview(page)).toBeHidden();

  await compressor.file(page).setInputFiles(sample);
  await waitForCompressed(page);

  await expect(compressor.error(page)).toBeHidden();
  await expect(compressor.preview(page)).toBeVisible();
  await expect(compressor.fileSummary(page)).toContainText("sample.png");
  await expect(compressor.fileSummary(page)).toContainText("320 × 240");
  await expect(compressor.fileSummary(page)).toContainText("KB");
  await expect(compressor.originalCanvas(page)).toHaveAttribute("width", "320");
  await expect(compressor.originalCanvas(page)).toHaveAttribute(
    "height",
    "240",
  );
  await expect(compressor.resultCanvas(page)).toBeVisible();
  await expect(compressor.outputName(page)).toHaveText(
    "sample-compressed.webp",
  );
  await expect(compressor.outputChange(page)).toHaveText(
    /smaller|larger|Same size/,
  );
  await expect(compressor.status(page)).toHaveText("");

  await page.screenshot({
    path: "test-results/image-compressor-en.png",
    fullPage: true,
  });

  await compressor.formatOption(page, "jpeg").click();
  await expect(compressor.outputName(page)).toHaveText("sample-compressed.jpg");
  await expect(compressor.quality(page)).toBeEnabled();

  await compressor.quality(page).fill("50");
  await expect(compressor.qualityValue(page)).toHaveText("50%");
  await waitForCompressed(page);

  await compressor.formatOption(page, "png").click();
  await expect(compressor.quality(page)).toBeDisabled();
  await expect(compressor.qualityNote(page)).toBeVisible();
  await expect(compressor.outputName(page)).toHaveText("sample-compressed.png");
  await waitForCompressed(page);

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    compressor.download(page).click(),
  ]);
  expect(download.suggestedFilename()).toBe("sample-compressed.png");
  const downloadPath = await download.path();
  expect(downloadPath).not.toBeNull();
  expect(statSync(downloadPath as string).size).toBeGreaterThan(0);

  await compressor.reset(page).click();
  await expect(compressor.download(page)).toBeDisabled();
  await expect(compressor.outputSize(page)).toHaveText("—");
  await expect(compressor.preview(page)).toBeHidden();
  await expect(compressor.formatInput(page, "webp")).toBeChecked();
  await expect(compressor.quality(page)).toHaveValue("80");
  await expect(compressor.file(page)).toBeFocused();
});

test("image compressor rejects unsupported, missing, corrupt, and wrong MIME files", async ({
  page,
}) => {
  await page.goto("/image-compressor");

  await compressor.file(page).setInputFiles({
    name: "note.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("not an image"),
  });
  await expect(compressor.error(page)).toBeVisible();
  await expect(compressor.error(page)).toContainText(
    "Choose a JPEG, PNG, or WebP image.",
  );
  await expect(compressor.file(page)).toHaveAttribute("aria-invalid", "true");

  await compressor.file(page).setInputFiles({
    name: "broken.png",
    mimeType: "image/png",
    buffer: Buffer.from("not really a png"),
  });
  await expect(compressor.error(page)).toContainText(
    "Could not read this image",
  );
  await expect(compressor.download(page)).toBeDisabled();
  await expect(compressor.preview(page)).toBeHidden();

  await compressor.file(page).setInputFiles(sample);
  await waitForCompressed(page);
  await expect(compressor.error(page)).toBeHidden();
});

test("image resizer locks aspect ratio, validates dimensions, converts, downloads, and resets", async ({
  page,
}) => {
  await page.goto("/image-resizer");
  await expect(page).toHaveTitle("Image Resizer & Converter — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Image Resizer & Converter",
  );
  await expect(resizer.width(page)).toBeDisabled();
  await expect(resizer.height(page)).toBeDisabled();
  await expect(resizer.quality(page)).toBeDisabled();
  await expect(resizer.download(page)).toBeDisabled();

  await resizer.file(page).setInputFiles(sample);
  await expect(resizer.width(page)).toHaveValue("320");
  await expect(resizer.height(page)).toHaveValue("240");
  await expect(resizer.width(page)).toBeEnabled();
  await expect(resizer.height(page)).toBeEnabled();
  await expect(resizer.lock(page)).toBeChecked();
  await expect(resizer.preview(page)).toBeVisible();
  await expect(resizer.outputDimensions(page)).toHaveText("320 × 240");
  await expect(resizer.outputName(page)).toHaveText("sample-320x240.png");
  await expect(resizer.quality(page)).toBeDisabled();
  await expect(resizer.qualityNote(page)).toBeVisible();
  await expect(resizer.resultCanvas(page)).toBeVisible();

  await page.screenshot({
    path: "test-results/image-resizer-en.png",
    fullPage: true,
  });

  await resizer.width(page).fill("160");
  await expect(resizer.height(page)).toHaveValue("120");
  await expect(resizer.outputDimensions(page)).toHaveText("160 × 120");
  await expect(resizer.outputName(page)).toHaveText("sample-160x120.png");
  await expect(resizer.resultCanvas(page)).toHaveAttribute("width", "160");
  await expect(resizer.resultCanvas(page)).toHaveAttribute("height", "120");

  await resizer.formatOption(page, "jpeg").click();
  await expect(resizer.outputName(page)).toHaveText("sample-160x120.jpg");
  await expect(resizer.quality(page)).toBeEnabled();
  await expect(resizer.qualityNote(page)).toBeHidden();
  await resizer.quality(page).fill("50");
  await expect(resizer.qualityValue(page)).toHaveText("50%");

  await resizer.lockLabel(page).click();
  await expect(resizer.lock(page)).not.toBeChecked();
  await resizer.width(page).fill("100");
  await expect(resizer.height(page)).toHaveValue("120");
  await expect(resizer.outputDimensions(page)).toHaveText("100 × 120");
  await expect(resizer.outputName(page)).toHaveText("sample-100x120.jpg");

  await resizer.lockLabel(page).click();
  await expect(resizer.lock(page)).toBeChecked();
  await resizer.height(page).fill("60");
  await expect(resizer.width(page)).toHaveValue("80");
  await expect(resizer.outputDimensions(page)).toHaveText("80 × 60");
  await expect(resizer.outputName(page)).toHaveText("sample-80x60.jpg");

  const [download] = await Promise.all([
    page.waitForEvent("download"),
    resizer.download(page).click(),
  ]);
  expect(download.suggestedFilename()).toBe("sample-80x60.jpg");
  const downloadPath = await download.path();
  expect(downloadPath).not.toBeNull();
  expect(statSync(downloadPath as string).size).toBeGreaterThan(0);

  await resizer.width(page).fill("0");
  await expect(resizer.widthError(page)).toBeVisible();
  await expect(resizer.widthError(page)).toContainText(
    "between 1 and 12,000 pixels",
  );
  await expect(resizer.download(page)).toBeDisabled();

  await resizer.width(page).fill("10.5");
  await expect(resizer.widthError(page)).toContainText(
    "Use whole numbers only.",
  );

  await resizer.width(page).fill("12000");
  await expect(resizer.dimensionsError(page)).toBeVisible();
  await expect(resizer.dimensionsError(page)).toContainText("40 megapixels");
  await expect(resizer.download(page)).toBeDisabled();

  await resizer.width(page).fill("160");
  await expect(resizer.dimensionsError(page)).toBeHidden();
  await expect(resizer.download(page)).toBeEnabled();

  await resizer.reset(page).click();
  await expect(resizer.file(page)).toBeFocused();
  await expect(resizer.width(page)).toBeDisabled();
  await expect(resizer.height(page)).toBeDisabled();
  await expect(resizer.formatInput(page, "original")).toBeChecked();
  await expect(resizer.preview(page)).toBeHidden();
  await expect(resizer.download(page)).toBeDisabled();
});

test("image tools are keyboard operable with focus rings, labels, and 44px targets", async ({
  page,
  browserName,
}) => {
  await page.goto("/image-compressor");
  await tabTo(page, browserName, compressor.file(page));
  await ring(compressor.file(page));
  await tabTo(page, browserName, compressor.formatInput(page, "webp"));
  const formatBox = await compressor.formatOption(page, "webp").boundingBox();
  if (!formatBox) throw new Error("format option is not visible");
  expect(formatBox.height).toBeGreaterThanOrEqual(44);

  for (const control of [
    compressor.file(page),
    compressor.quality(page),
    compressor.download(page),
    compressor.reset(page),
  ]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  }

  await page.goto("/image-resizer");
  await tabTo(page, browserName, resizer.file(page));
  await ring(resizer.file(page));
  await tabTo(page, browserName, resizer.lock(page));
  await page.keyboard.press("Space");
  await expect(resizer.lock(page)).not.toBeChecked();
  await page.keyboard.press("Space");
  await expect(resizer.lock(page)).toBeChecked();

  for (const control of [
    resizer.file(page),
    resizer.width(page),
    resizer.height(page),
    resizer.download(page),
    resizer.reset(page),
  ]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  }
});

test("image tools localize in Spanish and the category page links both tools", async ({
  page,
}) => {
  const response = await page.goto("/image-tools/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Image tools",
  );
  await expect(
    page.getByRole("main").getByRole("heading", { level: 2 }),
  ).toHaveText("Free image tools");
  const cards = page
    .getByRole("main")
    .getByRole("link")
    .filter({ hasText: "Open tool" });
  await expect(cards).toHaveCount(2);
  await expect(cards.nth(0)).toContainText("Image Compressor");
  await expect(cards.nth(0)).toHaveAttribute("href", "/image-compressor/");
  await expect(cards.nth(1)).toContainText("Image Resizer & Converter");
  await expect(cards.nth(1)).toHaveAttribute("href", "/image-resizer/");

  await page.screenshot({
    path: "test-results/category-image-tools-en.png",
    fullPage: true,
  });

  await page.goto("/es/image-compressor");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Compresor de imágenes",
  );
  await expect(page.getByLabel("Archivo de imagen")).toBeVisible();
  await page.getByLabel("Archivo de imagen").setInputFiles(sample);
  await expect(page.locator("[data-output-size]")).not.toHaveText("—");

  await page.goto("/es/image-resizer");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Redimensionador y conversor de imágenes",
  );
  await expect(page.getByLabel("Ancho (px)")).toBeDisabled();
  await page.getByLabel("Archivo de imagen").setInputFiles(sample);
  await expect(page.getByLabel("Ancho (px)")).toHaveValue("320");
  await page.getByLabel("Ancho (px)").fill("160");
  await expect(page.locator("[data-output-dimensions]")).toHaveText(
    "160 × 120",
  );

  await page.goto("/es/image-tools/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Herramientas de imagen",
  );
});

test("image tools stay local: no uploads, no storage, and no console or CSP errors", async ({
  page,
}) => {
  const requests: string[] = [];
  const errors: string[] = [];
  page.on("request", (request) => {
    requests.push(
      `${request.method()} ${request.url()} ${request.postData() ?? ""}`,
    );
  });
  page.on("pageerror", (failure) => errors.push(String(failure)));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/image-compressor");
  await compressor.file(page).setInputFiles(sample);
  await waitForCompressed(page);
  await compressor.formatOption(page, "jpeg").click();
  await waitForCompressed(page);

  await page.goto("/image-resizer");
  await resizer.file(page).setInputFiles(sample);
  await expect(resizer.outputSize(page)).not.toHaveText("—");
  await resizer.width(page).fill("160");
  await resizer.formatOption(page, "webp").click();
  await expect(resizer.outputName(page)).toHaveText("sample-160x120.webp");
  await page.waitForTimeout(300);

  const origin = new URL(page.url()).origin;
  expect(
    requests.filter((request) => request.startsWith("POST ")),
    "image tools must not POST files",
  ).toEqual([]);
  expect(
    requests.every((request) => request.includes(origin)),
    "image tools must not call a third-party service",
  ).toBe(true);
  expect(
    requests.some(
      (request) =>
        request.includes("sample.png") || request.includes("image/png"),
    ),
    "the filename must not appear in requests",
  ).toBe(false);

  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: localStorage,
      session: sessionStorage,
      cookies: document.cookie,
    }),
  );
  expect(storage).not.toContain("sample.png");

  expect(errors).toEqual([]);

  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of [
    "/image-compressor",
    "/image-resizer",
    "/image-tools/",
    "/es/image-resizer",
  ]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, `${path} overflow`).toBeLessThanOrEqual(0);
  }
});

test("image tool pages expose canonical, alternates, structured data, sitemap entries, and discovery", async ({
  page,
  request,
}) => {
  await page.goto("/image-compressor/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/image-compressor/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/image-compressor/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", "https://appkitx.com/image-compressor/");

  const documents = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "")),
    );
  expect(
    documents.find((document) => document["@type"] === "WebApplication"),
  ).toMatchObject({
    name: "Image Compressor",
    url: "https://appkitx.com/image-compressor/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });

  await page.goto("/image-resizer/");
  await expect(
    page.locator("[data-related-tools]").getByRole("link", {
      name: /Image Compressor/,
    }),
  ).toHaveAttribute("href", "/image-compressor/");

  await page.goto("/");
  await expect(
    page.locator("#categories").getByRole("link", { name: "Image tools" }),
  ).toHaveAttribute("href", "/image-tools/");
  await expect(
    page.locator("#tools").getByRole("link", { name: "Image Compressor" }),
  ).toHaveAttribute("href", "/image-compressor/");

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(434);
  for (const path of ["image-compressor", "image-resizer", "image-tools"]) {
    expect(urls).toContain(`https://appkitx.com/${path}/`);
    expect(urls).toContain(`https://appkitx.com/es/${path}/`);
    expect(urls).toContain(`https://appkitx.com/ar/${path}/`);
  }

  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("compress image");
  await expect(page.getByRole("option").first()).toContainText(
    "Image Compressor",
  );
});
