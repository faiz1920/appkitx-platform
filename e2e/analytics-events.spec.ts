import { expect, test, type Page } from "@playwright/test";
import { prepareClipboard } from "./clipboard";

/*
 * Task 27: the six tool events are consent-gated and carry only the approved
 * parameters. These specs drive the real components and inspect the gtag
 * dataLayer; the preview host never loads the Google tag.
 */
test.use({ storageState: { cookies: [], origins: [] } });

const GRANTED_SCRIPT = () => {
  localStorage.setItem("appkitx.consent", "granted");
};

const analyticsEntries = async (page: Page): Promise<unknown[][]> =>
  page.evaluate(() => {
    const layer = (window as unknown as { dataLayer?: ArrayLike<unknown>[] })
      .dataLayer;
    return (layer ?? []).map((entry) => Array.from(entry));
  });

const eventPayloads = async (
  page: Page,
  name: string,
): Promise<Record<string, string>[]> => {
  const entries = await analyticsEntries(page);
  return entries
    .filter((entry) => entry[0] === "event" && entry[1] === name)
    .map((entry) => entry[2] as Record<string, string>);
};

const eventCount = async (page: Page, name: string): Promise<number> =>
  (await eventPayloads(page, name)).length;

const accept = (page: Page) =>
  page.getByRole("button", { name: "Accept analytics" }).click();

const reject = (page: Page) =>
  page.getByRole("button", { name: "Reject analytics" }).click();

const openCookieSettings = (page: Page) =>
  page
    .getByRole("contentinfo")
    .getByRole("button", { name: "Cookie settings" })
    .click();

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
});

test("default denied emits no tool events", async ({ page }) => {
  await page.goto("/age-calculator/");

  await page.locator("[data-input-birth]").fill("1990-05-15");
  await page
    .locator("[data-tool-form]")
    .evaluate((form: HTMLFormElement) => form.requestSubmit());

  expect(
    await page.evaluate(() => localStorage.getItem("appkitx.consent")),
  ).toBeNull();

  for (const name of [
    "tool_view",
    "tool_start",
    "tool_complete",
    "result_copy",
    "result_download",
    "related_tool_click",
  ]) {
    expect(await eventCount(page, name)).toBe(0);
  }
});

test("granted tool view fires once with the approved context", async ({
  page,
}) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/age-calculator/");

  await expect.poll(() => eventCount(page, "tool_view")).toBe(1);
  await page.waitForTimeout(300);
  expect(await eventCount(page, "tool_view")).toBe(1);

  expect(await eventPayloads(page, "tool_view")).toEqual([
    {
      tool_slug: "age-calculator",
      tool_category: "date-time",
      locale: "en",
    },
  ]);
  expect(await eventCount(page, "page_view")).toBe(0);
});

test("tool_start ignores focus and fires once on first input", async ({
  page,
}) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/age-calculator/");

  const input = page.locator("[data-input-birth]");
  await input.focus();
  await page.waitForTimeout(200);
  expect(await eventCount(page, "tool_start")).toBe(0);

  await input.fill("1990-05-15");
  await expect.poll(() => eventCount(page, "tool_start")).toBe(1);

  expect(await eventPayloads(page, "tool_start")).toEqual([
    expect.objectContaining({
      tool_slug: "age-calculator",
      tool_category: "date-time",
      locale: "en",
      interaction_method: "input",
    }),
  ]);

  await page
    .locator("[data-tool-form]")
    .evaluate((form: HTMLFormElement) => form.requestSubmit());
  expect(await eventCount(page, "tool_start")).toBe(1);
});

test("action buttons record a start before completion", async ({ page }) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/xml-formatter/");

  await page.locator("[data-example]").click();
  await expect(page.locator("[data-validate]")).toBeEnabled();
  await page.locator("[data-validate]").click();

  await expect.poll(() => eventCount(page, "tool_start")).toBe(1);
  expect(await eventPayloads(page, "tool_start")).toEqual([
    expect.objectContaining({
      tool_slug: "xml-formatter",
      tool_category: "developer-tools",
      locale: "en",
      interaction_method: "action",
    }),
  ]);
  await expect.poll(() => eventCount(page, "tool_complete")).toBe(1);
});

test("counts distinct successful operations and dedupes callbacks", async ({
  page,
}) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/age-calculator/");

  const form = page.locator("[data-tool-form]");
  await form.evaluate((element: HTMLFormElement) => element.requestSubmit());
  expect(await eventCount(page, "tool_complete")).toBe(0);

  await page.locator("[data-input-birth]").fill("1990-05-15");
  await form.evaluate((element: HTMLFormElement) => element.requestSubmit());
  await expect.poll(() => eventCount(page, "tool_complete")).toBe(1);

  /*
   * One new operation plus two duplicate callbacks dispatched in the same
   * task. The operation counts once; the duplicate callbacks are collapsed.
   */
  await form.evaluate((element: HTMLFormElement) => {
    element.requestSubmit();
    const root = element.closest("[data-tool-root]");
    for (let index = 0; index < 2; index += 1) {
      root?.dispatchEvent(
        new CustomEvent("appkitx:tool-complete", { bubbles: true }),
      );
    }
  });
  await expect.poll(() => eventCount(page, "tool_complete")).toBe(2);
  await page.waitForTimeout(100);
  expect(await eventCount(page, "tool_complete")).toBe(2);

  await page.locator("[data-input-birth]").fill("1991-06-16");
  await form.evaluate((element: HTMLFormElement) => element.requestSubmit());
  await expect.poll(() => eventCount(page, "tool_complete")).toBe(3);

  expect(await eventPayloads(page, "tool_complete")).toHaveLength(3);
  expect(await eventPayloads(page, "tool_complete")).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        tool_slug: "age-calculator",
        tool_category: "date-time",
        locale: "en",
      }),
    ]),
  );
});

test("live tools coalesce reactive updates into distinct operations", async ({
  page,
}) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/character-counter/");

  const input = page.locator("[data-input]");

  await input.fill("a");
  await page.waitForTimeout(650);
  expect(await eventCount(page, "tool_complete")).toBe(1);

  await input.fill("ab");
  await page.waitForTimeout(650);
  expect(await eventCount(page, "tool_complete")).toBe(2);

  /* A reactive burst is one settled operation, not one event per keystroke. */
  await input.fill("abc");
  await page.waitForTimeout(100);
  await input.fill("abcd");
  await page.waitForTimeout(650);
  expect(await eventCount(page, "tool_complete")).toBe(3);

  await page.waitForTimeout(300);
  expect(await eventCount(page, "tool_complete")).toBe(3);
});

test("result_copy fires only after a successful clipboard write", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/age-calculator/");

  await page.locator("[data-input-birth]").fill("1990-05-15");
  await page
    .locator("[data-tool-form]")
    .evaluate((form: HTMLFormElement) => form.requestSubmit());

  await page.locator("[data-copy]").click();
  await expect.poll(() => eventCount(page, "result_copy")).toBe(1);

  expect(await eventPayloads(page, "result_copy")).toEqual([
    expect.objectContaining({
      tool_slug: "age-calculator",
      tool_category: "date-time",
      locale: "en",
      interaction_method: "clipboard",
    }),
  ]);
  expect(await eventCount(page, "result_download")).toBe(0);
});

test("result_copy does not fire when clipboard access fails", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async () => {
          throw new Error("clipboard denied");
        },
      },
    });
  });
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/age-calculator/");

  await page.locator("[data-input-birth]").fill("1990-05-15");
  await page
    .locator("[data-tool-form]")
    .evaluate((form: HTMLFormElement) => form.requestSubmit());
  await page.locator("[data-copy]").click();

  await page.waitForTimeout(250);
  expect(await eventCount(page, "result_copy")).toBe(0);
});

test("QR completion counts only genuinely changed generations", async ({
  page,
}) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/qr-code-generator/");

  const url = page.locator("#qr-url");
  const downloadPng = page.getByRole("button", { name: "Download PNG" });
  const downloadSvg = page.getByRole("button", { name: "Download SVG" });
  const count = () => eventCount(page, "tool_complete");

  await url.fill("https://example.com/qr-one");
  await page.waitForTimeout(700);
  expect(await count()).toBe(1);

  const png = page.waitForEvent("download");
  await downloadPng.click();
  await png;
  await page.waitForTimeout(700);
  expect(await count()).toBe(1);

  const svg = page.waitForEvent("download");
  await downloadSvg.click();
  await svg;
  await page.waitForTimeout(700);
  expect(await count()).toBe(1);

  /* Blurring the unchanged URL must not count as another generation. */
  await page.getByRole("heading", { name: "Preview" }).click();
  await page.waitForTimeout(700);
  expect(await count()).toBe(1);

  await url.fill("https://example.com/qr-two");
  await page.waitForTimeout(700);
  expect(await count()).toBe(2);

  await url.fill("https://example.com/qr-three");
  await page.waitForTimeout(700);
  expect(await count()).toBe(3);

  await url.fill("not a valid url");
  await page.waitForTimeout(700);
  expect(await count()).toBe(3);

  await url.fill(`https://example.com/${"x".repeat(5000)}`);
  await page.waitForTimeout(700);
  expect(await count()).toBe(3);
  await expect(page.locator("[data-qr-capacity]")).toBeVisible();

  await url.fill("https://example.com/qr-four");
  await page.waitForTimeout(700);
  expect(await count()).toBe(4);

  /* Duplicate render callbacks for the same unchanged value stay collapsed. */
  await url.evaluate((input: HTMLInputElement) => {
    input.dispatchEvent(new Event("change", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
  await page.waitForTimeout(700);
  expect(await count()).toBe(4);
});

test("invalid QR colours do not complete; valid recovery counts once", async ({
  page,
}) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/qr-code-generator/");

  const setColor = async (name: "foreground" | "background", value: string) => {
    await page.locator(`input[name="${name}"]`).evaluate((input, color) => {
      const element = input as HTMLInputElement;
      element.value = color;
      element.dispatchEvent(new Event("input", { bubbles: true }));
      element.dispatchEvent(new Event("change", { bubbles: true }));
    }, value);
  };
  const warning = page.locator("[data-qr-contrast]");
  const count = () => eventCount(page, "tool_complete");

  await page.locator("#qr-url").fill("https://example.com/qr-contrast");
  await page.waitForTimeout(700);
  expect(await count()).toBe(1);

  await setColor("foreground", "#ffffff");
  await setColor("background", "#000000");
  await expect(warning).toBeVisible();
  await expect(page.locator("[data-qr-contrast-text]")).toContainText(
    "looks inverted",
  );
  await page.waitForTimeout(700);
  expect(await count()).toBe(1);

  await setColor("foreground", "#0f172a");
  await setColor("background", "#ffffff");
  await expect(warning).toBeHidden();
  await expect(page.locator("[data-qr-contrast-text]")).toHaveText("");
  await expect(page.locator("[data-qr-preview]")).toBeVisible();
  await page.waitForTimeout(700);
  expect(await count()).toBe(2);

  /* Unchanged blur/download/copy renders must not add another completion. */
  await page.getByRole("heading", { name: "Preview" }).click();
  await page.waitForTimeout(700);
  expect(await count()).toBe(2);
});

test("QR image copy does not add a completion", async ({
  page,
  browserName,
}) => {
  test.skip(
    browserName !== "chromium",
    "Image clipboard writing is only guaranteed in Chromium",
  );
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/qr-code-generator/");

  await page.locator("#qr-url").fill("https://example.com/qr-copy");
  await page.waitForTimeout(700);
  expect(await eventCount(page, "tool_complete")).toBe(1);

  await page.getByRole("button", { name: "Copy image" }).click();
  await expect.poll(() => eventCount(page, "result_copy")).toBe(1);
  await page.waitForTimeout(700);
  expect(await eventCount(page, "tool_complete")).toBe(1);
});

test("result_download fires only for an actual QR download", async ({
  page,
}) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/qr-code-generator/");

  await page.locator("#qr-url").fill("https://example.com/");
  await expect(page.locator("[data-qr-preview]")).toBeVisible();

  const downloadPromise = page.waitForEvent("download");
  await page.locator("[data-qr-download-png]").click();
  await downloadPromise;

  await expect.poll(() => eventCount(page, "result_download")).toBe(1);
  expect(await eventPayloads(page, "result_download")).toEqual([
    expect.objectContaining({
      tool_slug: "qr-code-generator",
      tool_category: "developer-tools",
      locale: "en",
      interaction_method: "png",
    }),
  ]);
});

test("related_tool_click fires for related tool cards, not category links", async ({
  page,
}) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/age-calculator/");

  await page.evaluate(() => {
    for (const link of document.querySelectorAll<HTMLAnchorElement>(
      "[data-related-tools] a[href]",
    )) {
      link.addEventListener("click", (event) => event.preventDefault(), {
        once: true,
      });
    }
  });

  const related = page.locator("[data-related-tools] a[href]").first();
  const href = await related.getAttribute("href");
  const destination = (href ?? "").split("/").filter(Boolean).pop() ?? "";
  await related.click();

  await expect.poll(() => eventCount(page, "related_tool_click")).toBe(1);
  expect(await eventPayloads(page, "related_tool_click")).toEqual([
    expect.objectContaining({
      tool_slug: "age-calculator",
      tool_category: "date-time",
      locale: "en",
      destination_tool: destination,
    }),
  ]);

  await page.evaluate(() => {
    const seeAll = [...document.querySelectorAll<HTMLAnchorElement>("a")].find(
      (link) => link.textContent?.trim() === "See all",
    );
    seeAll?.addEventListener("click", (event) => event.preventDefault(), {
      once: true,
    });
  });
  await page.getByRole("link", { name: "See all" }).click();
  await page.waitForTimeout(150);
  expect(await eventCount(page, "related_tool_click")).toBe(1);
});

test("accepting consent allows subsequent events", async ({ page }) => {
  await page.goto("/age-calculator/");
  await expect(
    page.getByRole("button", { name: "Accept analytics" }),
  ).toBeVisible();

  await accept(page);
  await expect.poll(() => eventCount(page, "tool_view")).toBe(1);

  /* Repeated consent callbacks must not produce another tool_view. */
  await page.evaluate(() => {
    const button = document.querySelector<HTMLButtonElement>(
      "[data-consent-accept]",
    );
    button?.click();
    button?.click();
  });
  await page.waitForTimeout(100);
  expect(await eventCount(page, "tool_view")).toBe(1);

  await page.locator("[data-input-birth]").fill("1990-05-15");
  await page
    .locator("[data-tool-form]")
    .evaluate((form: HTMLFormElement) => form.requestSubmit());

  await expect.poll(() => eventCount(page, "tool_start")).toBe(1);
  await expect.poll(() => eventCount(page, "tool_complete")).toBe(1);
  expect(await eventPayloads(page, "tool_view")).toEqual([
    {
      tool_slug: "age-calculator",
      tool_category: "date-time",
      locale: "en",
    },
  ]);
});

test("rejecting consent produces no events", async ({ page }) => {
  await page.goto("/age-calculator/");
  await reject(page);

  await page.locator("[data-input-birth]").fill("1990-05-15");
  await page
    .locator("[data-tool-form]")
    .evaluate((form: HTMLFormElement) => form.requestSubmit());
  await page.waitForTimeout(200);

  expect(await eventCount(page, "tool_start")).toBe(0);
  expect(await eventCount(page, "tool_complete")).toBe(0);
});

test("revoking consent stops subsequent event emission", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.goto("/age-calculator/");
  await accept(page);

  await page.locator("[data-input-birth]").fill("1990-05-15");
  await page
    .locator("[data-tool-form]")
    .evaluate((form: HTMLFormElement) => form.requestSubmit());
  await page.locator("[data-copy]").click();
  await expect.poll(() => eventCount(page, "result_copy")).toBe(1);

  await openCookieSettings(page);
  await reject(page);
  await page.locator("[data-copy]").click();
  await page.waitForTimeout(250);

  expect(await eventCount(page, "result_copy")).toBe(1);
});

test("Spanish pages send locale es", async ({ page }) => {
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/es/age-calculator/");

  await expect.poll(() => eventCount(page, "tool_view")).toBe(1);
  expect(await eventPayloads(page, "tool_view")).toEqual([
    {
      tool_slug: "age-calculator",
      tool_category: "date-time",
      locale: "es",
    },
  ]);
});

test("event payloads never contain user-entered text", async ({
  page,
  browserName,
}) => {
  await prepareClipboard(page, browserName);
  await page.addInitScript(GRANTED_SCRIPT);
  await page.goto("/character-counter/");

  const secret = "secret@example.com";
  await page.locator("[data-input]").fill(secret);
  await page.locator("[data-copy]").click();
  await expect.poll(() => eventCount(page, "result_copy")).toBe(1);

  const entries = await analyticsEntries(page);
  const payloads = entries
    .filter((entry) => entry[0] === "event")
    .map((entry) => entry[2]);
  expect(JSON.stringify(payloads)).not.toContain(secret);

  const allowed = new Set([
    "tool_slug",
    "tool_category",
    "locale",
    "interaction_method",
    "destination_tool",
  ]);
  for (const payload of payloads) {
    for (const key of Object.keys(payload as Record<string, unknown>)) {
      expect(allowed.has(key)).toBe(true);
    }
  }
});
