import { expect, test } from "@playwright/test";
import { pressTab, tabTo } from "./keyboard";

test("homepage renders the chrome, hero, and token styles", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByRole("banner")).toBeVisible();
  await expect(page.getByRole("contentinfo")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Free tools for everyday work.",
  );
  await expect(
    page.getByText(
      "Everything runs in your browser — no account and no uploads.",
    ),
  ).toBeVisible();
  await expect(page.getByPlaceholder("Search free tools…")).toBeVisible();

  const openLabel = page.getByText("Open tool").first();
  await expect(openLabel).toHaveCSS("color", "rgb(15, 118, 110)");

  const card = page.locator('#tools a[href="/percentage-calculator/"]');
  await expect(card).toHaveCSS("border-radius", "12px");
  await expect(card).toHaveAttribute("href", "/percentage-calculator/");

  await expect(page.getByRole("navigation", { name: "Global" })).toHaveCSS(
    "height",
    "64px",
  );
  await expect(page.locator("body")).toHaveCSS("font-size", "16px");
  await expect(page.locator("body")).toHaveCSS("color", "rgb(15, 23, 42)");
  await expect(page.locator("footer")).toHaveCSS(
    "background-color",
    "rgb(248, 250, 252)",
  );

  await page.screenshot({ path: "test-results/homepage.png", fullPage: true });
});

test("features the student calculator cluster with localized links", async ({
  page,
}) => {
  const cases = [
    {
      path: "/",
      heading: "Student calculators",
      links: [
        ["Marks Percentage Calculator", "/marks-calculator/"],
        ["Percentage Calculator", "/percentage-calculator/"],
        ["CGPA to Percentage Calculator", "/cgpa-calculator/"],
        ["GPA Calculator", "/gpa-calculator/"],
        ["Attendance Percentage Calculator", "/attendance-calculator/"],
      ],
    },
    {
      path: "/es/",
      heading: "Calculadoras para estudiantes",
      links: [
        ["Calculadora de porcentaje de notas", "/es/marks-calculator/"],
        ["Calculadora de porcentajes", "/es/percentage-calculator/"],
        ["Calculadora de CGPA a porcentaje", "/es/cgpa-calculator/"],
        ["Calculadora de GPA", "/es/gpa-calculator/"],
        [
          "Calculadora de porcentaje de asistencia",
          "/es/attendance-calculator/",
        ],
      ],
    },
  ] as const;

  for (const item of cases) {
    await page.goto(item.path);
    const section = page.locator("#student-calculators");
    await expect(
      section.getByRole("heading", { level: 2, name: item.heading }),
    ).toBeVisible();
    for (const [name, href] of item.links) {
      await expect(
        section.getByRole("link", { name: new RegExp(`^${name}`) }),
      ).toHaveAttribute("href", href);
    }
  }
});

test("homepage copy describes every shipped tool family", async ({ page }) => {
  const cases = [
    {
      path: "/",
      families: [
        /calculators?/i,
        /converters?/i,
        /developer/i,
        /date and time/i,
        /text tools?/i,
      ],
    },
    {
      path: "/es/",
      families: [
        /calculadoras?/i,
        /conversores?/i,
        /desarrollador/i,
        /fecha y hora/i,
        /herramientas de texto/i,
      ],
    },
  ];

  for (const item of cases) {
    await page.goto(item.path);

    const heroSubline = await page.locator("main h1 + p").innerText();
    const metaDescription = await page
      .locator('meta[name="description"]')
      .getAttribute("content");
    const copy = `${heroSubline} ${metaDescription ?? ""}`;

    expect(heroSubline.trim()).not.toBe("");
    for (const family of item.families) {
      expect(copy, `${item.path} family coverage`).toMatch(family);
    }
  }
});

test("every shipped tool is an interactive card and footer link", async ({
  page,
}) => {
  await page.goto("/");

  const grid = page.locator("#tools");
  await expect(grid.getByText("Open tool")).toHaveCount(37);
  await expect(grid.getByText("Coming soon")).toHaveCount(0);

  const footer = page.getByRole("contentinfo");
  for (const [name, href] of [
    ["Unit Converter", "/unit-converter/"],
    ["Speed Converter", "/speed-converter/"],
    ["QR Code Generator", "/qr-code-generator/"],
    ["UUID Generator", "/uuid-generator/"],
    ["Hash Generator", "/hash-generator/"],
    ["BMI Calculator", "/bmi-calculator/"],
    ["GPA Calculator", "/gpa-calculator/"],
    ["SGPA Calculator", "/sgpa-calculator/"],
    ["Loan Calculator", "/loan-calculator/"],
    ["EMI Calculator", "/emi-calculator/"],
    ["Compound Interest Calculator", "/compound-interest-calculator/"],
    ["Savings Goal Calculator", "/savings-goal-calculator/"],
    ["Retirement Calculator", "/retirement-calculator/"],
    ["Time Zone Converter", "/time-zone-converter/"],
    ["Scientific Calculator", "/scientific-calculator/"],
    ["Word Counter", "/word-counter/"],
    ["Case Converter", "/case-converter/"],
  ] as const) {
    await expect(
      grid.getByRole("link", { name: new RegExp(`^${name}`) }),
    ).toHaveAttribute("href", href);
    await expect(
      footer.getByRole("link", { name: new RegExp(`^${name}$`) }),
    ).toHaveAttribute("href", href);
  }

  await page.goto("/es/");
  const gridEs = page.locator("#tools");
  await expect(gridEs.getByText("Abrir herramienta")).toHaveCount(37);
  await expect(gridEs.getByText("Próximamente")).toHaveCount(0);
  await expect(
    gridEs.getByRole("link", { name: "Conversor de unidades" }),
  ).toHaveAttribute("href", "/es/unit-converter/");
  await expect(
    gridEs.getByRole("link", { name: "Calculadora de préstamos" }),
  ).toHaveAttribute("href", "/es/loan-calculator/");
  await expect(
    gridEs.getByRole("link", { name: "Calculadora de EMI" }),
  ).toHaveAttribute("href", "/es/emi-calculator/");
  await expect(
    gridEs.getByRole("link", { name: "Calculadora de interés compuesto" }),
  ).toHaveAttribute("href", "/es/compound-interest-calculator/");
  await expect(
    gridEs.getByRole("link", { name: "Calculadora de objetivo de ahorro" }),
  ).toHaveAttribute("href", "/es/savings-goal-calculator/");
  await expect(
    gridEs.getByRole("link", { name: "Calculadora científica" }),
  ).toHaveAttribute("href", "/es/scientific-calculator/");
  await expect(
    gridEs.getByRole("link", { name: "Conversor de velocidad" }),
  ).toHaveAttribute("href", "/es/speed-converter/");
  await expect(
    gridEs.getByRole("link", { name: "Generador de códigos QR" }),
  ).toHaveAttribute("href", "/es/qr-code-generator/");
  await expect(
    gridEs.getByRole("link", { name: "Generador de UUID" }),
  ).toHaveAttribute("href", "/es/uuid-generator/");
  await expect(
    gridEs.getByRole("link", { name: "Generador de hash" }),
  ).toHaveAttribute("href", "/es/hash-generator/");
  await expect(
    gridEs.getByRole("link", { name: "Calculadora de IMC" }),
  ).toHaveAttribute("href", "/es/bmi-calculator/");
  await expect(
    gridEs.getByRole("link", { name: "Calculadora de GPA" }),
  ).toHaveAttribute("href", "/es/gpa-calculator/");
  await expect(
    gridEs.getByRole("link", { name: "Calculadora de SGPA" }),
  ).toHaveAttribute("href", "/es/sgpa-calculator/");
  await expect(
    gridEs.getByRole("link", { name: "Contador de palabras" }),
  ).toHaveAttribute("href", "/es/word-counter/");
  await expect(
    gridEs.getByRole("link", { name: "Conversor de mayúsculas y minúsculas" }),
  ).toHaveAttribute("href", "/es/case-converter/");
});

test("global nav collapses and icon buttons keep 44px targets", async ({
  page,
}) => {
  await page.setViewportSize({ width: 720, height: 900 });
  await page.goto("/");

  const banner = page.getByRole("banner");
  const toggle = banner.getByRole("button", { name: "Menu" });
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  for (const name of ["Search tools", "Menu"]) {
    const box = await banner.getByRole("button", { name }).boundingBox();
    if (!box) throw new Error(`${name} button is not visible`);
    expect(box.width).toBeGreaterThanOrEqual(44);
    expect(box.height).toBeGreaterThanOrEqual(44);
  }

  await page.screenshot({
    path: "test-results/homepage-mobile.png",
    fullPage: false,
  });

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.locator("#global-menu").getByRole("link", { name: "Tools" }),
  ).toBeVisible();
});

test("keyboard focus shows the focus ring on the skip link", async ({
  page,
  browserName,
}) => {
  await page.goto("/");
  await pressTab(page, browserName);

  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await expect(skipLink).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(skipLink).toHaveCSS("outline-width", "2px");
});

test("navigation buttons show the design-system focus ring", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 720, height: 900 });
  await page.goto("/");

  const banner = page.getByRole("banner");
  const search = banner.getByRole("button", { name: "Search tools" });
  const menu = banner.getByRole("button", { name: "Menu" });

  await tabTo(page, browserName, search);
  await expect(search).toBeFocused();
  await expect(search).toHaveCSS("outline-width", "2px");
  await expect(search).toHaveCSS("outline-style", "solid");
  await expect(search).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(search).toHaveCSS("outline-offset", "2px");

  await pressTab(page, browserName);
  await expect(menu).toBeFocused();
  await expect(menu).toHaveCSS("outline-width", "2px");
  await expect(menu).toHaveCSS("outline-style", "solid");
  await expect(menu).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(menu).toHaveCSS("outline-offset", "2px");
});

test("navigation and footer links show pressed states", async ({ page }) => {
  await page.goto("/");

  const navLink = page.getByRole("banner").getByRole("link", { name: "Tools" });
  await navLink.hover();
  await expect(navLink).toHaveCSS("color", "rgb(15, 23, 42)");
  await page.mouse.down();
  await expect(navLink).toHaveCSS("color", "rgb(19, 78, 74)");
  await page.mouse.move(4, 4);
  await page.mouse.up();

  /*
   * Reload before checking the second element. WebKit retains :active when a
   * pressed pointer is released outside the originating link, which would
   * otherwise leak the nav link's pressed state into the footer link.
   */
  await page.goto("/");
  const footerLink = page
    .getByRole("contentinfo")
    .getByRole("link", { name: "Percentage Calculator", exact: true });
  await footerLink.hover();
  await expect(footerLink).toHaveCSS("color", "rgb(15, 118, 110)");
  await page.mouse.down();
  await expect(footerLink).toHaveCSS("color", "rgb(19, 78, 74)");
  await page.mouse.move(4, 4);
  await page.mouse.up();
});

test("global nav uses the AppKitX Folded X logo with brand icon metadata", async ({
  page,
}) => {
  await page.goto("/");

  const logoLink = page
    .getByRole("banner")
    .getByRole("link", { name: "AppKitX" });
  await expect(logoLink).toHaveAttribute("href", "/");

  const logo = logoLink.locator("img");
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute("src", "/brand/appkitx-logo.svg");
  await expect(logo).toHaveAttribute("alt", "AppKitX");
  expect(
    await logo.evaluate(
      (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
    ),
  ).toBe(true);

  const box = await logo.boundingBox();
  expect(Math.round(box?.height ?? 0)).toBe(48);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute(
    "href",
    "/favicon.svg",
  );
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
    "href",
    "/brand/appkitx-icon.png",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    "https://appkitx.com/images/appkitx-og.png",
  );

  await page.getByRole("banner").screenshot({
    path: "test-results/brand-logo-header.png",
  });

  await page.goto("/es/");
  await expect(
    page.getByRole("banner").getByRole("link", { name: "AppKitX" }),
  ).toHaveAttribute("href", "/es/");
});
