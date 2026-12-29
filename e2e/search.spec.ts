import { expect, test, type Page } from "@playwright/test";
import { pressTab } from "./keyboard";

const palette = (page: Page) => page.locator("[data-search-palette]");
const searchInput = (page: Page) => page.locator("[data-search-input]");
const heroInput = (page: Page) => page.getByPlaceholder("Search free tools…");

const openWithShortcut = async (page: Page) => {
  /*
   * The palette's Ctrl/Cmd+K listener lives in a deferred module script.
   * A completed navigation can expose its heading before those modules run,
   * so wait for the document lifecycle before sending the shortcut.
   */
  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(palette(page)).toBeVisible();
};

test("homepage search has a visible label and opens the palette with the query", async ({
  page,
}) => {
  await page.goto("/");

  const label = page.locator('label[for="hero-search"]');
  await expect(label).toBeVisible();
  await expect(label).toHaveText("Search tools");

  await heroInput(page).fill("markdown");
  await heroInput(page).press("Enter");

  await expect(palette(page)).toBeVisible();
  await expect(searchInput(page)).toHaveValue("markdown");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Discount Calculator");
});

test("submitting an empty query does nothing", async ({ page }) => {
  await page.goto("/");

  await heroInput(page).fill("   ");
  await heroInput(page).press("Enter");

  await expect(palette(page)).not.toBeVisible();
  await expect(page).toHaveURL(/\/$/);
});

test("opens from the navigation trigger with the input focused", async ({
  page,
}) => {
  await page.goto("/");

  await page
    .getByRole("banner")
    .getByRole("button", { name: "Search tools" })
    .click();

  await expect(palette(page)).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.activeElement ===
          document.querySelector("[data-search-input]"),
      ),
    )
    .toBe(true);

  await page.screenshot({
    path: "test-results/search-palette.png",
    fullPage: false,
  });
});

test("Ctrl+K opens and Escape closes, restoring focus to the opener", async ({
  page,
}) => {
  await page.goto("/");

  await heroInput(page).focus();
  await openWithShortcut(page);

  await page.keyboard.press("Escape");
  await expect(palette(page)).not.toBeVisible();
  await expect(heroInput(page)).toBeFocused();

  const trigger = page
    .getByRole("banner")
    .getByRole("button", { name: "Search tools" });
  await trigger.focus();
  await openWithShortcut(page);

  await page.keyboard.press("Escape");
  await expect(palette(page)).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("arrow keys wrap through results and Enter activates the selection", async ({
  page,
}) => {
  await page.goto("/");
  await openWithShortcut(page);

  await expect(page.getByRole("option")).toHaveCount(40);

  await page.keyboard.press("ArrowDown");
  await expect(searchInput(page)).toHaveAttribute(
    "aria-activedescendant",
    "search-option-0",
  );
  await expect(page.getByRole("option").first()).toHaveAttribute(
    "aria-selected",
    "true",
  );

  await page.keyboard.press("ArrowUp");
  await expect(searchInput(page)).toHaveAttribute(
    "aria-activedescendant",
    "search-option-39",
  );

  await page.keyboard.press("ArrowDown");
  await expect(searchInput(page)).toHaveAttribute(
    "aria-activedescendant",
    "search-option-0",
  );

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/percentage-calculator\/$/);
});

test("typing filters results and shows the empty state", async ({ page }) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("markdown");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Discount Calculator");

  await searchInput(page).fill("zzz");
  await expect(page.getByRole("option")).toHaveCount(0);
  const empty = page.locator("[data-search-empty]");
  await expect(empty).toBeVisible();
  await expect(page.locator("[data-search-empty-message]")).toHaveText(
    "No tools match “zzz”",
  );
  await expect(searchInput(page)).toHaveAttribute("aria-expanded", "false");

  await searchInput(page).fill("");
  await expect(page.getByRole("option")).toHaveCount(40);
  await expect(empty).toBeHidden();
  await expect(searchInput(page)).toHaveAttribute("aria-expanded", "true");
});

test("clicking a result navigates to its route", async ({ page }) => {
  await page.goto("/");
  await openWithShortcut(page);

  await page.getByRole("option", { name: /^Percentage Calculator/ }).click();

  await expect(page).toHaveURL(/\/percentage-calculator\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Percentage Calculator",
  );
});

test("shows the design-system focus ring on the palette input", async ({
  page,
}) => {
  await page.goto("/");
  await openWithShortcut(page);

  await expect(searchInput(page)).toHaveCSS("outline-width", "2px");
  await expect(searchInput(page)).toHaveCSS("outline-style", "solid");
  await expect(searchInput(page)).toHaveCSS(
    "outline-color",
    "rgb(13, 148, 136)",
  );
  await expect(searchInput(page)).toHaveCSS("outline-offset", "2px");
});

test("keeps keyboard focus contained inside the open dialog", async ({
  page,
  browserName,
}) => {
  await page.goto("/");
  await openWithShortcut(page);

  for (let i = 0; i < 5; i++) {
    await pressTab(page, browserName);
    const inside = await page.evaluate(() => {
      const dialog = document.querySelector("[data-search-palette]");
      return dialog?.contains(document.activeElement) ?? false;
    });
    expect(inside).toBe(true);
  }
});

test("searches and navigates from a tool page", async ({ page }) => {
  await page.goto("/discount-calculator");

  await page
    .getByRole("banner")
    .getByRole("button", { name: "Search tools" })
    .click();
  await expect(palette(page)).toBeVisible();

  await searchInput(page).fill("percent");
  /* The marks, tip, CGPA and attendance calculators also match "percent". */
  await expect(page.getByRole("option")).toHaveCount(5);
  await expect(page.getByRole("option").first()).toContainText(
    "Percentage Calculator",
  );
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/percentage-calculator\/$/);
});

test("only lists registered tools with unique routes", async ({ page }) => {
  await page.goto("/");
  await openWithShortcut(page);

  const hrefs = await page
    .getByRole("option")
    .evaluateAll((options) =>
      options.map((option) => option.getAttribute("href")),
    );

  expect([...hrefs].sort()).toEqual([
    "/age-calculator/",
    "/attendance-calculator/",
    "/base64-encoder/",
    "/bmi-calculator/",
    "/calorie-calculator/",
    "/case-converter/",
    "/cgpa-calculator/",
    "/character-counter/",
    "/color-blindness-simulator/",
    "/color-contrast-checker/",
    "/color-converter/",
    "/compound-interest-calculator/",
    "/date-calculator/",
    "/discount-calculator/",
    "/electricity-cost-calculator/",
    "/emi-calculator/",
    "/fuel-cost-calculator/",
    "/gpa-calculator/",
    "/hash-generator/",
    "/image-compressor/",
    "/image-resizer/",
    "/json-formatter/",
    "/loan-calculator/",
    "/marks-calculator/",
    "/password-generator/",
    "/percentage-calculator/",
    "/qr-code-generator/",
    "/random-number-generator/",
    "/retirement-calculator/",
    "/savings-goal-calculator/",
    "/scientific-calculator/",
    "/sgpa-calculator/",
    "/sleep-calculator/",
    "/speed-converter/",
    "/time-zone-converter/",
    "/tip-calculator/",
    "/unit-converter/",
    "/uuid-generator/",
    "/word-counter/",
    "/xml-formatter/",
  ]);
  expect(new Set(hrefs).size).toBe(hrefs.length);

  await expect(palette(page).getByText("Unit Converter")).toBeVisible();
  await expect(palette(page).getByText("Speed Converter")).toBeVisible();
  await expect(palette(page).getByText("Loan Calculator")).toBeVisible();
});

test("finds and opens the developer tools by keyword", async ({ page }) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("base64");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Base64 Encoder");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/base64-encoder\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Base64 Encoder",
  );

  await openWithShortcut(page);
  await searchInput(page).fill("minify");
  await expect(page.getByRole("option")).toHaveCount(2);
  await expect(page.getByRole("option").first()).toContainText(
    "JSON Formatter",
  );
  await expect(page.getByRole("option").nth(1)).toContainText("XML Formatter");

  await openWithShortcut(page);
  await searchInput(page).fill("qr code");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("QR Code Generator");
});

test("finds and opens the text tools by keyword", async ({ page }) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("character count");
  /* The Character Counter title contains "character count". */
  await expect(page.getByRole("option")).toHaveCount(2);
  await expect(page.getByRole("option").first()).toContainText(
    "Character Counter",
  );
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/character-counter\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Character Counter",
  );

  await openWithShortcut(page);
  await searchInput(page).fill("word count");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Word Counter");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/word-counter\/$/);

  await openWithShortcut(page);
  await searchInput(page).fill("uppercase");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Case Converter");

  await searchInput(page).fill("text tools");
  await expect(page.getByRole("option")).toHaveCount(3);
  await expect(page.getByRole("option").nth(0)).toContainText("Word Counter");
  await expect(page.getByRole("option").nth(1)).toContainText("Case Converter");
  await expect(page.getByRole("option").nth(2)).toContainText(
    "Character Counter",
  );
});

test("finds and opens the date tools by keyword", async ({ page }) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("duration");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Date Calculator");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/date-calculator\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Date Calculator",
  );

  await openWithShortcut(page);
  await searchInput(page).fill("how old");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Age Calculator");
});

test("finds and opens the EMI calculator by keyword", async ({ page }) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("amortization");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("EMI Calculator");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/emi-calculator\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "EMI Calculator",
  );

  await openWithShortcut(page);
  await searchInput(page).fill("emi");
  await expect(palette(page).getByRole("option")).toHaveCount(1);
  await expect(palette(page).getByRole("option")).toContainText(
    "EMI Calculator",
  );
});

test("finds and opens the compound interest calculator by keyword", async ({
  page,
}) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("compound interest");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText(
    "Compound Interest Calculator",
  );
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/compound-interest-calculator\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Compound Interest Calculator",
  );

  await openWithShortcut(page);
  await searchInput(page).fill("investment growth");
  await expect(palette(page).getByRole("option")).toHaveCount(1);
  await expect(palette(page).getByRole("option")).toContainText(
    "Compound Interest Calculator",
  );
});

test("finds and opens the savings goal calculator by keyword", async ({
  page,
}) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("savings goal");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText(
    "Savings Goal Calculator",
  );
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/savings-goal-calculator\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Savings Goal Calculator",
  );

  await openWithShortcut(page);
  await searchInput(page).fill("how much to save monthly");
  await expect(palette(page).getByRole("option")).toHaveCount(1);
  await expect(palette(page).getByRole("option")).toContainText(
    "Savings Goal Calculator",
  );
});

test("finds and opens the scientific calculator by keyword", async ({
  page,
}) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("trigonometry");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Scientific Calculator");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/scientific-calculator\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Scientific Calculator",
  );

  await openWithShortcut(page);
  await searchInput(page).fill("radians");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Scientific Calculator");
});

test("finds and opens the speed converter by keyword", async ({ page }) => {
  await page.goto("/");
  await openWithShortcut(page);

  await searchInput(page).fill("mph");
  await expect(palette(page).getByRole("option")).toHaveCount(1);
  await expect(palette(page).getByRole("option")).toContainText(
    "Speed Converter",
  );
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/\/speed-converter\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Speed Converter",
  );

  await openWithShortcut(page);
  await searchInput(page).fill("knots");
  await expect(palette(page).getByRole("option")).toHaveCount(1);
  await expect(palette(page).getByRole("option")).toContainText(
    "Speed Converter",
  );
});

test("uses the full-screen sheet at 320px without horizontal overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await openWithShortcut(page);

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);

  const box = await palette(page).boundingBox();
  if (!box) throw new Error("palette is not visible");
  expect(box.width).toBeGreaterThanOrEqual(319);
  await expect(searchInput(page)).toBeVisible();
  await expect(page.getByRole("option")).toHaveCount(40);
});

test("the Spanish palette searches localized tools and stays localized", async ({
  page,
}) => {
  await page.goto("/es/");
  await openWithShortcut(page);

  await expect(page.getByPlaceholder("Buscar herramientas…")).toBeVisible();
  await searchInput(page).fill("rebaja");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText(
    "Calculadora de descuentos",
  );
  await expect(page.getByRole("option")).toContainText("Calculadoras");

  await page.getByRole("option").click();
  await expect(page).toHaveURL(/\/es\/discount-calculator\/$/);
});

test("the Spanish palette matches accented terms with or without accents", async ({
  page,
}) => {
  await page.goto("/es/");
  await openWithShortcut(page);

  for (const query of ["variacion", "variación", "VARIACION"]) {
    await searchInput(page).fill(query);
    await expect(page.getByRole("option"), query).toHaveCount(1);
    await expect(page.getByRole("option")).toContainText(
      "Calculadora de porcentajes",
    );
  }
});

test("the Spanish palette shows the localized empty state", async ({
  page,
}) => {
  await page.goto("/es/");
  await openWithShortcut(page);

  await searchInput(page).fill("zzz");
  await expect(page.getByRole("option")).toHaveCount(0);
  await expect(page.locator("[data-search-empty]")).toBeVisible();
  await expect(page.locator("[data-search-empty-message]")).toHaveText(
    "Ninguna herramienta coincide con «zzz»",
  );
});

test("the Spanish palette finds the loan calculator and unit converter", async ({
  page,
}) => {
  await page.goto("/es/");
  await openWithShortcut(page);

  for (const [query, name, href] of [
    ["unidades", "Conversor de unidades", "/es/unit-converter/"],
    ["préstamo de coche", "Calculadora de préstamos", "/es/loan-calculator/"],
    ["velocidad", "Conversor de velocidad", "/es/speed-converter/"],
    ["nudos", "Conversor de velocidad", "/es/speed-converter/"],
    ["código qr", "Generador de códigos QR", "/es/qr-code-generator/"],
    [
      "mayúsculas",
      "Conversor de mayúsculas y minúsculas",
      "/es/case-converter/",
    ],
  ] as const) {
    await searchInput(page).fill(query);
    await expect(page.getByRole("option"), `${query} must match`).toHaveCount(
      1,
    );
    await expect(page.getByRole("option")).toContainText(name);
    await expect(page.getByRole("option")).toHaveAttribute("href", href);
  }

  /* Both counters match "contador de palabras"; Word Counter ranks first. */
  await searchInput(page).fill("contador de palabras");
  await expect(page.getByRole("option")).toHaveCount(2);
  await expect(page.getByRole("option").first()).toContainText(
    "Contador de palabras",
  );
  await expect(page.getByRole("option").first()).toHaveAttribute(
    "href",
    "/es/word-counter/",
  );

  /* Shipped tools stay searchable in Spanish. */
  await searchInput(page).fill("codificador");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Codificador Base64");

  await searchInput(page).fill("calculadora de fechas");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Calculadora de fechas");

  await searchInput(page).fill("");
  await expect(page.getByRole("option")).toHaveCount(40);
});
