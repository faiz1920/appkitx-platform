import { expect, test, type Locator, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";
import { tabTo } from "./keyboard";

/*
 * Password Generator: local Web Crypto generation, length and character-set
 * controls, guaranteed character classes, ambiguous-character exclusion,
 * entropy/strength readout, copy feedback, validation, unsupported-browser
 * state, localization, SEO, discovery, and 320px layout.
 */

const ALLOWED_DEFAULT = /^[A-Za-z0-9!@#$%^&*()\-_=+[\]{};:,.<>?]{16}$/;

const length = (page: Page) => page.locator("#password-length");
const toggle = (page: Page, id: string) => page.locator(`label:has(#${id})`);
const value = (page: Page) => page.locator("[data-password-value]");
const strength = (page: Page) => page.locator("[data-password-strength]");
const entropy = (page: Page) => page.locator("[data-password-entropy]");
const generate = (page: Page) =>
  page.getByRole("button", { name: "Generate password" });
const copy = (page: Page) =>
  page.getByRole("button", { name: "Copy password" });
const copySuccess = (page: Page) =>
  page.locator("[data-password-copy-success]");
const copyError = (page: Page) => page.locator("[data-password-copy-error]");
const lowercase = (page: Page) =>
  page.getByRole("switch", { name: "Lowercase letters" });
const uppercase = (page: Page) =>
  page.getByRole("switch", { name: "Uppercase letters" });
const numbers = (page: Page) => page.getByRole("switch", { name: "Numbers" });
const symbols = (page: Page) => page.getByRole("switch", { name: "Symbols" });
const excludeAmbiguous = (page: Page) =>
  page.getByRole("switch", { name: "Exclude ambiguous characters" });

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

test("loads with a generated password, strength, and entropy", async ({
  page,
}) => {
  await page.goto("/password-generator");

  await expect(page).toHaveTitle("Password Generator — AppKitX");
  await expect(page.getByLabel("Password length")).toHaveValue("16");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Password Generator",
  );

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(breadcrumb.getByText("Password Generator")).toBeVisible();

  await expect(length(page)).toHaveValue("16");
  await expect(lowercase(page)).toBeChecked();
  await expect(uppercase(page)).toBeChecked();
  await expect(numbers(page)).toBeChecked();
  await expect(symbols(page)).toBeChecked();
  await expect(excludeAmbiguous(page)).not.toBeChecked();

  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);
  const initial = (await value(page).innerText()).trim();
  expect(initial).toMatch(/[a-z]/);
  expect(initial).toMatch(/[A-Z]/);
  expect(initial).toMatch(/[0-9]/);
  expect(initial).toMatch(/[!@#$%^&*()\-_=+[\]{};:,.<>?]/);

  await expect(strength(page)).toHaveText("Very strong");
  await expect(entropy(page)).toHaveText("103 bits estimated entropy");
  await expect(copy(page)).toBeEnabled();
  await expect(copySuccess(page)).toBeHidden();
  await expect(copyError(page)).toBeHidden();
  await expect(
    page.getByText("Generated locally", { exact: true }),
  ).toBeVisible();

  await page.screenshot({
    path: "test-results/password-generator-en.png",
    fullPage: true,
  });
});

test("regenerates and applies length and character-set controls", async ({
  page,
}) => {
  await page.goto("/password-generator");
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);
  const first = (await value(page).innerText()).trim();

  await generate(page).click();
  await expect(value(page)).not.toHaveText(first);
  const second = (await value(page).innerText()).trim();
  expect(second).toHaveLength(16);
  expect(second).toMatch(/[a-z]/);
  expect(second).toMatch(/[A-Z]/);
  expect(second).toMatch(/[0-9]/);
  expect(second).toMatch(/[!@#$%^&*()\-_=+[\]{};:,.<>?]/);

  await length(page).fill("8");
  await generate(page).click();
  await expect(value(page)).toHaveText(/^.{8}$/);
  await expect(strength(page)).toHaveText("Fair");
  await expect(entropy(page)).toHaveText("52 bits estimated entropy");

  await toggle(page, "password-uppercase").click();
  await toggle(page, "password-numbers").click();
  await toggle(page, "password-symbols").click();
  await expect(uppercase(page)).not.toBeChecked();
  await expect(numbers(page)).not.toBeChecked();
  await expect(symbols(page)).not.toBeChecked();

  await generate(page).click();
  const generated = (await value(page).innerText()).trim();
  expect(generated).toMatch(/^[a-z]{8}$/);
  await expect(strength(page)).toHaveText("Weak");
  await expect(entropy(page)).toHaveText("38 bits estimated entropy");
});

test("excludes ambiguous characters when requested", async ({ page }) => {
  await page.goto("/password-generator");
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);

  await length(page).fill("64");
  await toggle(page, "password-exclude-ambiguous").click();
  await expect(excludeAmbiguous(page)).toBeChecked();
  await generate(page).click();

  await expect(value(page)).toHaveText(/^.{64}$/);
  const generated = (await value(page).innerText()).trim();
  expect(generated).not.toMatch(/[0O1lI]/);
  await expect(strength(page)).toHaveText("Very strong");
});

test("validates length and requires at least one character set", async ({
  page,
}) => {
  await page.goto("/password-generator");
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);

  const lengthError = page.locator('[data-error-for="length"]');
  const charsetsError = page.locator('[data-error-for="charsets"]');

  await length(page).fill("7");
  await generate(page).click();

  await expect(lengthError).toContainText("Enter a whole number from 8 to 64.");
  await expect(length(page)).toHaveAttribute("aria-invalid", "true");
  await expect(length(page)).toBeFocused();
  await expect(value(page)).toHaveText("—");
  await expect(strength(page)).toHaveText("—");
  await expect(entropy(page)).toHaveText("");
  await expect(copy(page)).toBeDisabled();

  await length(page).fill("65");
  await generate(page).click();
  await expect(lengthError).toBeVisible();
  await expect(length(page)).toHaveAttribute("aria-invalid", "true");

  await length(page).fill("16");
  await expect(lengthError).toBeHidden();
  await expect(length(page)).not.toHaveAttribute("aria-invalid");

  for (const id of [
    "password-lowercase",
    "password-uppercase",
    "password-numbers",
    "password-symbols",
  ]) {
    await toggle(page, id).click();
  }
  await generate(page).click();

  await expect(charsetsError).toContainText(
    "Select at least one character set.",
  );
  await expect(lowercase(page)).toBeFocused();
  await expect(value(page)).toHaveText("—");
  await expect(copy(page)).toBeDisabled();

  await toggle(page, "password-lowercase").click();
  await expect(charsetsError).toBeHidden();
  await generate(page).click();
  await expect(value(page)).toHaveText(/^[a-z]{16}$/);
  await expect(lengthError).toBeHidden();
  await expect(charsetsError).toBeHidden();
});

test("copies the displayed password and reports clipboard failure", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/password-generator");
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);
  const generated = (await value(page).innerText()).trim();

  await copy(page).click();
  await expect(copySuccess(page)).toBeVisible();
  await expect(copySuccess(page)).toContainText("Copied to clipboard.");
  await expect(copySuccess(page)).toHaveClass(/text-success/);
  await expect(page.locator("[data-password-copy-done]")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    generated,
  );

  await generate(page).click();
  await expect(copySuccess(page)).toBeHidden();
  await expect(copyError(page)).toBeHidden();

  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: () => Promise.reject(new Error("permission denied")),
      },
    });
  });
  await page.goto("/password-generator");
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);
  const current = (await value(page).innerText()).trim();
  await copy(page).click();

  await expect(copyError(page)).toBeVisible();
  await expect(copyError(page)).toContainText(
    "Copy failed — select the password and copy it manually.",
  );
  await expect(copyError(page)).toHaveClass(/text-error/);
  await expect(value(page)).toHaveText(current);
  await expect(copySuccess(page)).toBeHidden();
});

test("never transmits, stores, or logs generated values", async ({ page }) => {
  const requests: string[] = [];
  const logs: string[] = [];
  page.on("request", (request) => {
    requests.push(`${request.url()} ${request.postData() ?? ""}`);
  });
  page.on("console", (message) => logs.push(message.text()));

  await page.goto("/password-generator");
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);
  const initial = (await value(page).innerText()).trim();

  await generate(page).click();
  await expect(value(page)).not.toHaveText(initial);
  const regenerated = (await value(page).innerText()).trim();

  await toggle(page, "password-exclude-ambiguous").click();
  await length(page).fill("32");
  await generate(page).click();
  await expect(value(page)).toHaveText(/^.{32}$/);
  const third = (await value(page).innerText()).trim();

  const generated = [initial, regenerated, third];
  for (const secret of generated) {
    expect(
      requests.some((request) => request.includes(secret)),
      "passwords must never appear in a request URL or body",
    ).toBe(false);
    expect(logs.join("\n")).not.toContain(secret);
  }

  const origin = new URL(page.url()).origin;
  expect(
    requests.every((request) => request.startsWith(origin)),
    "the generator must not call a third-party service",
  ).toBe(true);

  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: localStorage,
      session: sessionStorage,
      cookie: document.cookie,
    }),
  );
  for (const secret of generated) expect(storage).not.toContain(secret);
});

test("disables generation when Web Crypto is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window.crypto, "getRandomValues", {
      configurable: true,
      value: undefined,
    });
  });
  await page.goto("/password-generator");

  const alert = page.locator("[data-password-unsupported]");
  await expect(alert).toBeVisible();
  await expect(alert).toHaveAttribute("role", "alert");
  await expect(alert).toContainText("Web Crypto is unavailable");
  await expect(alert).toContainText(
    "Try a current version of Chrome, Firefox, Safari, or Edge.",
  );
  await expect(generate(page)).toBeDisabled();
  await expect(copy(page)).toBeDisabled();
  await expect(value(page)).toHaveText("—");
  await expect(strength(page)).toHaveText("—");
});

test("is keyboard operable and keeps 44px targets with focus rings", async ({
  page,
  browserName,
}) => {
  await page.goto("/password-generator");
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);

  await tabTo(page, browserName, length(page));
  await ring(length(page));
  await length(page).fill("12");

  const exclude = excludeAmbiguous(page);
  await tabTo(page, browserName, exclude);
  await ring(exclude.locator(".."));
  await page.keyboard.press("Space");
  await expect(exclude).toBeChecked();

  await tabTo(page, browserName, generate(page));
  await ring(generate(page));
  await page.keyboard.press("Enter");

  await expect(value(page)).toHaveText(/^.{12}$/);
  expect((await value(page).innerText()).trim()).not.toMatch(/[0O1lI]/);

  await tabTo(page, browserName, copy(page));
  await ring(copy(page));

  for (const button of [generate(page), copy(page)]) {
    const box = await button.boundingBox();
    if (!box) throw new Error("button is not visible");
    expect(box.height).toBeGreaterThanOrEqual(44);
  }

  const switchLabel = page.locator("label:has(#password-exclude-ambiguous)");
  const toggleBox = await switchLabel.boundingBox();
  if (!toggleBox) throw new Error("switch is not visible");
  expect(toggleBox.height).toBeGreaterThanOrEqual(44);
});

test("the Spanish page is localized and generates passwords", async ({
  page,
}) => {
  await page.goto("/es/password-generator");

  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Generador de contraseñas",
  );
  await expect(page.getByLabel("Longitud de la contraseña")).toBeVisible();
  await expect(
    page.getByRole("switch", { name: "Excluir caracteres ambiguos" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Generar contraseña" }),
  ).toBeVisible();
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);
  await expect(strength(page)).toHaveText("Muy fuerte");
  await expect(entropy(page)).toHaveText("103 bits de entropía estimada");

  await page.getByRole("button", { name: "Generar contraseña" }).click();
  await expect(
    page.getByRole("button", { name: "Copiar contraseña" }),
  ).toBeEnabled();

  await page.screenshot({
    path: "test-results/password-generator-es.png",
    fullPage: true,
  });
});

test("the Arabic page renders right-to-left with localized controls", async ({
  page,
}) => {
  await page.goto("/ar/password-generator");

  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "مولّد كلمات المرور",
  );
  await expect(
    page.getByRole("switch", { name: "استبعاد الأحرف المتشابهة" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "إنشاء كلمة المرور" }),
  ).toBeVisible();
  await expect(value(page)).toHaveText(ALLOWED_DEFAULT);
  await expect(strength(page)).toHaveText("قوية جدًا");
});

test("keeps generated passwords inside the viewport at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });

  for (const path of ["/password-generator", "/es/password-generator"]) {
    await page.goto(path);
    await expect(value(page)).toHaveText(ALLOWED_DEFAULT);
    await length(page).fill("64");
    const button = page.locator("[data-password-generate]");
    await button.click();
    await expect(value(page)).toHaveText(/^.{64}$/);

    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, `${path} overflows horizontally`).toBeLessThanOrEqual(0);
    await expect(value(page)).toBeVisible();
    await expect(page.locator("[data-password-copy]")).toBeVisible();
  }
});

test("exposes canonical, alternates, structured data, and sitemap entries", async ({
  page,
  request,
}) => {
  await page.goto("/password-generator/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/password-generator/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"]'),
  ).toHaveAttribute("href", "https://appkitx.com/password-generator/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/password-generator/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", "https://appkitx.com/password-generator/");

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
    name: "Password Generator",
    url: "https://appkitx.com/password-generator/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });
  expect(application).not.toHaveProperty("aggregateRating");
  expect(application).not.toHaveProperty("offers");

  await page.goto("/es/password-generator/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/es/password-generator/",
  );

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(441);
  expect(urls).toContain("https://appkitx.com/password-generator/");
  expect(urls).toContain("https://appkitx.com/es/password-generator/");
  expect(sitemap).not.toContain("pc-builder");

  expect((await request.get("/pc-builder/")).status()).toBe(404);
  expect((await request.get("/es/pc-builder/")).status()).toBe(404);
});

test("is discoverable from the category, homepage, and search", async ({
  page,
}) => {
  await page.goto("/developer-tools/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /Password Generator/ }),
  ).toHaveAttribute("href", "/password-generator/");

  await page.goto("/es/developer-tools/");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /Generador de contraseñas/ }),
  ).toHaveAttribute("href", "/es/password-generator/");

  await page.goto("/");
  await expect(
    page.locator("#tools").getByRole("link", { name: "Password Generator" }),
  ).toHaveAttribute("href", "/password-generator/");

  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("passphrase");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Password Generator");
  await expect(page.getByRole("option")).toHaveAttribute(
    "href",
    "/password-generator/",
  );
});
