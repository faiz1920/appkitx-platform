import { expect, test, type Page } from "@playwright/test";

const share = (page: Page) => page.locator("[data-share]");

const openedUrls = async (page: Page): Promise<string[]> =>
  page.evaluate(
    () => (window as unknown as { __openedUrls?: string[] }).__openedUrls ?? [],
  );

const resetOpenedUrls = async (page: Page) => {
  await page.evaluate(() => {
    (window as unknown as { __openedUrls?: string[] }).__openedUrls = [];
  });
};

const expectSharedText = async (page: Page, fragments: string[]) => {
  const urls = await openedUrls(page);
  expect(urls).toHaveLength(1);
  const opened = new URL(urls[0]!);
  expect(opened.origin).toBe("https://wa.me");
  expect(opened.pathname).toBe("/");
  const text = opened.searchParams.get("text");
  expect(text).toBeTruthy();
  const currentPage = `${new URL(page.url()).origin}${new URL(page.url()).pathname}`;
  expect(text).toContain(currentPage);
  for (const fragment of fragments) expect(text).toContain(fragment);
  await resetOpenedUrls(page);
};

const captureOpenedWindow = async (page: Page) => {
  await page.addInitScript(() => {
    (window as unknown as { __openedUrls: string[] }).__openedUrls = [];
    window.open = ((url?: string | URL) => {
      const target = window as unknown as { __openedUrls: string[] };
      if (url) target.__openedUrls.push(String(url));
      return null;
    }) as typeof window.open;
  });
};

test("share buttons stay disabled until a result exists and open WhatsApp links with the result", async ({
  page,
}) => {
  await captureOpenedWindow(page);

  await page.goto("/percentage-calculator/");
  await expect(share(page)).toBeDisabled();
  await page.getByLabel("Percentage (X%)").fill("25");
  await page.getByLabel("Value (Y)").fill("80");
  await page.getByRole("button", { name: "Calculate" }).click();
  await expect(share(page)).toBeEnabled();
  await share(page).click();
  await expectSharedText(page, ["20 — 25% of 80."]);

  await page.goto("/attendance-calculator/");
  await expect(share(page)).toBeDisabled();
  await page.locator("[data-attended]").fill("9");
  await page.locator("[data-total]").fill("10");
  await page.locator("[data-attendance-form] button[type=submit]").click();
  await expect(share(page)).toBeEnabled();
  await share(page).click();
  await expectSharedText(page, ["90.00%"]);

  await page.goto("/marks-calculator/");
  await expect(share(page)).toBeDisabled();
  await page.locator("[data-obtained]").fill("456");
  await page.locator("[data-max]").fill("500");
  await page.locator("[data-marks-form] button[type=submit]").click();
  await expect(share(page)).toBeEnabled();
  await share(page).click();
  await expectSharedText(page, ["91.20%"]);

  await page.goto("/cgpa-calculator/");
  await expect(share(page)).toBeDisabled();
  await page.locator("[data-value]").fill("8.2");
  await page.locator("[data-multiplier]").fill("9.5");
  await page.locator("[data-cgpa-form] button[type=submit]").click();
  await expect(share(page)).toBeEnabled();
  await share(page).click();
  await expectSharedText(page, ["77.90"]);

  await page.goto("/gpa-calculator/");
  await expect(share(page)).toBeDisabled();
  const firstRow = page.locator("[data-course-row]").first();
  await firstRow.locator("[data-course-credits]").fill("3");
  await firstRow.locator("[data-course-grade]").selectOption("A");
  await page.locator("[data-gpa-form] button[type=submit]").click();
  await expect(share(page)).toBeEnabled();
  await share(page).click();
  await expectSharedText(page, ["4.00", "4.0 letter scale"]);
});
