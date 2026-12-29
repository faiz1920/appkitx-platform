import { describe, expect, it } from "vitest";
import { dictionaries, locales } from "../src/i18n/config";
import type { CategoryStrings } from "../src/i18n/dictionary";
import {
  CATEGORY_IDS,
  CATEGORY_PAGE_MIN_TOOLS,
  CATEGORY_SLUGS,
  categoryPath,
  isCategoryPublished,
  publishedCategories,
  publishedCategoryPaths,
  toolCategory,
  toolsInCategory,
} from "../src/lib/categories";
import { tools } from "../src/lib/tools";

/*
 * M5 invariants: category membership is the tools registry's `category`
 * field, page publication is derived from the registered tool count, slugs
 * are stable and collision-free, and every published category carries
 * page copy in every locale.
 */

describe("category taxonomy", () => {
  it("defines the canonical ids and a slug for every category", () => {
    expect(CATEGORY_IDS).toEqual([...Object.keys(CATEGORY_SLUGS)]);
    for (const category of CATEGORY_IDS) {
      expect(CATEGORY_SLUGS[category]).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("keeps every registered tool in a known category", () => {
    for (const tool of tools) {
      expect(CATEGORY_IDS).toContain(tool.category);
    }
  });

  it("keeps slugs unique and collision-free", () => {
    const slugs = Object.values(CATEGORY_SLUGS);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const slug of slugs) {
      expect(Object.hasOwn(locales, slug), `${slug} is a locale code`).toBe(
        false,
      );
      for (const tool of tools) {
        const firstSegment = tool.href.split("/").filter(Boolean)[0];
        expect(slug, `${slug} collides with tool route ${tool.href}`).not.toBe(
          firstSegment,
        );
      }
    }
  });

  it("builds locale-less category paths", () => {
    expect(categoryPath("Calculators")).toBe("/calculators");
  });
});

describe("category membership", () => {
  it("returns only registered tools of the requested category", () => {
    for (const category of CATEGORY_IDS) {
      const members = toolsInCategory(category);
      for (const member of members) {
        expect(member.category).toBe(category);
        expect(tools).toContain(member);
      }
    }
    expect(toolsInCategory("Calculators").map((tool) => tool.href)).toEqual([
      "/percentage-calculator",
      "/discount-calculator",
      "/loan-calculator",
      "/emi-calculator",
      "/compound-interest-calculator",
      "/savings-goal-calculator",
      "/retirement-calculator",
      "/scientific-calculator",
      "/bmi-calculator",
      "/gpa-calculator",
      "/cgpa-calculator",
      "/attendance-calculator",
      "/marks-calculator",
      "/tip-calculator",
      "/sgpa-calculator",
      "/fuel-cost-calculator",
      "/electricity-cost-calculator",
    ]);
    expect(toolsInCategory("Converters").map((tool) => tool.href)).toEqual([
      "/unit-converter",
      "/speed-converter",
    ]);
    expect(toolsInCategory("Developer tools").map((tool) => tool.href)).toEqual(
      [
        "/base64-encoder",
        "/json-formatter",
        "/qr-code-generator",
        "/uuid-generator",
        "/hash-generator",
        "/random-number-generator",
        "/password-generator",
        "/xml-formatter",
      ],
    );
    expect(toolsInCategory("Date & time").map((tool) => tool.href)).toEqual([
      "/date-calculator",
      "/time-zone-converter",
      "/age-calculator",
    ]);
    expect(toolsInCategory("Text tools").map((tool) => tool.href)).toEqual([
      "/word-counter",
      "/case-converter",
      "/character-counter",
    ]);
    expect(
      toolsInCategory("Color & Accessibility").map((tool) => tool.href),
    ).toEqual([
      "/color-contrast-checker",
      "/color-converter",
      "/color-blindness-simulator",
    ]);
    expect(toolsInCategory("Image tools").map((tool) => tool.href)).toEqual([
      "/image-compressor",
      "/image-resizer",
    ]);
    expect(
      toolsInCategory("Health & Fitness").map((tool) => tool.href),
    ).toEqual(["/calorie-calculator", "/sleep-calculator"]);
  });

  it("derives a tool's category from the registry and fails fast otherwise", () => {
    expect(toolCategory("/percentage-calculator")).toBe("Calculators");
    expect(toolCategory("/discount-calculator")).toBe("Calculators");
    expect(toolCategory("/loan-calculator")).toBe("Calculators");
    expect(toolCategory("/emi-calculator")).toBe("Calculators");
    expect(toolCategory("/compound-interest-calculator")).toBe("Calculators");
    expect(toolCategory("/savings-goal-calculator")).toBe("Calculators");
    expect(toolCategory("/retirement-calculator")).toBe("Calculators");
    expect(toolCategory("/scientific-calculator")).toBe("Calculators");
    expect(toolCategory("/bmi-calculator")).toBe("Calculators");
    expect(toolCategory("/gpa-calculator")).toBe("Calculators");
    expect(toolCategory("/sgpa-calculator")).toBe("Calculators");
    expect(toolCategory("/tip-calculator")).toBe("Calculators");
    expect(toolCategory("/fuel-cost-calculator")).toBe("Calculators");
    expect(toolCategory("/electricity-cost-calculator")).toBe("Calculators");
    expect(toolCategory("/unit-converter")).toBe("Converters");
    expect(toolCategory("/speed-converter")).toBe("Converters");
    expect(toolCategory("/qr-code-generator")).toBe("Developer tools");
    expect(toolCategory("/uuid-generator")).toBe("Developer tools");
    expect(toolCategory("/hash-generator")).toBe("Developer tools");
    expect(toolCategory("/random-number-generator")).toBe("Developer tools");
    expect(toolCategory("/password-generator")).toBe("Developer tools");
    expect(toolCategory("/xml-formatter")).toBe("Developer tools");
    expect(toolCategory("/date-calculator")).toBe("Date & time");
    expect(toolCategory("/time-zone-converter")).toBe("Date & time");
    expect(toolCategory("/age-calculator")).toBe("Date & time");
    expect(toolCategory("/word-counter")).toBe("Text tools");
    expect(toolCategory("/case-converter")).toBe("Text tools");
    expect(toolCategory("/character-counter")).toBe("Text tools");
    expect(toolCategory("/color-contrast-checker")).toBe(
      "Color & Accessibility",
    );
    expect(toolCategory("/color-converter")).toBe("Color & Accessibility");
    expect(toolCategory("/color-blindness-simulator")).toBe(
      "Color & Accessibility",
    );
    expect(toolCategory("/image-compressor")).toBe("Image tools");
    expect(toolCategory("/image-resizer")).toBe("Image tools");
    expect(toolCategory("/calorie-calculator")).toBe("Health & Fitness");
    expect(toolCategory("/sleep-calculator")).toBe("Health & Fitness");
    expect(() => toolCategory("/not-a-tool")).toThrow(/unregistered tool/i);
  });
});

describe("category page publication", () => {
  it("requires at least two registered tools", () => {
    expect(CATEGORY_PAGE_MIN_TOOLS).toBe(2);
    expect(isCategoryPublished("Calculators")).toBe(true);
    expect(isCategoryPublished("Developer tools")).toBe(true);
    expect(isCategoryPublished("Date & time")).toBe(true);
    expect(isCategoryPublished("Converters")).toBe(true);
    expect(isCategoryPublished("Text tools")).toBe(true);
    expect(isCategoryPublished("Color & Accessibility")).toBe(true);
    expect(isCategoryPublished("Image tools")).toBe(true);
    expect(isCategoryPublished("Health & Fitness")).toBe(true);
  });

  it("derives the published set from the registry", () => {
    const expected = CATEGORY_IDS.filter(
      (category) => toolsInCategory(category).length >= CATEGORY_PAGE_MIN_TOOLS,
    );
    expect(publishedCategories()).toEqual(expected);
    expect(publishedCategoryPaths()).toEqual(
      expected.map((category) => categoryPath(category)),
    );
    expect(publishedCategories()).toEqual([
      "Calculators",
      "Converters",
      "Developer tools",
      "Date & time",
      "Text tools",
      "Color & Accessibility",
      "Image tools",
      "Health & Fitness",
    ]);
  });
});

describe("category page copy", () => {
  it("ships a name for every category in every locale", () => {
    for (const dictionary of Object.values(dictionaries)) {
      for (const category of CATEGORY_IDS) {
        expect(
          dictionary.categories[category].name.trim().length,
        ).toBeGreaterThan(0);
      }
    }
    expect(dictionaries.en.categories.Calculators.name).toBe("Calculators");
    expect(dictionaries.es.categories.Calculators.name).toBe("Calculadoras");
  });

  it("ships complete page copy for every published category in every locale", () => {
    for (const [code, dictionary] of Object.entries(dictionaries)) {
      for (const category of publishedCategories()) {
        const entry = dictionary.categories[category];
        expect(
          entry.page,
          `${code} is missing ${category} page copy`,
        ).toBeDefined();
        const page = entry.page;
        if (page === undefined) continue;

        expect(page.title.trim().length).toBeGreaterThan(0);
        expect(page.metaDescription.trim().length).toBeGreaterThan(0);
        expect(page.toolsHeading.trim().length).toBeGreaterThan(0);
        expect(page.intro.length).toBeGreaterThan(0);
        for (const paragraph of page.intro) {
          expect(paragraph.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("does not hardcode the number of tools in category page intros", () => {
    for (const [code, dictionary] of Object.entries(dictionaries)) {
      for (const category of publishedCategories()) {
        const page = dictionary.categories[category].page;
        if (page === undefined) continue;

        const firstParagraph = page.intro[0] ?? "";
        const fullIntro = page.intro.join(" ");

        expect(firstParagraph, `${code} ${category} intro start`).not.toMatch(
          /^\s*(?:\d+|two|three|four|dos|tres|cuatro)\b/i,
        );
        expect(
          fullIntro,
          `${code} ${category} fixed-count pronouns`,
        ).not.toMatch(/\b(?:both|ambas)\b/i);
      }
    }
  });
});

/*
 * Compile-time proof that the category name stays required: dropping it
 * would no longer satisfy CategoryStrings, so this sentinel only resolves to
 * `true` while the contract holds.
 */
type CategoryNameRequired =
  Omit<CategoryStrings, "name"> extends CategoryStrings ? never : true;

const categoryNameRequired: CategoryNameRequired = true;

describe("category dictionary type safety", () => {
  it("keeps the category name required", () => {
    expect(categoryNameRequired).toBe(true);
  });
});
