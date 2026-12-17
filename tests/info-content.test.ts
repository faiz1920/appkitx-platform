import { describe, expect, it } from "vitest";
import { INFO_CONTENT } from "../src/i18n/info-content";
import { INFO_PAGE_PATHS, type InfoPageKey } from "../src/lib/editorial";

const ADDED_LOCALES = ["fr", "zh", "hi", "ar", "ur"] as const;
const INFO_KEYS = Object.keys(INFO_PAGE_PATHS) as InfoPageKey[];

describe("generated information-page translations", () => {
  it("ships every information page body and description for added locales", () => {
    for (const locale of ADDED_LOCALES) {
      const content = INFO_CONTENT[locale];
      expect(content, locale).toBeDefined();
      expect(content?.note.trim(), `${locale} translation note`).not.toBe("");
      for (const key of INFO_KEYS) {
        const page = content?.pages[key];
        expect(
          page?.description.trim(),
          `${locale}/${key} description`,
        ).not.toBe("");
        expect(
          page?.bodyHtml.trim().length,
          `${locale}/${key} body length`,
        ).toBeGreaterThan(200);
        expect(
          page?.bodyHtml,
          `${locale}/${key} unresolved translation tokens`,
        ).not.toMatch(/\[\[\[\d+\]\]\]/);
        expect(
          page?.bodyHtml,
          `${locale}/${key} raw template markers`,
        ).not.toMatch(/\{\w+\}/);
        for (const match of page?.bodyHtml.matchAll(/href="(\/[^"]*)"/g) ??
          []) {
          expect(
            match[1].startsWith(`/${locale}/`),
            `${locale}/${key} internal link ${match[1]}`,
          ).toBe(true);
        }
      }
    }
  });

  it("keeps English and Spanish on their hand-authored page bodies", () => {
    expect(INFO_CONTENT.en).toBeUndefined();
    expect(INFO_CONTENT.es).toBeUndefined();
  });
});
