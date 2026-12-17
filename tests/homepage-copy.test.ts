import { describe, expect, it } from "vitest";
import { dictionaries } from "../src/i18n/config";
import { toolsInCategory } from "../src/lib/categories";

/*
 * Homepage copy contract: the hero, default metadata description, and social
 * image alt text describe only tool families that are actually registered.
 * Converters ship as a registered tool family, so the copy must mention them.
 */

const FAMILY_TERMS: Record<
  string,
  {
    calculator: RegExp;
    converter: RegExp;
    developer: RegExp;
    date: RegExp;
    text: RegExp;
  }
> = {
  en: {
    calculator: /calculators?/i,
    converter: /converters?/i,
    developer: /developer/i,
    date: /date and time/i,
    text: /text tools?/i,
  },
  es: {
    calculator: /calculadoras?/i,
    converter: /conversores?/i,
    developer: /desarrollador/i,
    date: /fecha y hora/i,
    text: /herramientas de texto/i,
  },
  fr: {
    calculator: /calculatrices?/i,
    converter: /convertisseurs?/i,
    developer: /développement|développeur/i,
    date: /date et d'heure/i,
    text: /outils de texte/i,
  },
  zh: {
    calculator: /计算器/,
    converter: /转换器/,
    developer: /开发/,
    date: /日期和时间/,
    text: /文本工具|文本/,
  },
  hi: {
    calculator: /कैलकुलेटर/,
    converter: /कन्वर्टर्स|कन्वर्टर/,
    developer: /डेवलपर/,
    date: /दिनांक और समय|तिथि और समय/,
    text: /टेक्स्ट टूल/,
  },
  ar: {
    calculator: /الآلات الحاسبة|حاسبات?/,
    converter: /محولات|محول/,
    developer: /المطورين|للمطورين/,
    date: /التاريخ والوقت/,
    text: /أدوات النص|النص/,
  },
  ur: {
    calculator: /کیلکولیٹر/,
    converter: /کنورٹر|تبدیل/,
    developer: /ڈویلپر/,
    date: /ڈیٹ اینڈ ٹائم|تاریخ اور وقت/,
    text: /ٹیکسٹ ٹول/,
  },
};

describe("homepage copy", () => {
  it("claims converters and text tools only because they are registered", () => {
    expect(toolsInCategory("Converters").length).toBeGreaterThan(0);
    expect(toolsInCategory("Text tools").length).toBeGreaterThan(0);

    for (const [code, dictionary] of Object.entries(dictionaries)) {
      const copy = [
        dictionary.home.heroSubline,
        dictionary.layout.defaultDescription,
        dictionary.layout.socialImageAlt,
      ].join(" ");

      expect(copy, `${code} homepage copy`).toMatch(
        FAMILY_TERMS[code]?.converter ?? /converters?/i,
      );
      expect(copy, `${code} text tools copy`).toMatch(
        FAMILY_TERMS[code]?.text ?? /text tools?/i,
      );
    }
  });

  it("describes every implemented tool family in both locales", () => {
    for (const [code, dictionary] of Object.entries(dictionaries)) {
      const terms = FAMILY_TERMS[code];
      expect(terms, `copy contract for ${code}`).toBeDefined();
      if (terms === undefined) continue;

      const copy = [
        dictionary.home.heroSubline,
        dictionary.layout.defaultDescription,
        dictionary.layout.socialImageAlt,
      ].join(" ");

      expect(copy, `${code} calculator coverage`).toMatch(terms.calculator);
      expect(copy, `${code} converter coverage`).toMatch(terms.converter);
      expect(copy, `${code} developer coverage`).toMatch(terms.developer);
      expect(copy, `${code} date and time coverage`).toMatch(terms.date);
      expect(copy, `${code} text tool coverage`).toMatch(terms.text);
    }
  });

  it("keeps the homepage description and hero copy non-empty", () => {
    for (const [code, dictionary] of Object.entries(dictionaries)) {
      expect(dictionary.home.heroSubline.trim()).not.toBe("");
      expect(dictionary.home.heroPrivacy.trim()).not.toBe("");
      const privacyTerms: Record<string, RegExp> = {
        en: /browser/i,
        es: /navegador/i,
        fr: /navigateur/i,
        zh: /浏览器/,
        hi: /ब्राउज़र/,
        ar: /متصفحك|المتصفح/,
        ur: /براؤزر/,
      };
      expect(dictionary.home.heroPrivacy, `${code} privacy line`).toMatch(
        privacyTerms[code] ?? /./,
      );
      expect(dictionary.layout.defaultDescription.trim()).not.toBe("");
      expect(dictionary.layout.socialImageAlt.trim()).not.toBe("");
    }
  });
});
