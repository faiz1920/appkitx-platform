import { expect, test, type Locator, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";
import { tabTo } from "./keyboard";

/*
 * XML Formatter: native XML parsing, formatting/minification, prolog and
 * mixed-content preservation, validation, copy/clear, example, Spanish,
 * keyboard access, 320px layout, privacy, SEO, and regressions.
 */

const input = (page: Page) => page.getByLabel("XML input", { exact: true });
const output = (page: Page) =>
  page.getByLabel("Formatted output", { exact: true });
const indentTwo = (page: Page) =>
  page.getByRole("radio", { name: "2 spaces", exact: true });
const format = (page: Page) =>
  page.getByRole("button", { name: "Format XML", exact: true });
const minify = (page: Page) =>
  page.getByRole("button", { name: "Minify", exact: true });
const validate = (page: Page) =>
  page.getByRole("button", { name: "Validate", exact: true });
const example = (page: Page) =>
  page.getByRole("button", { name: "Load example", exact: true });
const copy = (page: Page) =>
  page.getByRole("button", { name: "Copy output", exact: true });
const clear = (page: Page) =>
  page.getByRole("button", { name: "Clear", exact: true });
const status = (page: Page) => page.locator("[data-status]");
const error = (page: Page) => page.locator("[data-error-text]");
const errorDetail = (page: Page) => page.locator("[data-error-detail-text]");
const copySuccess = (page: Page) => page.locator("[data-copy-success]");
const copyError = (page: Page) => page.locator("[data-copy-error]");

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

const fillInput = async (page: Page, value: string) => {
  await input(page).fill(value);
  await expect(status(page)).toHaveText("");
};

test("loads empty with actions disabled", async ({ page }) => {
  await page.goto("/xml-formatter");

  await expect(page).toHaveTitle("XML Formatter — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "XML Formatter",
  );

  const breadcrumb = page.getByRole("navigation", { name: "Breadcrumb" });
  await expect(breadcrumb.getByRole("link", { name: "Home" })).toHaveAttribute(
    "href",
    "/",
  );
  await expect(breadcrumb.getByText("XML Formatter")).toBeVisible();

  await expect(input(page)).toHaveValue("");
  await expect(output(page)).toHaveValue("");
  await expect(indentTwo(page)).toBeChecked();
  await expect(format(page)).toBeDisabled();
  await expect(minify(page)).toBeDisabled();
  await expect(validate(page)).toBeDisabled();
  await expect(copy(page)).toBeDisabled();
  await expect(example(page)).toBeEnabled();
  await expect(status(page)).toHaveText("");

  await input(page).fill("   ");
  await expect(format(page)).toBeDisabled();
});

test("formats nested XML with two spaces", async ({ page }) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<root><a>1</a><b></b></root>");
  await format(page).click();

  await expect(output(page)).toHaveValue("<root>\n  <a>1</a>\n  <b/>\n</root>");
  const formatted = await output(page).inputValue();
  await expect(status(page)).toHaveText(
    `Formatted · ${formatted.length} characters`,
  );
  await expect(copy(page)).toBeEnabled();
  await expect(error(page)).toBeHidden();
});

test("supports four-space indentation and clears stale output on change", async ({
  page,
}) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<root><a><b>1</b></a></root>");
  await page.locator('label:has(input[name="indent"][value="4"])').click();
  await format(page).click();

  await expect(output(page)).toHaveValue(
    "<root>\n    <a>\n        <b>1</b>\n    </a>\n</root>",
  );

  await page.locator('label:has(input[name="indent"][value="2"])').click();
  await expect(output(page)).toHaveValue("");
  await expect(copy(page)).toBeDisabled();
});

test("minifies formatting whitespace and keeps mixed content inline", async ({
  page,
}) => {
  await page.goto("/xml-formatter");
  await fillInput(
    page,
    "<root>\n  <a>1</a>\n  <p>Hello <b>world</b> !</p>\n</root>",
  );
  await minify(page).click();

  await expect(output(page)).toHaveValue(
    "<root><a>1</a><p>Hello <b>world</b> !</p></root>",
  );
  const minified = await output(page).inputValue();
  await expect(status(page)).toHaveText(
    `Minified · ${minified.length} characters`,
  );
});

test("validates without producing output", async ({ page }) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<root><a>1</a></root>");
  await validate(page).click();

  await expect(output(page)).toHaveValue("");
  const validated = await input(page).inputValue();
  await expect(status(page)).toHaveText(
    `Valid XML · ${validated.length} characters`,
  );
  await expect(copy(page)).toBeDisabled();
});

test("reports malformed XML with position, detail, and focus", async ({
  page,
}) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<root><a></root>");
  await validate(page).click();

  await expect(error(page)).toHaveText(/Invalid XML at line 1, column \d+\./);
  await expect(errorDetail(page)).toHaveText(/.+/);
  await expect(input(page)).toHaveAttribute("aria-invalid", "true");
  await expect(input(page)).toBeFocused();
  await expect(output(page)).toHaveValue("");
  await expect(copy(page)).toBeDisabled();

  await format(page).click();
  await expect(output(page)).toHaveValue("");
  await expect(error(page)).toContainText("Invalid XML at line 1");
});

test("preserves namespaces, attributes, and escaped values", async ({
  page,
}) => {
  await page.goto("/xml-formatter");
  await fillInput(
    page,
    '<r xmlns="urn:a" xmlns:p="urn:b" id="1"><p:c x="a&amp;b">t</p:c></r>',
  );
  await format(page).click();

  await expect(output(page)).toHaveValue(
    '<r xmlns="urn:a" xmlns:p="urn:b" id="1">\n  <p:c x="a&amp;b">t</p:c>\n</r>',
  );

  await fillInput(page, '<r a="line&#10;next"><t>&lt;x&gt; &amp; y</t></r>');
  await format(page).click();
  await expect(output(page)).toHaveValue(
    '<r a="line&#10;next">\n  <t>&lt;x&gt; &amp; y</t>\n</r>',
  );
});

test("preserves comments, CDATA, processing instructions, and doctype", async ({
  page,
}) => {
  await page.goto("/xml-formatter");

  await fillInput(page, "<r><!--c--><?pi data?><x/></r>");
  await format(page).click();
  await expect(output(page)).toHaveValue(
    "<r>\n  <!--c-->\n  <?pi data?>\n  <x/>\n</r>",
  );

  await fillInput(page, "<r><![CDATA[a < b]]><x/></r>");
  await format(page).click();
  await expect(output(page)).toHaveValue("<r><![CDATA[a < b]]><x/></r>");

  await fillInput(
    page,
    '<?xml version="1.0"?><!DOCTYPE root [<!ELEMENT root (#PCDATA)>]><root>text</root>',
  );
  await format(page).click();
  await expect(output(page)).toHaveValue(
    '<?xml version="1.0"?>\n<!DOCTYPE root [<!ELEMENT root (#PCDATA)>]>\n<root>text</root>',
  );
});

test("rejects custom entity declarations before parsing", async ({ page }) => {
  await page.goto("/xml-formatter");
  await fillInput(page, '<!DOCTYPE r [<!ENTITY foo "bar">]><r>&foo;</r>');
  await validate(page).click();

  await expect(error(page)).toHaveText(
    "Documents with custom entity declarations are not supported for safety.",
  );
  await expect(output(page)).toHaveValue("");
  await expect(input(page)).toBeFocused();
});

test("keeps mixed-content subtrees inline at every depth", async ({ page }) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<p>a<b><i>x</i></b>c</p>");
  await format(page).click();
  await expect(output(page)).toHaveValue("<p>a<b><i>x</i></b>c</p>");

  await fillInput(page, "<r><m>one <b>two <i>three</i></b> four</m><x/></r>");
  await format(page).click();
  await expect(output(page)).toHaveValue(
    "<r>\n  <m>one <b>two <i>three</i></b> four</m>\n  <x/>\n</r>",
  );
});

test("normalizes empty-element pairs without changing meaning", async ({
  page,
}) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<r><a></a><b/><c> </c></r>");
  await format(page).click();

  await expect(output(page)).toHaveValue(
    "<r>\n  <a/>\n  <b/>\n  <c> </c>\n</r>",
  );
});

test("handles Unicode text unchanged", async ({ page }) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<r><t>Hola 😀 你好 &amp; café</t></r>");
  await format(page).click();

  await expect(output(page)).toHaveValue(
    "<r>\n  <t>Hola 😀 你好 &amp; café</t>\n</r>",
  );
});

test("formats a large document without crashing", async ({ page }) => {
  await page.goto("/xml-formatter");
  const items = Array.from(
    { length: 5000 },
    (_, index) => `<item id="${index}">value${index}</item>`,
  ).join("");
  await fillInput(page, `<root>${items}</root>`);
  await format(page).click();

  await expect(status(page)).toContainText("Formatted");
  const value = await output(page).inputValue();
  expect(value.length).toBeGreaterThan(100_000);
  expect(value.startsWith("<root>")).toBe(true);
  expect(value.endsWith("</root>")).toBe(true);
  await expect(error(page)).toBeHidden();
});

test("clears stale output and recovers after invalid input", async ({
  page,
}) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<r><a>1</a></r>");
  await format(page).click();
  await expect(output(page)).not.toHaveValue("");

  await input(page).fill("<r><a></r>");
  await expect(output(page)).toHaveValue("");
  await expect(copy(page)).toBeDisabled();

  await format(page).click();
  await expect(error(page)).toContainText("Invalid XML at line 1");
  await expect(output(page)).toHaveValue("");

  await fillInput(page, "<r><a>fixed</a></r>");
  await format(page).click();
  await expect(output(page)).toHaveValue("<r>\n  <a>fixed</a>\n</r>");
});

test("copies the exact output and reports failure without losing it", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/xml-formatter");
  await fillInput(page, "<r><a>1</a></r>");
  await format(page).click();

  const displayed = await output(page).inputValue();
  await copy(page).click();
  await expect(copySuccess(page)).toBeVisible();
  await expect(copySuccess(page)).toContainText(
    "Output copied to your clipboard.",
  );
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe(displayed);
});

test("reports clipboard failure without losing the output", async ({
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
  await page.goto("/xml-formatter");
  await fillInput(page, "<r><a>1</a></r>");
  await format(page).click();
  const displayed = await output(page).inputValue();

  await copy(page).click();
  await expect(copyError(page)).toBeVisible();
  await expect(copyError(page)).toContainText(
    "Copy failed — select the output and copy it manually.",
  );
  await expect(output(page)).toHaveValue(displayed);
});

test("loads the example and formats it correctly", async ({ page }) => {
  await page.goto("/xml-formatter");
  await example(page).click();

  await expect(input(page)).toHaveValue(/<order/);
  await expect(status(page)).toHaveText("Example loaded.");
  await expect(format(page)).toBeEnabled();

  await format(page).click();
  const value = await output(page).inputValue();
  expect(value).toContain('xmlns="urn:example:shop"');
  expect(value).toContain("<message>Thanks for your <em>order</em>!</message>");
  expect(value).toContain("<![CDATA[Deliver before 5 PM & call on arrival.]]>");
  expect(value).toContain("<?source warehouse?>");

  await page.screenshot({
    path: "test-results/xml-formatter-en.png",
    fullPage: true,
  });
});

test("clear resets input, output, errors, and focus", async ({ page }) => {
  await page.goto("/xml-formatter");
  await fillInput(page, "<r><a>1</a></r>");
  await format(page).click();
  await expect(output(page)).not.toHaveValue("");

  await clear(page).click();

  await expect(input(page)).toHaveValue("");
  await expect(output(page)).toHaveValue("");
  await expect(status(page)).toHaveText("");
  await expect(error(page)).toBeHidden();
  await expect(format(page)).toBeDisabled();
  await expect(copy(page)).toBeDisabled();
  await expect(input(page)).toBeFocused();
});

test("is keyboard operable with focus rings and 44px targets", async ({
  page,
  browserName,
}) => {
  await page.goto("/xml-formatter");
  await page.evaluate(() => {
    const textarea =
      document.querySelector<HTMLTextAreaElement>("[data-input]");
    if (!textarea) throw new Error("XML input missing");
    textarea.value = "<r><a>1</a></r>";
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  });

  await tabTo(page, browserName, indentTwo(page));
  await ring(indentTwo(page).locator(".."));
  await tabTo(page, browserName, format(page));
  await ring(format(page));
  await page.keyboard.press("Enter");
  await expect(output(page)).toHaveValue("<r>\n  <a>1</a>\n</r>");

  await tabTo(page, browserName, input(page));
  await ring(input(page));
  await tabTo(page, browserName, copy(page));
  await ring(copy(page));
  await tabTo(page, browserName, clear(page));
  await ring(clear(page));

  for (const control of [
    indentTwo(page).locator(".."),
    format(page),
    minify(page),
    validate(page),
    example(page),
    input(page),
    copy(page),
    clear(page),
  ]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  }
});

test("exposes labels, descriptions, and live status", async ({ page }) => {
  await page.goto("/xml-formatter");

  await expect(input(page)).toHaveAccessibleName("XML input");
  const describedBy = await input(page).getAttribute("aria-describedby");
  expect(describedBy).toContain("xml-hint");
  expect(describedBy).toContain("xml-error");

  await expect(status(page)).toHaveAttribute("role", "status");
  await expect(status(page)).toHaveAttribute("aria-live", "polite");
  await expect(copy(page)).toBeDisabled();

  await input(page).fill("<r><a></r>");
  await validate(page).click();
  const errorId = await page.locator("[data-error]").getAttribute("id");
  expect(describedBy).toContain(errorId);
  await expect(input(page)).toBeFocused();
});

test("the Spanish page is localized and formats XML", async ({ page }) => {
  await page.goto("/es/xml-formatter");

  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page).toHaveTitle("Formateador XML — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Formateador XML",
  );
  await expect(page.getByLabel("XML de entrada")).toBeVisible();
  await expect(page.getByLabel("Salida formateada")).toBeVisible();
  await expect(page.getByRole("group", { name: "Sangría" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Formatear XML" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Minificar" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Cargar ejemplo" }),
  ).toBeVisible();

  await page.getByRole("button", { name: "Cargar ejemplo" }).click();
  await expect(status(page)).toHaveText("Ejemplo cargado.");
  await page.getByRole("button", { name: "Formatear XML" }).click();
  await expect(status(page)).toContainText("Formateado");
  const esOutput = page.getByLabel("Salida formateada", { exact: true });
  const value = await esOutput.inputValue();
  expect(value).toContain("<mensaje>Gracias por tu <em>pedido</em>!</mensaje>");
  expect(value).toContain(
    "<![CDATA[Entregar antes de las 17:00 y llamar al llegar.]]>",
  );

  await page.getByLabel("XML de entrada").fill("<raiz><a></raiz>");
  await page.getByRole("button", { name: "Validar" }).click();
  await expect(error(page)).toContainText("XML no válido en la línea 1");
  await expect(page.getByText("XML no válido en la línea 1")).toBeVisible();

  await page.screenshot({
    path: "test-results/xml-formatter-es.png",
    fullPage: true,
  });
});

test("keeps the editors and actions usable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/xml-formatter");
  await fillInput(page, "<root><a><b>1</b></a></root>");
  await format(page).click();

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  await expect(input(page)).toBeVisible();
  await expect(output(page)).toBeVisible();
  await expect(format(page)).toBeVisible();
  await expect(copy(page)).toBeVisible();

  await page.screenshot({
    path: "test-results/xml-formatter-320.png",
    fullPage: true,
  });
});

test("never transmits or stores XML, including external DTD references", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(`${request.url()} ${request.postData() ?? ""}`);
  });

  await page.goto("/xml-formatter");
  const secret = "privatexmlformatter7b3c1";
  await fillInput(
    page,
    `<!DOCTYPE r SYSTEM "https://example.com/private.dtd"><r><t>${secret}</t></r>`,
  );
  await format(page).click();
  await expect(output(page)).toHaveValue(new RegExp(secret));
  await page.waitForTimeout(400);

  expect(
    requests.some((request) => request.includes(secret)),
    "XML content must never appear in a request URL or body",
  ).toBe(false);
  expect(
    requests.some((request) => request.includes("example.com")),
    "external DTDs must not be fetched",
  ).toBe(false);

  const origin = new URL(page.url()).origin;
  expect(
    requests.every((request) => request.startsWith(origin)),
    "the formatter must not call a third-party service",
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
  await page.goto("/xml-formatter/");

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/xml-formatter/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="en"]'),
  ).toHaveAttribute("href", "https://appkitx.com/xml-formatter/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/xml-formatter/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", "https://appkitx.com/xml-formatter/");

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
    name: "XML Formatter",
    url: "https://appkitx.com/xml-formatter/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });
  expect(application).not.toHaveProperty("aggregateRating");
  expect(application).not.toHaveProperty("offers");

  await page.goto("/es/xml-formatter/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/es/xml-formatter/",
  );

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(102);
  expect(urls).toContain("https://appkitx.com/xml-formatter/");
  expect(urls).toContain("https://appkitx.com/es/xml-formatter/");
  expect(sitemap).not.toContain("pc-builder");

  expect((await request.get("/pc-builder/")).status()).toBe(404);
  expect((await request.get("/es/pc-builder/")).status()).toBe(404);
});

test("is discoverable from the category, homepage, search, and related tools", async ({
  page,
}) => {
  await page.goto("/developer-tools/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /XML Formatter/ }),
  ).toHaveAttribute("href", "/xml-formatter/");

  await page.goto("/es/developer-tools/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /Formateador XML/ }),
  ).toHaveAttribute("href", "/es/xml-formatter/");

  await page.goto("/");
  await expect(
    page.locator("#tools").getByRole("link", { name: "XML Formatter" }),
  ).toHaveAttribute("href", "/xml-formatter/");

  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("xml formatter");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("XML Formatter");
  await expect(page.getByRole("option")).toHaveAttribute(
    "href",
    "/xml-formatter/",
  );

  await page.goto("/xml-formatter/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /JSON Formatter/ }),
  ).toHaveAttribute("href", "/json-formatter/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /Base64 Encoder/ }),
  ).toHaveAttribute("href", "/base64-encoder/");
});

test("renders without console errors and keeps JSON formatting working", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (failure) => errors.push(String(failure)));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/xml-formatter");
  await fillInput(page, "<r><a>1</a></r>");
  await format(page).click();
  await clear(page).click();
  expect(errors).toEqual([]);

  await page.goto("/json-formatter");
  await page.locator("[data-input]").fill('{"a":1}');
  await page.locator("[data-action]").click();
  await expect(page.locator("[data-output]")).toHaveValue('{\n  "a": 1\n}');
});
