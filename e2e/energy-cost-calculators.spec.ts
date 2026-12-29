import { expect, test, type Locator, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";
import { tabTo } from "./keyboard";

/*
 * Fuel and Electricity Cost Calculators: exact arithmetic, unit switching,
 * validation, copy feedback, privacy, localization/RTL, keyboard/focus/targets,
 * 320px layout, structured data, discovery, and sitemap coverage.
 */

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

const fuel = {
  distance: (page: Page) => page.locator("[data-input-distance]"),
  efficiency: (page: Page) => page.locator("[data-input-efficiency]"),
  price: (page: Page) => page.locator("[data-input-price]"),
  cost: (page: Page) => page.locator("[data-cost]"),
  fuelUsed: (page: Page) => page.locator("[data-fuel-used]"),
  caption: (page: Page) => page.locator("[data-result-caption]"),
  error: (page: Page, field: string) => page.locator(`[data-error-${field}]`),
  calculate: (page: Page) => page.getByRole("button", { name: "Calculate" }),
  reset: (page: Page) => page.getByRole("button", { name: "Reset" }),
  copy: (page: Page) => page.getByRole("button", { name: "Copy result" }),
};

const electricity = {
  power: (page: Page) => page.locator("[data-input-power]"),
  hours: (page: Page) => page.locator("[data-input-hours]"),
  days: (page: Page) => page.locator("[data-input-days]"),
  rate: (page: Page) => page.locator("[data-input-rate]"),
  cost: (page: Page) => page.locator("[data-cost]"),
  energy: (page: Page) => page.locator("[data-energy]"),
  caption: (page: Page) => page.locator("[data-result-caption]"),
  error: (page: Page, field: string) => page.locator(`[data-error-${field}]`),
  calculate: (page: Page) => page.getByRole("button", { name: "Calculate" }),
  reset: (page: Page) => page.getByRole("button", { name: "Reset" }),
  copy: (page: Page) => page.getByRole("button", { name: "Copy result" }),
};

const fillFuelMetric = async (page: Page) => {
  await fuel.distance(page).fill("500");
  await fuel.efficiency(page).fill("6");
  await fuel.price(page).fill("1.8");
};

const fillElectricity = async (page: Page) => {
  await electricity.power(page).fill("100");
  await electricity.hours(page).fill("10");
  await electricity.days(page).fill("30");
  await electricity.rate(page).fill("0.2");
};

test("fuel cost calculator computes a metric trip", async ({ page }) => {
  await page.goto("/fuel-cost-calculator");

  await expect(page).toHaveTitle("Fuel Cost Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Fuel Cost Calculator",
  );
  await expect(fuel.cost(page)).toHaveText("—");
  await expect(fuel.fuelUsed(page)).toHaveText("—");
  await expect(fuel.caption(page)).toHaveText("Results appear here");
  await expect(fuel.copy(page)).toBeDisabled();
  await expect(page.getByLabel("Trip distance")).toBeVisible();
  await expect(
    page.getByRole("radio", { name: "L/100 km", exact: true }),
  ).toBeChecked();
  await expect(
    page.getByRole("radio", { name: "km", exact: true }),
  ).toBeChecked();
  await expect(
    page.getByRole("radio", { name: "Per liter", exact: true }),
  ).toBeChecked();

  await fillFuelMetric(page);
  await fuel.calculate(page).click();

  await expect(fuel.cost(page)).toHaveText("54");
  await expect(fuel.fuelUsed(page)).toHaveText("30 L");
  await expect(fuel.caption(page)).toHaveText(
    "500 km at 6 L/100 km uses 30 L.",
  );
  await expect(fuel.copy(page)).toBeEnabled();

  await page.screenshot({
    path: "test-results/fuel-cost-calculator-en.png",
    fullPage: true,
  });
});

test("fuel cost calculator supports US/UK mpg and price units", async ({
  page,
}) => {
  await page.goto("/fuel-cost-calculator");

  await fuel.distance(page).fill("100");
  await fuel.efficiency(page).fill("30");
  await fuel.price(page).fill("3.5");
  await page
    .getByRole("radio", { name: "mi", exact: true })
    .check({ force: true });
  await page
    .getByRole("radio", { name: "mpg (US)", exact: true })
    .check({ force: true });
  await page
    .getByRole("radio", { name: "Per US gallon", exact: true })
    .check({ force: true });
  await fuel.calculate(page).click();

  await expect(fuel.cost(page)).toHaveText("11.67");
  await expect(fuel.fuelUsed(page)).toHaveText("3.33 US gal");
  await expect(fuel.caption(page)).toHaveText(
    "100 mi at 30 mpg (US) uses 3.33 US gal.",
  );

  await fuel.efficiency(page).fill("40");
  await page
    .getByRole("radio", { name: "mpg (UK)", exact: true })
    .check({ force: true });
  await page
    .getByRole("radio", { name: "Per liter", exact: true })
    .check({ force: true });
  await fuel.price(page).fill("1.5");
  await fuel.calculate(page).click();

  await expect(fuel.cost(page)).toHaveText("17.05");
  await expect(fuel.fuelUsed(page)).toHaveText("11.37 L");
  await expect(fuel.caption(page)).toHaveText(
    "100 mi at 40 mpg (UK) uses 11.37 L.",
  );

  await fuel.distance(page).fill("100");
  await page
    .getByRole("radio", { name: "km", exact: true })
    .check({ force: true });
  await page
    .getByRole("radio", { name: "L/100 km", exact: true })
    .check({ force: true });
  await page
    .getByRole("radio", { name: "Per US gallon", exact: true })
    .check({ force: true });
  await fuel.efficiency(page).fill("5");
  await fuel.price(page).fill("4");
  await fuel.calculate(page).click();

  await expect(fuel.cost(page)).toHaveText("5.28");
  await expect(fuel.fuelUsed(page)).toHaveText("1.32 US gal");
  await expect(fuel.caption(page)).toHaveText(
    "100 km at 5 L/100 km uses 1.32 US gal.",
  );
});

test("fuel cost calculator validates inputs, clears stale results, and resets", async ({
  page,
}) => {
  await page.goto("/fuel-cost-calculator");

  await fuel.calculate(page).click();
  for (const field of ["distance", "efficiency", "price"]) {
    await expect(fuel.error(page, field)).toContainText(
      "Enter a valid number.",
    );
  }
  await expect(fuel.distance(page)).toHaveAttribute("aria-invalid", "true");
  await expect(fuel.distance(page)).toBeFocused();

  await fuel.distance(page).fill("0");
  await fuel.efficiency(page).fill("0");
  await fuel.price(page).fill("-1");
  await fuel.calculate(page).click();
  await expect(fuel.error(page, "distance")).toContainText(
    "Enter a distance greater than 0.",
  );
  await expect(fuel.error(page, "efficiency")).toContainText(
    "Enter a fuel efficiency greater than 0.",
  );
  await expect(fuel.error(page, "price")).toContainText(
    "Enter a price of 0 or more.",
  );
  await expect(fuel.cost(page)).toHaveText("—");

  await fillFuelMetric(page);
  await expect(fuel.error(page, "distance")).toBeHidden();
  await expect(fuel.error(page, "efficiency")).toBeHidden();
  await expect(fuel.error(page, "price")).toBeHidden();
  await fuel.calculate(page).click();
  await expect(fuel.cost(page)).toHaveText("54");
  await expect(fuel.copy(page)).toBeEnabled();

  await page
    .getByRole("radio", { name: "Per US gallon", exact: true })
    .check({ force: true });
  await expect(fuel.cost(page)).toHaveText("—");
  await expect(fuel.fuelUsed(page)).toHaveText("—");
  await expect(fuel.copy(page)).toBeDisabled();

  await fuel.reset(page).click();
  await expect(fuel.distance(page)).toHaveValue("");
  await expect(fuel.efficiency(page)).toHaveValue("");
  await expect(fuel.price(page)).toHaveValue("");
  await expect(
    page.getByRole("radio", { name: "Per liter", exact: true }),
  ).toBeChecked();
  await expect(fuel.cost(page)).toHaveText("—");
  await expect(fuel.distance(page)).toBeFocused();
});

test("electricity cost calculator computes kWh and cost from watts or kilowatts", async ({
  page,
}) => {
  await page.goto("/electricity-cost-calculator");

  await expect(page).toHaveTitle("Electricity Cost Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Electricity Cost Calculator",
  );
  await expect(electricity.cost(page)).toHaveText("—");
  await expect(electricity.energy(page)).toHaveText("—");
  await expect(electricity.caption(page)).toHaveText("Results appear here");
  await expect(electricity.copy(page)).toBeDisabled();
  await expect(
    page.getByRole("radio", { name: "Watts (W)", exact: true }),
  ).toBeChecked();

  await fillElectricity(page);
  await electricity.calculate(page).click();

  await expect(electricity.cost(page)).toHaveText("6");
  await expect(electricity.energy(page)).toHaveText("30 kWh");
  await expect(electricity.caption(page)).toHaveText(
    "100 W for 10 hours per day over 30 days uses 30 kWh.",
  );
  await expect(electricity.copy(page)).toBeEnabled();

  await page.screenshot({
    path: "test-results/electricity-cost-calculator-en.png",
    fullPage: true,
  });

  await electricity.power(page).fill("2");
  await page.getByRole("radio", { name: "Kilowatts (kW)", exact: true }).check({
    force: true,
  });
  await electricity.hours(page).fill("2");
  await electricity.days(page).fill("30");
  await electricity.rate(page).fill("0.15");
  await electricity.calculate(page).click();

  await expect(electricity.cost(page)).toHaveText("18");
  await expect(electricity.energy(page)).toHaveText("120 kWh");
  await expect(electricity.caption(page)).toHaveText(
    "2 kW for 2 hours per day over 30 days uses 120 kWh.",
  );
});

test("electricity cost calculator validates ranges, clears stale results, and resets", async ({
  page,
}) => {
  await page.goto("/electricity-cost-calculator");

  await electricity.calculate(page).click();
  for (const field of ["power", "hours", "days", "rate"]) {
    await expect(electricity.error(page, field)).toContainText(
      "Enter a valid number.",
    );
  }
  await expect(electricity.power(page)).toHaveAttribute("aria-invalid", "true");
  await expect(electricity.power(page)).toBeFocused();

  await electricity.power(page).fill("0");
  await electricity.hours(page).fill("25");
  await electricity.days(page).fill("0");
  await electricity.rate(page).fill("-1");
  await electricity.calculate(page).click();

  await expect(electricity.error(page, "power")).toContainText(
    "Enter a power rating greater than 0.",
  );
  await expect(electricity.error(page, "hours")).toContainText(
    "Enter hours per day greater than 0 and no more than 24.",
  );
  await expect(electricity.error(page, "days")).toContainText(
    "Enter a number of days greater than 0.",
  );
  await expect(electricity.error(page, "rate")).toContainText(
    "Enter a rate of 0 or more.",
  );
  await expect(electricity.cost(page)).toHaveText("—");

  await fillElectricity(page);
  await electricity.calculate(page).click();
  await expect(electricity.cost(page)).toHaveText("6");
  await expect(electricity.copy(page)).toBeEnabled();

  await page.getByRole("radio", { name: "Kilowatts (kW)", exact: true }).check({
    force: true,
  });
  await expect(electricity.cost(page)).toHaveText("—");
  await expect(electricity.energy(page)).toHaveText("—");
  await expect(electricity.copy(page)).toBeDisabled();

  await electricity.reset(page).click();
  await expect(electricity.power(page)).toHaveValue("");
  await expect(electricity.hours(page)).toHaveValue("");
  await expect(electricity.days(page)).toHaveValue("");
  await expect(electricity.rate(page)).toHaveValue("");
  await expect(
    page.getByRole("radio", { name: "Watts (W)", exact: true }),
  ).toBeChecked();
  await expect(electricity.cost(page)).toHaveText("—");
  await expect(electricity.power(page)).toBeFocused();
});

test("copies results and reports clipboard failures for both calculators", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/fuel-cost-calculator");
  await fillFuelMetric(page);
  await fuel.calculate(page).click();
  await fuel.copy(page).click();

  await expect(page.locator("[data-copy-status-success]")).toHaveText(
    "Copied to clipboard.",
  );
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "Estimated fuel cost: 54\nFuel needed: 30 L",
  );
  await expect(page.locator("[data-copy-done]")).toBeVisible();

  await page.goto("/electricity-cost-calculator");
  await fillElectricity(page);
  await electricity.calculate(page).click();
  await electricity.copy(page).click();
  await expect(page.locator("[data-copy-status-success]")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "Estimated electricity cost: 6\nEnergy used: 30 kWh",
  );

  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: () => Promise.reject(new Error("permission denied")),
      },
    });
  });
  await page.goto("/fuel-cost-calculator");
  await fillFuelMetric(page);
  await fuel.calculate(page).click();
  await fuel.copy(page).click();
  await expect(page.locator("[data-copy-status-error]")).toContainText(
    "Copy failed — select the result text and copy it manually.",
  );
  await expect(fuel.cost(page)).toHaveText("54");
});

test("keeps inputs and results local with no storage or third-party calls", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(`${request.url()} ${request.postData() ?? ""}`);
  });

  await page.goto("/fuel-cost-calculator");
  await fuel.distance(page).fill("987.65");
  await fuel.efficiency(page).fill("7.89");
  await fuel.price(page).fill("4.32");
  await fuel.calculate(page).click();
  const cost = (await fuel.cost(page).innerText()).trim();
  const caption = (await fuel.caption(page).innerText()).trim();
  expect(cost).not.toBe("—");

  await page.goto("/electricity-cost-calculator");
  await electricity.power(page).fill("123.45");
  await electricity.hours(page).fill("6.78");
  await electricity.days(page).fill("9.01");
  await electricity.rate(page).fill("1.23");
  await electricity.calculate(page).click();
  const energy = (await electricity.energy(page).innerText()).trim();
  const electricityCaption = (
    await electricity.caption(page).innerText()
  ).trim();
  expect(energy).not.toBe("—");

  for (const secret of [
    "987.65",
    cost,
    caption,
    "123.45",
    energy,
    electricityCaption,
  ]) {
    expect(
      requests.some((request) => request.includes(secret)),
      `input/result leaked into a request: ${secret}`,
    ).toBe(false);
  }
  const origin = new URL(page.url()).origin;
  expect(requests.every((request) => request.startsWith(origin))).toBe(true);

  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: localStorage,
      session: sessionStorage,
      cookie: document.cookie,
    }),
  );
  for (const value of ["987.65", "123.45", cost, caption]) {
    expect(storage).not.toContain(value);
  }
});

test("is keyboard operable and keeps 44px targets with focus rings", async ({
  page,
  browserName,
}) => {
  await page.goto("/fuel-cost-calculator");

  await tabTo(page, browserName, fuel.distance(page));
  await ring(fuel.distance(page));
  await fillFuelMetric(page);

  await tabTo(page, browserName, fuel.calculate(page), 30);
  await ring(fuel.calculate(page));
  await page.keyboard.press("Enter");
  await expect(fuel.cost(page)).toHaveText("54");

  await tabTo(page, browserName, fuel.copy(page), 10);
  await ring(fuel.copy(page));

  for (const control of [
    fuel.calculate(page),
    fuel.reset(page),
    fuel.copy(page),
  ]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
  for (const name of [
    "km",
    "mi",
    "L/100 km",
    "mpg (US)",
    "mpg (UK)",
    "Per liter",
    "Per US gallon",
    "Per UK gallon",
  ]) {
    const target = await page
      .getByRole("radio", { name, exact: true })
      .locator("..")
      .boundingBox();
    if (!target) throw new Error(`segment not visible: ${name}`);
    expect(target.height).toBeGreaterThanOrEqual(44);
  }

  await page.goto("/electricity-cost-calculator");
  await tabTo(page, browserName, electricity.power(page));
  await ring(electricity.power(page));
  await fillElectricity(page);
  await tabTo(page, browserName, electricity.calculate(page), 30);
  await page.keyboard.press("Enter");
  await expect(electricity.cost(page)).toHaveText("6");
});

test("Spanish pages translate labels, accept decimal commas, and format results", async ({
  page,
}) => {
  await page.goto("/es/fuel-cost-calculator");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de coste de combustible",
  );
  await expect(page.getByLabel("Distancia del viaje")).toBeVisible();
  await expect(page.getByLabel("Eficiencia de combustible")).toBeVisible();
  await expect(page.getByLabel("Precio del combustible")).toBeVisible();

  await fuel.distance(page).fill("500");
  await fuel.efficiency(page).fill("6");
  await fuel.price(page).fill("1,8");
  await page.getByRole("button", { name: "Calcular" }).click();
  await expect(fuel.cost(page)).toHaveText("54");
  await expect(fuel.fuelUsed(page)).toHaveText("30 L");
  await expect(fuel.caption(page)).toHaveText(
    "Un trayecto de 500 km a 6 L/100 km usa 30 L.",
  );
  await page.screenshot({
    path: "test-results/fuel-cost-calculator-es.png",
    fullPage: true,
  });

  await page.goto("/es/electricity-cost-calculator");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de coste de electricidad",
  );
  await expect(page.getByLabel("Potencia")).toBeVisible();
  await expect(page.getByLabel("Horas al día")).toBeVisible();
  await expect(page.getByLabel("Número de días")).toBeVisible();
  await expect(page.getByLabel("Tarifa eléctrica")).toBeVisible();

  await electricity.power(page).fill("100");
  await electricity.hours(page).fill("10");
  await electricity.days(page).fill("30");
  await electricity.rate(page).fill("0,2");
  await page.getByRole("button", { name: "Calcular" }).click();
  await expect(electricity.cost(page)).toHaveText("6");
  await expect(electricity.energy(page)).toHaveText("30 kWh");
  await expect(electricity.caption(page)).toHaveText(
    "100 W durante 10 horas al día por 30 días usa 30 kWh.",
  );
  await page.screenshot({
    path: "test-results/electricity-cost-calculator-es.png",
    fullPage: true,
  });
});

test("Arabic pages render right-to-left with localized controls", async ({
  page,
}) => {
  await page.goto("/ar/fuel-cost-calculator");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "حاسبة تكلفة الوقود",
  );
  await expect(page.getByLabel("مسافة الرحلة")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "حساب" }).first(),
  ).toBeVisible();

  await page.goto("/ar/electricity-cost-calculator");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "حاسبة تكلفة الكهرباء",
  );
  await expect(page.getByLabel("القدرة المقدرة")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "حساب" }).first(),
  ).toBeVisible();
});

test("keeps both calculators inside the viewport at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });

  for (const path of [
    "/fuel-cost-calculator",
    "/es/fuel-cost-calculator",
    "/electricity-cost-calculator",
    "/es/electricity-cost-calculator",
  ]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow, `${path} overflows horizontally`).toBeLessThanOrEqual(0);

    if (path.includes("fuel")) {
      await fuel.distance(page).fill("1234.56");
      await fuel.efficiency(page).fill("12.34");
      await fuel.price(page).fill("123.45");
      await page
        .locator('[data-calculator-form] button[type="submit"]')
        .click();
      await expect(fuel.cost(page)).not.toHaveText("—");
      await expect(fuel.fuelUsed(page)).toBeVisible();
    } else {
      await electricity.power(page).fill("1234.56");
      await electricity.hours(page).fill("23.5");
      await electricity.days(page).fill("365");
      await electricity.rate(page).fill("12.34");
      await page
        .locator('[data-calculator-form] button[type="submit"]')
        .click();
      await expect(electricity.cost(page)).not.toHaveText("—");
      await expect(electricity.energy(page)).toBeVisible();
    }
    await expect(page.locator("[data-copy]")).toBeVisible();
  }
});

test("exposes canonical, structured data, discovery, and sitemap entries", async ({
  page,
  request,
}) => {
  for (const [slug, name] of [
    ["fuel-cost-calculator", "Fuel Cost Calculator"],
    ["electricity-cost-calculator", "Electricity Cost Calculator"],
  ] as const) {
    await page.goto(`/${slug}/`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://appkitx.com/${slug}/`,
    );
    await expect(
      page.locator('link[rel="alternate"][hreflang="es"]'),
    ).toHaveAttribute("href", `https://appkitx.com/es/${slug}/`);
    await expect(
      page.locator('link[rel="alternate"][hreflang="x-default"]'),
    ).toHaveAttribute("href", `https://appkitx.com/${slug}/`);

    const documents = await page
      .locator('script[type="application/ld+json"]')
      .evaluateAll((scripts) =>
        scripts.map((script) => JSON.parse(script.textContent ?? "")),
      );
    const application = documents.find(
      (document) => document["@type"] === "WebApplication",
    );
    expect(application).toMatchObject({
      name,
      url: `https://appkitx.com/${slug}/`,
      applicationCategory: "UtilitiesApplication",
      isAccessibleForFree: true,
      inLanguage: "en",
    });
    expect(application).not.toHaveProperty("aggregateRating");
    expect(application).not.toHaveProperty("offers");

    await page.goto(`/es/${slug}/`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://appkitx.com/es/${slug}/`,
    );
  }

  await page.goto("/calculators/");
  await expect(
    page.getByRole("main").getByRole("link", { name: /Fuel Cost Calculator/ }),
  ).toHaveAttribute("href", "/fuel-cost-calculator/");
  await expect(
    page
      .getByRole("main")
      .getByRole("link", { name: /Electricity Cost Calculator/ }),
  ).toHaveAttribute("href", "/electricity-cost-calculator/");

  await page.goto("/");
  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("mpg");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText("Fuel Cost Calculator");
  await page.locator("[data-search-input]").fill("kwh");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option")).toContainText(
    "Electricity Cost Calculator",
  );

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(455);
  for (const slug of ["fuel-cost-calculator", "electricity-cost-calculator"]) {
    expect(urls).toContain(`https://appkitx.com/${slug}/`);
    expect(urls).toContain(`https://appkitx.com/es/${slug}/`);
    expect(urls).toContain(`https://appkitx.com/ar/${slug}/`);
  }
  expect(sitemap).not.toContain("pc-builder");
});
