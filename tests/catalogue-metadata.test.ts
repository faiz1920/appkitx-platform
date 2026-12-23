import { describe, expect, it } from "vitest";
import { dictionaries } from "../src/i18n/config";
import { translatedPagePaths } from "../src/i18n/routing";
import {
  CATEGORY_IDS,
  publishedCategories,
  toolsInCategory,
} from "../src/lib/categories";
import { GUIDE_SLUGS, INFO_PAGE_PATHS } from "../src/lib/editorial";
import { tools } from "../src/lib/tools";

const LOCALE_CODES = Object.keys(dictionaries) as Array<
  keyof typeof dictionaries
>;

/*
 * Category-page vocabulary per locale: proves the translated copy still
 * describes the actual tool families on each published category page.
 */
const CATEGORY_TERMS: Record<
  string,
  {
    calculators: RegExp[];
    converters: RegExp[];
    dateTime: RegExp[];
  }
> = {
  en: {
    calculators: [
      /loans?/i,
      /interest/i,
      /compound interest|investment growth/i,
      /savings goals?|monthly savings/i,
      /retirement/i,
      /scientific|degrees|radians/i,
    ],
    converters: [/area/i, /volume/i, /speed/i],
    dateTime: [/time zones?|UTC offsets?/i, /age/i, /dates?/i],
  },
  es: {
    calculators: [
      /préstamos?/i,
      /intereses/i,
      /interés compuesto|crecimiento de una inversión/i,
      /objetivos? de ahorro|ahorro mensual/i,
      /jubilación|retiro/i,
      /científic|grados|radianes/i,
    ],
    converters: [/superficie/i, /volumen/i, /velocidad/i],
    dateTime: [/zonas? horarias?|desfases? UTC/i, /edad/i, /fechas?/i],
  },
  fr: {
    calculators: [
      /prêts?/i,
      /intérêts/i,
      /intérêts? composés?|croissance des investissements/i,
      /objectifs? d'épargne|épargne mensuelle/i,
      /retraite/i,
      /scientifiques?|degrés|radians/i,
    ],
    converters: [/surface/i, /volume/i, /vitesse/i],
    dateTime: [/fuseaux horaires?|décalages? UTC/i, /âge/i, /dates?/i],
  },
  zh: {
    calculators: [
      /贷款/,
      /利息/,
      /复利|投资增长/,
      /储蓄目标|每月储蓄/,
      /退休/,
      /科学|度|弧度/,
    ],
    converters: [/面积/, /体积/, /速度/],
    dateTime: [/时区|UTC/, /年龄/, /日期/],
  },
  hi: {
    calculators: [
      /ऋण|लोन/,
      /ब्याज/,
      /चक्रवृद्धि ब्याज|निवेश वृद्धि/,
      /बचत लक्ष्य|मासिक बचत/,
      /सेवानिवृत्ति/,
      /वैज्ञानिक|डिग्री|रेडियन/,
    ],
    converters: [/क्षेत्र/, /आयतन/, /गति/],
    dateTime: [/समय क्षेत्र|UTC/, /आयु/, /तिथि|तारीख/],
  },
  ar: {
    calculators: [
      /القروض|قرض/,
      /الفائدة/,
      /الفائدة المركبة|نمو الاستثمار/,
      /أهداف الادخار|الادخار الشهري/,
      /التقاعد/,
      /العلمية|الدرجات|الراديان/,
    ],
    converters: [/المساحة/, /الحجم/, /السرعة/],
    dateTime: [/المناطق الزمنية|UTC/, /العمر|عمرك/, /التاريخ|التواريخ/],
  },
  ur: {
    calculators: [
      /قرض|قرضے/,
      /سود|انٹرسٹ/,
      /مرکب سود|سرمایہ کاری میں اضافہ/,
      /بچت کا ہدف|بچت کے اہداف|ماہانہ بچت/,
      /ریٹائرمنٹ/,
      /سائنسی|ڈگری|ریڈین/,
    ],
    converters: [/رقبہ/, /حجم/, /رفتار/],
    dateTime: [/ٹائم زون|UTC/, /عمر/, /تاریخ|تاریخیں/],
  },
};

/*
 * Catalogue contract: the tool registry, category derivation, and bilingual
 * metadata describe the same published catalogue. Expected values come from
 * those registries; only the confirmed route baseline is pinned so an
 * accidental extra or missing page cannot pass unnoticed.
 */

describe("published catalogue", () => {
  it("publishes every registered tool in exactly one category", () => {
    expect(tools).toHaveLength(35);
    expect(CATEGORY_IDS).toHaveLength(7);
    expect(publishedCategories()).toEqual(CATEGORY_IDS);

    const members = CATEGORY_IDS.flatMap((category) =>
      toolsInCategory(category),
    );
    expect(members).toHaveLength(tools.length);
    expect(new Set(members.map((tool) => tool.href)).size).toBe(tools.length);
  });

  it("derives the confirmed 413 indexable routes across seven locales", () => {
    const localeLess =
      1 + // homepage
      tools.length +
      publishedCategories().length +
      1 + // guide index
      GUIDE_SLUGS.length +
      Object.keys(INFO_PAGE_PATHS).length;
    const paths = translatedPagePaths();

    expect(paths).toHaveLength(localeLess);
    expect(new Set(paths).size).toBe(paths.length);
    expect(localeLess * LOCALE_CODES.length).toBe(413);
  });
});

describe("tool metadata", () => {
  for (const locale of LOCALE_CODES) {
    it(`ships complete, unique tool metadata in ${locale}`, () => {
      const dictionary = dictionaries[locale];
      const metadata = tools.map((tool) => {
        const strings = dictionary.tools[tool.dictionaryKey];
        expect(strings.name.trim(), `${tool.href} name`).not.toBe("");
        expect(strings.title, `${tool.href} title`).toBe(
          `${strings.name} — AppKitX`,
        );
        expect(
          strings.metaDescription.trim().length,
          `${tool.href} meta description`,
        ).toBeGreaterThan(locale === "zh" ? 30 : 40);
        expect(
          strings.cardDescription.trim().length,
          `${tool.href} card description`,
        ).toBeGreaterThan(0);
        return strings;
      });

      for (const field of [
        "name",
        "title",
        "metaDescription",
        "cardDescription",
      ] as const) {
        const values = metadata.map((strings) => strings[field]);
        expect(new Set(values).size, `${locale} ${field} uniqueness`).toBe(
          metadata.length,
        );
      }
    });
  }

  it("keeps English names and card text aligned with the registry", () => {
    for (const tool of tools) {
      const strings = dictionaries.en.tools[tool.dictionaryKey];
      expect(strings.name).toBe(tool.title);
      expect(strings.cardDescription).toBe(tool.description);
    }
  });
});

describe("category metadata", () => {
  for (const locale of LOCALE_CODES) {
    it(`ships complete, unique category metadata in ${locale}`, () => {
      const dictionary = dictionaries[locale];
      const pages = publishedCategories().map((category) => {
        const strings = dictionary.categories[category];
        const page = strings.page;
        expect(page, `${category} page copy`).toBeDefined();
        if (page === undefined) throw new Error(`${category} page copy`);

        expect(strings.name.trim()).not.toBe("");
        expect(
          page.title.toLowerCase(),
          `${category} title must name the category`,
        ).toContain(strings.name.toLowerCase());
        expect(page.metaDescription.trim().length).toBeGreaterThan(
          locale === "zh" ? 30 : 40,
        );
        expect(page.intro.length).toBeGreaterThan(0);
        return page;
      });

      expect(new Set(pages.map((page) => page.title)).size).toBe(pages.length);
      expect(new Set(pages.map((page) => page.metaDescription)).size).toBe(
        pages.length,
      );
    });

    it(`describes loan, EMI, compound interest, savings goals, retirement, and scientific calculations on the Calculators page in ${locale}`, () => {
      const page = dictionaries[locale].categories.Calculators.page;
      if (page === undefined) throw new Error("Calculators page copy");

      const copy = [page.metaDescription, ...page.intro].join(" ");
      for (const pattern of CATEGORY_TERMS[locale]?.calculators ?? []) {
        expect(copy, `${locale} Calculators copy ${pattern}`).toMatch(pattern);
      }
    });

    it(`describes unit and speed conversions on the Converters page in ${locale}`, () => {
      const page = dictionaries[locale].categories.Converters.page;
      if (page === undefined) throw new Error("Converters page copy");

      const copy = [page.metaDescription, ...page.intro].join(" ");
      for (const pattern of CATEGORY_TERMS[locale]?.converters ?? []) {
        expect(copy, `${locale} Converters copy ${pattern}`).toMatch(pattern);
      }
    });

    it(`describes the time zone converter on the Date & time page in ${locale}`, () => {
      const page = dictionaries[locale].categories["Date & time"].page;
      if (page === undefined) throw new Error("Date & time page copy");

      const copy = [page.metaDescription, ...page.intro].join(" ");
      for (const pattern of CATEGORY_TERMS[locale]?.dateTime ?? []) {
        expect(copy, `${locale} Date & time copy ${pattern}`).toMatch(pattern);
      }
    });
  }
});
