import { expect, test, type Locator, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";
import { tabTo } from "./keyboard";

/*
 * Character Counter: code-point characters, Unicode word/sentence counts,
 * paragraph and line rules, reading time, live updates, copy/clear, Spanish,
 * keyboard access, 320px layout, privacy, SEO, and regressions.
 */

const input = (page: Page) => page.getByLabel("Your text", { exact: true });
const copy = (page: Page) =>
  page.getByRole("button", { name: "Copy text", exact: true });
const clear = (page: Page) =>
  page.getByRole("button", { name: "Clear text", exact: true });
const stat = (page: Page, key: string) => page.locator(`[data-stat="${key}"]`);
const inlineCount = (page: Page) => page.locator("[data-inline-count]");
const emptyState = (page: Page) => page.locator("[data-empty-state]");
const copySuccess = (page: Page) => page.locator("[data-copy-success]");
const copyError = (page: Page) => page.locator("[data-copy-error]");
const announcement = (page: Page) => page.locator("[data-announcement]");

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

const expectStats = async (
  page: Page,
  expected: Partial<Record<string, string>>,
) => {
  for (const [key, value] of Object.entries(expected)) {
    await expect(stat(page, key), key).toHaveText(value ?? "");
  }
};

test("loads with zero counts and a disabled copy action", async ({ page }) => {
  await page.goto("/character-counter");

  await expect(page).toHaveTitle("Character Counter — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Character Counter",
  );

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(breadcrumb.getByText("Character Counter")).toBeVisible();

  await expect(input(page)).toHaveValue("");
  await expectStats(page, {
    characters: "0",
    charactersNoSpaces: "0",
    words: "0",
    sentences: "0",
    paragraphs: "0",
    lines: "0",
    readingTime: "0 min",
  });
  await expect(inlineCount(page)).toHaveText("0 characters");
  await expect(emptyState(page)).toBeVisible();
  await expect(copy(page)).toBeDisabled();
  await expect(
    page.getByText("Nothing to count yet", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Reading time assumes 200 words per minute and rounds up; any non-whitespace text shows at least one minute.",
    ),
  ).toBeVisible();
});

test("exposes labels and a debounced accessible summary", async ({ page }) => {
  await page.goto("/character-counter");

  await expect(input(page)).toHaveAccessibleName("Your text");
  await expect(input(page)).toHaveAccessibleDescription(
    "No length limit. Counts update as you type.",
  );

  const statsList = page.locator("[data-character-counter] dl");
  await expect(statsList.locator("dt")).toHaveCount(7);
  await expect(statsList.locator("dd")).toHaveCount(7);
  expect(
    await statsList.evaluate(
      (element) => element.closest("[aria-live]") !== null,
    ),
    "the statistics panel must not be a live region",
  ).toBe(false);

  await expect(announcement(page)).toHaveAttribute("aria-live", "polite");
  await input(page).fill("Hello world");
  await expect(announcement(page)).toHaveText("Characters: 11. Words: 2.");
});

test("updates every metric as text is typed", async ({ page }) => {
  await page.goto("/character-counter");
  await input(page).fill("Hello world");

  await expectStats(page, {
    characters: "11",
    charactersNoSpaces: "10",
    words: "2",
    sentences: "1",
    paragraphs: "1",
    lines: "1",
    readingTime: "1 min",
  });
  await expect(inlineCount(page)).toHaveText("11 characters");
  await expect(emptyState(page)).toBeHidden();
  await expect(copy(page)).toBeEnabled();

  await input(page).pressSequentially(". This is a test.");
  await expectStats(page, { words: "6", sentences: "2" });

  await page.screenshot({
    path: "test-results/character-counter-en.png",
    fullPage: true,
  });
});

test("handles a bulk paste of large text", async ({ page }) => {
  await page.goto("/character-counter");

  const text = Array.from({ length: 500 }, (_, index) => `word${index}`).join(
    " ",
  );
  await input(page).click();
  await page.keyboard.insertText(text);

  await expectStats(page, { words: "500", characters: "3,889" });
  await expect(copy(page)).toBeEnabled();

  await page.keyboard.insertText(" more");
  await expectStats(page, { words: "501" });
});

test("applies whitespace, paragraph, and line rules", async ({ page }) => {
  await page.goto("/character-counter");
  await input(page).fill("one   two\n\nthree\nfour");

  await expectStats(page, {
    characters: "21",
    charactersNoSpaces: "15",
    words: "4",
    paragraphs: "2",
    /* Four logical lines: text, blank, text, text. */
    lines: "4",
  });
  await expect(inlineCount(page)).toHaveText("21 characters");

  await input(page).fill("a\n");
  await expectStats(page, { lines: "2" });

  await input(page).fill("\n\n");
  await expectStats(page, {
    characters: "2",
    charactersNoSpaces: "0",
    words: "0",
    paragraphs: "0",
    lines: "3",
    readingTime: "0 min",
  });
});

test("counts Unicode code points, emoji, and accents", async ({ page }) => {
  await page.goto("/character-counter");

  await input(page).fill("😀");
  await expectStats(page, {
    characters: "1",
    charactersNoSpaces: "1",
    words: "0",
    sentences: "0",
    readingTime: "1 min",
  });
  await expect(inlineCount(page)).toHaveText("1 character");

  await input(page).fill("👨‍👩‍👧");
  await expectStats(page, { characters: "5", charactersNoSpaces: "5" });

  await input(page).fill("🇪🇸");
  await expectStats(page, { characters: "2" });

  await input(page).fill("é");
  await expectStats(page, { characters: "1", words: "1" });

  await input(page).fill("e\u0301");
  await expectStats(page, { characters: "2", words: "1" });

  await input(page).fill("¡Hola! ¿Cómo estás?");
  await expectStats(page, { words: "3", sentences: "2" });
});

test("segments sentences across mixed languages", async ({ page }) => {
  await page.goto("/character-counter");

  await input(page).fill("One. Two! Three?");
  await expectStats(page, { sentences: "3" });

  await input(page).fill("Hello. 你好。¿Qué tal?");
  await expectStats(page, { sentences: "3" });
  /*
   * Firefox does not mark the Chinese run as word-like in Intl.Segmenter,
   * while Chromium and WebKit count it. Require the CJK text to contribute at
   * least one word without pinning an engine-specific total.
   */
  expect(Number(await stat(page, "words").innerText())).toBeGreaterThanOrEqual(
    3,
  );

  await input(page).fill("...");
  await expectStats(page, { sentences: "0", words: "0" });
});

test("rounds reading time up with a one-minute minimum", async ({ page }) => {
  await page.goto("/character-counter");

  const words = (count: number) =>
    Array.from({ length: count }, () => "word").join(" ");

  await input(page).fill(words(200));
  await expectStats(page, { words: "200", readingTime: "1 min" });

  await input(page).fill(words(201));
  await expectStats(page, { words: "201", readingTime: "2 min" });

  await input(page).fill(words(400));
  await expectStats(page, { readingTime: "2 min" });

  await input(page).fill(words(401));
  await expectStats(page, { readingTime: "3 min" });

  await input(page).fill("👋");
  await expectStats(page, { words: "0", readingTime: "1 min" });
});

test("copies the exact editor text including whitespace and breaks", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/character-counter");

  const text = "  Line one\n\nLine two\twith a tab.  \n";
  await input(page).fill(text);
  await copy(page).click();

  await expect(copySuccess(page)).toBeVisible();
  await expect(copySuccess(page)).toContainText(
    "Text copied to your clipboard.",
  );
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe(text);
});

test("reports a clipboard failure without losing the text", async ({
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
  await page.goto("/character-counter");
  await input(page).fill("Do not lose this text.");

  await copy(page).click();

  await expect(copyError(page)).toBeVisible();
  await expect(copyError(page)).toContainText(
    "Copy failed — select the text and copy it manually.",
  );
  await expect(input(page)).toHaveValue("Do not lose this text.");
  await expect(stat(page, "words")).toHaveText("5");
});

test("clear resets the text, counts, and focus", async ({ page }) => {
  await page.goto("/character-counter");
  await input(page).fill("Some text to clear.");
  await expect(stat(page, "words")).toHaveText("4");

  await clear(page).click();

  await expect(input(page)).toHaveValue("");
  await expectStats(page, {
    characters: "0",
    words: "0",
    sentences: "0",
    paragraphs: "0",
    lines: "0",
    readingTime: "0 min",
  });
  await expect(inlineCount(page)).toHaveText("0 characters");
  await expect(emptyState(page)).toBeVisible();
  await expect(copy(page)).toBeDisabled();
  await expect(input(page)).toBeFocused();
});

test("is keyboard operable with focus rings and 44px targets", async ({
  page,
  browserName,
}) => {
  await page.goto("/character-counter");

  await tabTo(page, browserName, input(page));
  await ring(input(page));
  await page.keyboard.type("hello world");
  await expect(stat(page, "words")).toHaveText("2");

  await tabTo(page, browserName, copy(page));
  await ring(copy(page));
  await tabTo(page, browserName, clear(page));
  await ring(clear(page));

  for (const control of [input(page), copy(page), clear(page)]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  }
});

test("the Spanish page is localized and counts the same text", async ({
  page,
}) => {
  await page.goto("/es/character-counter");

  await expect(page).toHaveTitle("Contador de caracteres — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Contador de caracteres",
  );
  await expect(page.getByLabel("Tu texto")).toBeVisible();
  await expect(
    page.getByText("Recuento en vivo", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Caracteres", { exact: true }).first(),
  ).toBeVisible();
  await expect(
    page.getByText("Caracteres sin espacios", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Tiempo de lectura", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Copiar texto" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Borrar texto" }),
  ).toBeVisible();
  await expect(
    page.getByText("Aún no hay nada que contar", { exact: true }),
  ).toBeVisible();

  await page.getByLabel("Tu texto").fill("Hola mundo. ¿Cómo estás?");
  await expectStats(page, {
    characters: "24",
    charactersNoSpaces: "21",
    words: "4",
    sentences: "2",
    paragraphs: "1",
    lines: "1",
    readingTime: "1 min",
  });
  await expect(inlineCount(page)).toHaveText("24 caracteres");

  await page.screenshot({
    path: "test-results/character-counter-es.png",
    fullPage: true,
  });
});

test("keeps the editor and statistics usable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/character-counter");
  await input(page).fill("A short text for the mobile layout with 😀.");

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await expect(input(page)).toBeVisible();
  await expect(stat(page, "characters")).toBeVisible();
  await expect(stat(page, "words")).toBeVisible();
  await expect(stat(page, "readingTime")).toBeVisible();
  await expect(copy(page)).toBeVisible();
});

test("never transmits or stores entered text", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(`${request.url()} ${request.postData() ?? ""}`);
  });

  await page.goto("/character-counter");
  const secret = "privatecharactercounter7b3c1";
  await input(page).fill(secret);
  await expect(stat(page, "words")).toHaveText("1");
  await page.waitForTimeout(300);

  expect(
    requests.some((request) => request.includes(secret)),
    "entered text must never appear in a request URL or body",
  ).toBe(false);

  const origin = new URL(page.url()).origin;
  expect(
    requests.every((request) => request.startsWith(origin)),
    "the counter must not call a third-party service",
  ).toBe(true);

  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: localStorage,
      session: sessionStorage,
      cookies: document.cookie,
    }),
  );
  expect(storage).not.toContain(secret);
});

test("exposes canonical, alternates, structured data, and sitemap entries", async ({
  page,
  request,
}) => {
  await page.goto("/character-counter/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/character-counter/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"]'),
  ).toHaveAttribute("href", "https://appkitx.com/character-counter/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/character-counter/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", "https://appkitx.com/character-counter/");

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
    name: "Character Counter",
    url: "https://appkitx.com/character-counter/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });
  expect(application).not.toHaveProperty("aggregateRating");
  expect(application).not.toHaveProperty("offers");

  await page.goto("/es/character-counter/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/es/character-counter/",
  );

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(100);
  expect(urls).toContain("https://appkitx.com/character-counter/");
  expect(urls).toContain("https://appkitx.com/es/character-counter/");
  expect(sitemap).not.toContain("pc-builder");

  expect((await request.get("/pc-builder/")).status()).toBe(404);
  expect((await request.get("/es/pc-builder/")).status()).toBe(404);
});

test("is discoverable from the category, homepage, search, and related tools", async ({
  page,
}) => {
  await page.goto("/text-tools/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /Character Counter/ }),
  ).toHaveAttribute("href", "/character-counter/");

  await page.goto("/es/text-tools/");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /Contador de caracteres/ }),
  ).toHaveAttribute("href", "/es/character-counter/");

  await page.goto("/");
  await expect(
    page.locator("#tools").getByRole("link", { name: "Character Counter" }),
  ).toHaveAttribute("href", "/character-counter/");

  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("character counter");
  /* Both the Character Counter (title) and Word Counter (keyword) match. */
  await expect(page.getByRole("option")).toHaveCount(2);
  await expect(page.getByRole("option").first()).toContainText(
    "Character Counter",
  );
  await expect(page.getByRole("option").nth(1)).toContainText("Word Counter");
  await expect(page.getByRole("option").first()).toHaveAttribute(
    "href",
    "/character-counter/",
  );

  await page.goto("/character-counter/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /Word Counter/ }),
  ).toHaveAttribute("href", "/word-counter/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /Case Converter/ }),
  ).toHaveAttribute("href", "/case-converter/");
});

test("renders without console errors and keeps neighbouring tools working", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (failure) => errors.push(String(failure)));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/character-counter");
  await input(page).fill("Count this text.");
  await clear(page).click();
  expect(errors).toEqual([]);

  await page.goto("/word-counter");
  await page.locator("[data-word-counter] textarea").fill("still works");
  await expect(page.locator('[data-stat="words"]')).toHaveText("2");

  await page.goto("/case-converter");
  await page.locator("[data-case-input]").fill("hello");
  await expect(page.locator("[data-case-output]")).toHaveValue("HELLO");
});
