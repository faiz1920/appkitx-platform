import { expect, test, type Locator, type Page } from "@playwright/test";
import { tabTo } from "./keyboard";

/*
 * Health & Fitness cluster: calorie/TDEE estimates, sleep-cycle planning,
 * validation, unit switching, localization, keyboard/focus/targets, privacy,
 * CSP cleanliness, category/discovery, structured data, and sitemap coverage.
 */

const ring = async (locator: Locator) => {
  await expect(locator).toHaveCSS("outline-width", "2px");
  await expect(locator).toHaveCSS("outline-style", "solid");
  await expect(locator).toHaveCSS("outline-color", "rgb(13, 148, 136)");
  await expect(locator).toHaveCSS("outline-offset", "2px");
};

const calorie = {
  age: (page: Page) => page.locator("[data-age]"),
  heightCm: (page: Page) => page.locator("[data-height-cm]"),
  feet: (page: Page) => page.locator("[data-height-feet]"),
  inches: (page: Page) => page.locator("[data-height-inches]"),
  weightKg: (page: Page) => page.locator("[data-weight-kg]"),
  weightLb: (page: Page) => page.locator("[data-weight-lb]"),
  result: (page: Page) => page.locator("[data-tdee]"),
  bmr: (page: Page) => page.locator("[data-bmr]"),
  factor: (page: Page) => page.locator("[data-factor]"),
  caption: (page: Page) => page.locator("[data-result-caption]"),
  error: (page: Page, field: string) => page.locator(`[data-error-${field}]`),
  activity: (page: Page, value: string) =>
    page.locator(`[data-activity-option="${value}"]`),
  reset: (page: Page) => page.getByRole("button", { name: "Reset" }),
  calculate: (page: Page) => page.getByRole("button", { name: "Calculate" }),
};

const sleep = {
  time: (page: Page) => page.locator("[data-time]"),
  heading: (page: Page) => page.locator("[data-result-heading]"),
  caption: (page: Page) => page.locator("[data-result-caption]"),
  error: (page: Page) => page.locator("[data-error-time]"),
  plan: (page: Page, cycles: number) => page.locator(`[data-plan="${cycles}"]`),
  planTime: (page: Page, cycles: number) =>
    page.locator(`[data-plan="${cycles}"] [data-plan-time]`),
  planDay: (page: Page, cycles: number) =>
    page.locator(`[data-plan="${cycles}"] [data-plan-day]`),
  reset: (page: Page) => page.getByRole("button", { name: "Reset" }),
};

test("calorie calculator estimates BMR and TDEE in metric units and switches activity", async ({
  page,
}) => {
  await page.goto("/calorie-calculator");
  await expect(page).toHaveTitle("Calorie Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calorie Calculator",
  );
  await expect(calorie.result(page)).toHaveText("—");
  await expect(calorie.caption(page)).toHaveText(
    "Enter your details to estimate daily calories.",
  );
  await expect(page.getByLabel("Age (years)")).toBeVisible();
  await expect(page.getByLabel("Height (cm)")).toBeVisible();
  await expect(page.getByLabel("Weight (kg)")).toBeVisible();

  await calorie.age(page).fill("30");
  await calorie.heightCm(page).fill("175");
  await calorie.weightKg(page).fill("70");

  await expect(calorie.result(page)).toHaveText("2,556 kcal/day");
  await expect(calorie.bmr(page)).toHaveText("1,649 kcal/day");
  await expect(calorie.factor(page)).toHaveText("×1.55");
  await expect(calorie.caption(page)).toHaveText(
    "Daily energy estimate for your activity level.",
  );

  await page.screenshot({
    path: "test-results/calorie-calculator-en.png",
    fullPage: true,
  });

  await calorie.activity(page, "light").click();
  await expect(calorie.factor(page)).toHaveText("×1.375");
  await expect(calorie.result(page)).toHaveText("2,267 kcal/day");

  await page.getByLabel("Female").check({ force: true });
  await expect(calorie.bmr(page)).toHaveText("1,483 kcal/day");

  await calorie.activity(page, "moderate").click();
  await expect(calorie.result(page)).toHaveText("2,298 kcal/day");
});

test("calorie calculator switches to imperial units and validates ranges", async ({
  page,
}) => {
  await page.goto("/calorie-calculator");

  await page.getByLabel("Imperial").check({ force: true });
  await expect(calorie.heightCm(page)).toBeDisabled();
  await expect(calorie.weightKg(page)).toBeDisabled();
  await expect(calorie.feet(page)).toBeEnabled();
  await expect(calorie.inches(page)).toBeEnabled();
  await expect(calorie.weightLb(page)).toBeEnabled();

  await calorie.age(page).fill("30");
  await calorie.feet(page).fill("5");
  await calorie.inches(page).fill("9");
  await calorie.weightLb(page).fill("154.3");
  await expect(calorie.result(page)).toHaveText(/\d[\d,]* kcal\/day/);
  await expect(calorie.bmr(page)).toHaveText(/\d[\d,]* kcal\/day/);
  await expect(calorie.factor(page)).toHaveText("×1.55");

  await page.getByLabel("Metric").check({ force: true });
  await expect(calorie.heightCm(page)).toBeEnabled();
  await expect(calorie.feet(page)).toBeDisabled();

  await calorie.age(page).fill("");
  await calorie.heightCm(page).fill("");
  await calorie.weightKg(page).fill("");
  await calorie.calculate(page).click();
  await expect(calorie.error(page, "age")).toContainText("Enter your age.");
  await expect(calorie.error(page, "height-cm")).toContainText(
    "Enter your height in centimetres.",
  );
  await expect(calorie.error(page, "weight-kg")).toContainText(
    "Enter your weight.",
  );
  await expect(calorie.age(page)).toBeFocused();
  await expect(calorie.age(page)).toHaveAttribute("aria-invalid", "true");
  await expect(calorie.result(page)).toHaveText("—");

  await calorie.age(page).fill("17");
  await calorie.heightCm(page).fill("175");
  await calorie.weightKg(page).fill("70");
  await expect(calorie.result(page)).toHaveText("—");
  await calorie.calculate(page).click();
  await expect(calorie.error(page, "age")).toContainText(
    "Age must be from 18 to 100.",
  );

  await calorie.age(page).fill("30.5");
  await calorie.calculate(page).click();
  await expect(calorie.error(page, "age")).toContainText(
    "Enter age in whole years.",
  );

  await calorie.age(page).fill("30");
  await calorie.heightCm(page).fill("90");
  await calorie.calculate(page).click();
  await expect(calorie.error(page, "height-cm")).toContainText(
    "Height must be from 100 to 250 cm.",
  );

  await calorie.heightCm(page).fill("175");
  await calorie.weightKg(page).fill("700");
  await calorie.calculate(page).click();
  await expect(calorie.error(page, "weight-kg")).toContainText("30 to 300 kg");

  await calorie.weightKg(page).fill("70");
  await calibrationMessage(page);
  await calorie.calculate(page).click();
  await expect(calorie.result(page)).toHaveText("2,556 kcal/day");
  await expect(calorie.error(page, "age")).toBeHidden();
  await expect(calorie.error(page, "height-cm")).toBeHidden();
  await expect(calorie.error(page, "weight-kg")).toBeHidden();

  await calorie.reset(page).click();
  await expect(calorie.age(page)).toHaveValue("");
  await expect(calorie.result(page)).toHaveText("—");
  await expect(calorie.age(page)).toBeFocused();
  await expect(page.getByLabel("Metric")).toBeChecked();
  await expect(
    calorie.activity(page, "moderate").locator("input"),
  ).toBeChecked();
});

async function calibrationMessage(page: Page): Promise<void> {
  await expect(calorie.caption(page)).toHaveText(
    "Daily energy estimate for your activity level.",
  );
}

test("sleep calculator plans from wake time and bedtime with day rollover", async ({
  page,
}) => {
  await page.goto("/sleep-calculator");
  await expect(page).toHaveTitle("Sleep Calculator — AppKitX");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Sleep Calculator",
  );
  await expect(sleep.heading(page)).toHaveText("Go to bed at");
  await expect(sleep.time(page)).toHaveValue("07:00");
  await expect(sleep.planTime(page, 4)).toHaveText("00:45");
  await expect(sleep.planDay(page, 4)).toHaveText("same day");
  await expect(sleep.planTime(page, 5)).toHaveText("23:15");
  await expect(sleep.planDay(page, 5)).toHaveText("previous day");
  await expect(sleep.planTime(page, 6)).toHaveText("21:45");
  await expect(sleep.planDay(page, 6)).toHaveText("previous day");
  await expect(page.locator('[data-plan="4"] [data-plan-duration]')).toHaveText(
    "6 h 15 min",
  );

  await page.screenshot({
    path: "test-results/sleep-calculator-en.png",
    fullPage: true,
  });

  await page.getByLabel("Bedtime").check({ force: true });
  await expect(sleep.heading(page)).toHaveText("Wake up at");
  await expect(page.locator("[data-time-label]")).toHaveText("Bedtime");
  await expect(sleep.time(page)).toBeVisible();
  await sleep.time(page).fill("23:00");
  await expect(sleep.planTime(page, 4)).toHaveText("05:15");
  await expect(sleep.planDay(page, 4)).toHaveText("next day");
  await expect(sleep.planTime(page, 5)).toHaveText("06:45");
  await expect(sleep.planTime(page, 6)).toHaveText("08:15");
  await expect(sleep.planDay(page, 6)).toHaveText("next day");

  await sleep.time(page).fill("08:00");
  await expect(sleep.planTime(page, 4)).toHaveText("14:15");
  await expect(sleep.planDay(page, 4)).toHaveText("same day");

  await sleep.time(page).fill("");
  await expect(sleep.error(page)).toBeVisible();
  await expect(sleep.error(page)).toContainText("Enter a time.");
  await expect(page.locator("[data-plan-list]")).toBeHidden();

  await sleep.time(page).fill("06:30");
  await expect(sleep.error(page)).toBeHidden();
  await expect(sleep.planTime(page, 4)).toHaveText("12:45");
  await expect(sleep.planTime(page, 6)).toHaveText("15:45");

  await page.getByLabel("Wake-up time", { exact: true }).check({ force: true });
  await expect(sleep.heading(page)).toHaveText("Go to bed at");
  await expect(sleep.planTime(page, 4)).toHaveText("00:15");
  await expect(sleep.planTime(page, 6)).toHaveText("21:15");

  await sleep.reset(page).click();
  await expect(sleep.time(page)).toHaveValue("07:00");
  await expect(sleep.planTime(page, 4)).toHaveText("00:45");
  await expect(sleep.time(page)).toBeFocused();
});

test("health tools are keyboard operable with focus rings, labels, and 44px targets", async ({
  page,
  browserName,
}) => {
  await page.goto("/calorie-calculator");
  await tabTo(page, browserName, calorie.age(page));
  await ring(calorie.age(page));
  await tabTo(page, browserName, calorie.heightCm(page));
  await ring(calorie.heightCm(page));
  await tabTo(page, browserName, calorie.weightKg(page));
  await ring(calorie.weightKg(page));

  for (const control of [
    calorie.age(page),
    calorie.heightCm(page),
    calorie.weightKg(page),
    calorie.activity(page, "moderate"),
    calorie.calculate(page),
    calorie.reset(page),
  ]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  }

  await page.goto("/sleep-calculator");
  await tabTo(page, browserName, sleep.time(page));
  await ring(sleep.time(page));
  await expect(page.getByRole("group", { name: "Plan from" })).toBeVisible();
  for (const control of [
    page.locator("label").filter({ hasText: "Wake-up time" }).first(),
    page.locator("label").filter({ hasText: "Bedtime" }).first(),
    sleep.time(page),
    sleep.reset(page),
  ]) {
    const box = await control.boundingBox();
    if (!box) throw new Error("control is not visible");
    expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  }
});

test("health tools localize in Spanish and the category page links both", async ({
  page,
}) => {
  const response = await page.goto("/health-fitness/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Health & Fitness",
  );
  await expect(
    page.getByRole("main").getByRole("heading", { level: 2 }),
  ).toHaveText("Free health & fitness tools");
  const cards = page
    .getByRole("main")
    .getByRole("link")
    .filter({ hasText: "Open tool" });
  await expect(cards).toHaveCount(2);
  await expect(cards.nth(0)).toContainText("Calorie Calculator");
  await expect(cards.nth(0)).toHaveAttribute("href", "/calorie-calculator/");
  await expect(cards.nth(1)).toContainText("Sleep Calculator");
  await expect(cards.nth(1)).toHaveAttribute("href", "/sleep-calculator/");

  await page.screenshot({
    path: "test-results/category-health-fitness-en.png",
    fullPage: true,
  });

  await page.goto("/es/calorie-calculator");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de calorías",
  );
  await page.getByLabel("Edad (años)").fill("30");
  await page.getByLabel("Altura (cm)").fill("175");
  await page.getByLabel("Peso (kg)").fill("70");
  await expect(page.locator("[data-tdee]")).toHaveText("2556 kcal/día");

  await page.goto("/es/sleep-calculator");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calculadora de sueño",
  );
  await expect(page.locator('[data-plan="4"] [data-plan-time]')).toHaveText(
    "00:45",
  );
  await expect(page.locator('[data-plan="5"] [data-plan-day]')).toHaveText(
    "día anterior",
  );

  await page.goto("/es/health-fitness/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Salud y forma física",
  );
});

test("health tools stay local with no console errors, CSP violations, or 320px overflow", async ({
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

  await page.goto("/calorie-calculator");
  await calorie.age(page).fill("30");
  await calorie.heightCm(page).fill("175");
  await calorie.weightKg(page).fill("70");
  await calorie.activity(page, "very").click();

  await page.goto("/sleep-calculator");
  await sleep.time(page).fill("23:15");
  await page.waitForTimeout(300);

  expect(
    requests.filter((request) => request.startsWith("POST ")),
    "health tools must not POST anything",
  ).toEqual([]);
  const origin = new URL(page.url()).origin;
  expect(
    requests.every((request) => request.includes(origin)),
    "health tools must not call a third-party service",
  ).toBe(true);
  const storage = await page.evaluate(() =>
    JSON.stringify({
      local: localStorage,
      session: sessionStorage,
      cookies: document.cookie,
    }),
  );
  expect(storage).not.toContain("175");
  expect(errors).toEqual([]);

  await page.setViewportSize({ width: 320, height: 720 });
  for (const path of [
    "/calorie-calculator",
    "/sleep-calculator",
    "/health-fitness/",
    "/es/calorie-calculator",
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

test("health tool pages expose canonical, alternates, structured data, sitemap entries, and discovery", async ({
  page,
  request,
}) => {
  await page.goto("/calorie-calculator/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://appkitx.com/calorie-calculator/",
  );
  await expect(
    page.locator('link[rel="alternate"][hreflang="es"]'),
  ).toHaveAttribute("href", "https://appkitx.com/es/calorie-calculator/");
  await expect(
    page.locator('link[rel="alternate"][hreflang="x-default"]'),
  ).toHaveAttribute("href", "https://appkitx.com/calorie-calculator/");

  const documents = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((scripts) =>
      scripts.map((script) => JSON.parse(script.textContent ?? "")),
    );
  expect(
    documents.find((document) => document["@type"] === "WebApplication"),
  ).toMatchObject({
    name: "Calorie Calculator",
    url: "https://appkitx.com/calorie-calculator/",
    applicationCategory: "UtilitiesApplication",
    isAccessibleForFree: true,
    inLanguage: "en",
  });

  await page.goto("/sleep-calculator/");
  await expect(
    page.locator("[data-related-tools]").getByRole("link", {
      name: /Calorie Calculator/,
    }),
  ).toHaveAttribute("href", "/calorie-calculator/");

  await page.goto("/");
  await expect(
    page.locator("#categories").getByRole("link", { name: "Health & Fitness" }),
  ).toHaveAttribute("href", "/health-fitness/");

  const sitemap = await (await request.get("/sitemap-0.xml")).text();
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(urls).toHaveLength(434);
  for (const path of [
    "calorie-calculator",
    "sleep-calculator",
    "health-fitness",
  ]) {
    expect(urls).toContain(`https://appkitx.com/${path}/`);
    expect(urls).toContain(`https://appkitx.com/es/${path}/`);
    expect(urls).toContain(`https://appkitx.com/ar/${path}/`);
  }

  await page.waitForLoadState("load");
  await page.keyboard.press("Control+k");
  await expect(page.locator("[data-search-palette]")).toBeVisible();
  await page.locator("[data-search-input]").fill("tdee calculator");
  await expect(page.getByRole("option").first()).toContainText(
    "Calorie Calculator",
  );
});
