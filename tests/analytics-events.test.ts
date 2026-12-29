import { describe, expect, it } from "vitest";
import { locales } from "../src/i18n/config";
import {
  TOOL_EVENT_LOCALES,
  TOOL_EVENT_NAMES,
  buildToolEventParams,
  isToolEventLocale,
  readAnalyticsConsent,
  sendToolEvent,
  toolSlugFromPath,
  type ToolEventContext,
} from "../src/lib/analytics-events";
import { CATEGORY_SLUGS } from "../src/lib/categories";
import { tools } from "../src/lib/tools";

const context: ToolEventContext = {
  toolSlug: "age-calculator",
  toolCategory: "calculators",
  locale: "en",
};

const storageWith = (value: string | null) => ({
  getItem: () => value,
});

describe("tool analytics event schema", () => {
  it("keeps the six approved event names", () => {
    expect(TOOL_EVENT_NAMES).toEqual([
      "tool_view",
      "tool_start",
      "tool_complete",
      "result_copy",
      "result_download",
      "related_tool_click",
    ]);
  });

  it("builds only the approved base parameters", () => {
    expect(buildToolEventParams("tool_view", context)).toEqual({
      tool_slug: "age-calculator",
      tool_category: "calculators",
      locale: "en",
    });
  });

  it("adds a validated interaction method only when supplied", () => {
    expect(
      buildToolEventParams("tool_start", context, {
        interactionMethod: "input",
      }),
    ).toEqual({
      tool_slug: "age-calculator",
      tool_category: "calculators",
      locale: "en",
      interaction_method: "input",
    });

    expect(
      buildToolEventParams("tool_complete", context, {
        interactionMethod: "submit",
      }),
    ).toHaveProperty("interaction_method", "submit");
    expect(
      buildToolEventParams("tool_start", context, {
        interactionMethod: "action",
      }),
    ).toHaveProperty("interaction_method", "action");
  });

  it("requires a destination for related_tool_click", () => {
    expect(buildToolEventParams("related_tool_click", context)).toBeNull();
    expect(
      buildToolEventParams("related_tool_click", context, {
        destinationTool: "date-calculator",
      }),
    ).toHaveProperty("destination_tool", "date-calculator");
  });

  it("does not add a destination to unrelated events", () => {
    const params = buildToolEventParams("tool_view", context, {
      destinationTool: "date-calculator",
    });
    expect(params).not.toHaveProperty("destination_tool");
  });

  it("accepts every registered locale and rejects unknown codes", () => {
    expect([...TOOL_EVENT_LOCALES].sort()).toEqual(Object.keys(locales).sort());
    for (const locale of TOOL_EVENT_LOCALES) {
      expect(isToolEventLocale(locale), locale).toBe(true);
      expect(
        buildToolEventParams("tool_view", {
          toolSlug: "age-calculator",
          toolCategory: "calculators",
          locale,
        }),
        locale,
      ).toMatchObject({ locale });
    }
    expect(isToolEventLocale("de")).toBe(false);
    expect(isToolEventLocale("")).toBe(false);
  });

  it("already has every registered locale on the client-facing list", () => {
    for (const code of Object.keys(locales)) {
      expect(TOOL_EVENT_LOCALES).toContain(code);
    }
  });

  it("rejects values outside the schema", () => {
    expect(
      buildToolEventParams("tool_view", {
        toolSlug: "Age Calculator",
        toolCategory: "calculators",
        locale: "en",
      }),
    ).toBeNull();
    expect(
      buildToolEventParams("tool_view", {
        toolSlug: "age-calculator",
        toolCategory: "Calculators",
        locale: "en",
      }),
    ).toBeNull();
    expect(
      buildToolEventParams("tool_view", {
        toolSlug: "age-calculator",
        toolCategory: "calculators",
        locale: "de" as "en",
      }),
    ).toBeNull();
    expect(
      buildToolEventParams("tool_start", context, {
        interactionMethod: "focus" as "input",
      }),
    ).toBeNull();
    expect(
      buildToolEventParams("related_tool_click", context, {
        destinationTool: "https://evil.example/",
      }),
    ).toBeNull();
  });

  it("never contains user-content-shaped keys", () => {
    const params = buildToolEventParams("result_copy", context, {
      interactionMethod: "clipboard",
    });
    expect(params).not.toBeNull();
    expect(Object.keys(params ?? {}).sort()).toEqual([
      "interaction_method",
      "locale",
      "tool_category",
      "tool_slug",
    ]);
    for (const forbidden of [
      "value",
      "input",
      "output",
      "result",
      "text",
      "url",
      "email",
      "name",
    ]) {
      expect(params).not.toHaveProperty(forbidden);
    }
  });
});

describe("tool analytics consent gate", () => {
  it("allows only an explicitly granted stored choice", () => {
    expect(readAnalyticsConsent(storageWith("granted"))).toBe(true);
    expect(readAnalyticsConsent(storageWith("denied"))).toBe(false);
    expect(readAnalyticsConsent(storageWith(null))).toBe(false);
    expect(readAnalyticsConsent(storageWith("yes"))).toBe(false);
    expect(readAnalyticsConsent(null)).toBe(false);
  });

  it("fails closed when storage throws", () => {
    const storage = {
      getItem: () => {
        throw new Error("blocked");
      },
    };
    expect(readAnalyticsConsent(storage)).toBe(false);
  });

  it("does not call gtag when consent is denied or missing", () => {
    const calls: unknown[][] = [];
    const gtag = (...args: unknown[]) => calls.push(args);

    expect(
      sendToolEvent(
        "tool_view",
        context,
        {},
        {
          storage: storageWith("denied"),
          gtag,
        },
      ),
    ).toBe(false);
    expect(
      sendToolEvent(
        "tool_view",
        context,
        {},
        {
          storage: storageWith(null),
          gtag,
        },
      ),
    ).toBe(false);
    expect(calls).toEqual([]);
  });

  it("sends one event through the existing gtag integration when granted", () => {
    const calls: unknown[][] = [];
    const gtag = (...args: unknown[]) => calls.push(args);

    expect(
      sendToolEvent(
        "tool_complete",
        context,
        {},
        {
          storage: storageWith("granted"),
          gtag,
        },
      ),
    ).toBe(true);
    expect(calls).toEqual([
      [
        "event",
        "tool_complete",
        {
          tool_slug: "age-calculator",
          tool_category: "calculators",
          locale: "en",
        },
      ],
    ]);
  });

  it("does not send when gtag is unavailable", () => {
    expect(
      sendToolEvent(
        "tool_view",
        context,
        {},
        {
          storage: storageWith("granted"),
          gtag: null,
        },
      ),
    ).toBe(false);
  });

  it("does not send an invalid payload even with consent", () => {
    const calls: unknown[][] = [];
    const gtag = (...args: unknown[]) => calls.push(args);
    const invalid = {
      ...context,
      toolSlug: "Age Calculator",
    };

    expect(
      sendToolEvent(
        "tool_view",
        invalid,
        {},
        {
          storage: storageWith("granted"),
          gtag,
        },
      ),
    ).toBe(false);
    expect(calls).toEqual([]);
  });
});

describe("tool category mapping", () => {
  /*
   * Exact assignments from src/lib/tools.ts, transcribed deliberately rather
   * than derived from names. Age Calculator is Date & time, not Calculators.
   */
  const expected: Record<string, string> = {
    "/percentage-calculator": "calculators",
    "/discount-calculator": "calculators",
    "/loan-calculator": "calculators",
    "/emi-calculator": "calculators",
    "/compound-interest-calculator": "calculators",
    "/savings-goal-calculator": "calculators",
    "/retirement-calculator": "calculators",
    "/scientific-calculator": "calculators",
    "/bmi-calculator": "calculators",
    "/gpa-calculator": "calculators",
    "/sgpa-calculator": "calculators",
    "/cgpa-calculator": "calculators",
    "/attendance-calculator": "calculators",
    "/marks-calculator": "calculators",
    "/tip-calculator": "calculators",
    "/fuel-cost-calculator": "calculators",
    "/electricity-cost-calculator": "calculators",
    "/unit-converter": "converters",
    "/speed-converter": "converters",
    "/base64-encoder": "developer-tools",
    "/json-formatter": "developer-tools",
    "/qr-code-generator": "developer-tools",
    "/uuid-generator": "developer-tools",
    "/hash-generator": "developer-tools",
    "/random-number-generator": "developer-tools",
    "/password-generator": "developer-tools",
    "/xml-formatter": "developer-tools",
    "/date-calculator": "date-time",
    "/time-zone-converter": "date-time",
    "/age-calculator": "date-time",
    "/word-counter": "text-tools",
    "/case-converter": "text-tools",
    "/character-counter": "text-tools",
    "/color-contrast-checker": "color-accessibility",
    "/color-converter": "color-accessibility",
    "/color-blindness-simulator": "color-accessibility",
    "/image-compressor": "image-tools",
    "/image-resizer": "image-tools",
    "/calorie-calculator": "health-fitness",
    "/sleep-calculator": "health-fitness",
  };

  it("maps every registered tool to its exact registry category", () => {
    expect(tools).toHaveLength(40);
    const actual = Object.fromEntries(
      tools.map((tool) => [tool.href, CATEGORY_SLUGS[tool.category]]),
    );
    expect(actual).toEqual(expected);
    expect(actual["/age-calculator"]).toBe("date-time");
  });

  it("produces a valid event payload for every registered tool", () => {
    for (const tool of tools) {
      const params = buildToolEventParams("tool_view", {
        toolSlug: tool.href.replace(/^\//, ""),
        toolCategory: CATEGORY_SLUGS[tool.category],
        locale: "en",
      });
      expect(params, tool.href).not.toBeNull();
    }
  });
});

describe("tool slug derivation", () => {
  it("normalises every locale's tool paths", () => {
    expect(toolSlugFromPath("/age-calculator/")).toBe("age-calculator");
    expect(toolSlugFromPath("/age-calculator")).toBe("age-calculator");
    for (const locale of TOOL_EVENT_LOCALES) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      expect(toolSlugFromPath(`${prefix}/age-calculator/`), locale).toBe(
        "age-calculator",
      );
    }
  });

  it("rejects empty, category and malformed paths", () => {
    expect(toolSlugFromPath("/")).toBeNull();
    expect(toolSlugFromPath("/es/")).toBeNull();
    expect(toolSlugFromPath("/ar/")).toBeNull();
    expect(toolSlugFromPath("/Age Calculator/")).toBeNull();
    expect(toolSlugFromPath("/age_calculator/")).toBeNull();
  });
});
