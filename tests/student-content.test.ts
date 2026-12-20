import { describe, expect, it } from "vitest";
import { dictionaries, type LocaleCode } from "../src/i18n/config";

type StudentToolKey =
  "percentage" | "marksCalculator" | "attendanceCalculator" | "cgpaCalculator";

const EXPECTED_SECTIONS: ReadonlyArray<{
  key: StudentToolKey;
  en: string;
  es: string;
}> = [
  {
    key: "percentage",
    en: "More worked examples",
    es: "Más ejemplos resueltos",
  },
  {
    key: "marksCalculator",
    en: "Worked percentage examples",
    es: "Ejemplos de porcentaje resueltos",
  },
  {
    key: "attendanceCalculator",
    en: "Worked attendance scenarios",
    es: "Escenarios de asistencia resueltos",
  },
  {
    key: "cgpaCalculator",
    en: "University and board conversion rules",
    es: "Reglas de conversión de universidades y consejos",
  },
];

describe("student calculator content depth", () => {
  it("ships worked examples and conversion rules in both locales", () => {
    for (const entry of EXPECTED_SECTIONS) {
      for (const locale of ["en", "es"] as const) {
        const tool = dictionaries[locale].tools[entry.key];
        const heading = entry[locale];
        const section = tool.sections.find((item) => item.heading === heading);
        expect(
          section,
          `${locale} ${entry.key} section "${heading}"`,
        ).toBeDefined();
        expect(section?.items?.length ?? 0).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it("keeps the same worked-example depth in every added locale", () => {
    for (const locale of Object.keys(dictionaries) as LocaleCode[]) {
      for (const entry of EXPECTED_SECTIONS) {
        const tool = dictionaries[locale].tools[entry.key];
        expect(
          tool.sections.length,
          `${locale} ${entry.key} section count`,
        ).toBeGreaterThanOrEqual(6);
        expect(
          tool.sections.some((section) => (section.items?.length ?? 0) >= 4),
          `${locale} ${entry.key} needs worked-example list items`,
        ).toBe(true);
      }
    }
  });

  it("ships SGPA coursework and scale guidance in every locale", () => {
    for (const locale of Object.keys(dictionaries) as LocaleCode[]) {
      const tool = dictionaries[locale].tools.sgpaCalculator;
      expect(
        tool.sections.length,
        `${locale} sgpaCalculator section count`,
      ).toBeGreaterThanOrEqual(5);
      const prose = tool.sections
        .flatMap((section) => [
          ...(section.paragraphs ?? []),
          ...(section.items ?? []),
        ])
        .join(" ");
      expect(prose, `${locale} SGPA prose`).toContain("SGPA");
      expect(prose, `${locale} SGPA formula guidance`).toMatch(
        /credits|créditos|crédits|学分|क्रेडिट|اعتمادات|کریڈٹ/i,
      );
      expect(tool.activeScaleDisplay).toContain("{name}");
      expect(tool.activeScaleDisplay).toContain("{max}");
      expect(tool.gpaUnit).toBe("SGPA");
    }
  });

  it("keeps the CBSE, VTU, KTU, Anna, JNTU and Delhi rules documented", () => {
    for (const locale of ["en", "es"] as const) {
      const sections = dictionaries[locale].tools.cgpaCalculator.sections;
      const content = sections
        .flatMap((section) => [
          ...(section.paragraphs ?? []),
          ...(section.items ?? []),
        ])
        .join(" ");
      for (const institution of [
        "CBSE",
        "VTU",
        "KTU",
        "Anna University",
        "JNTU",
        "Delhi University",
      ]) {
        expect(content, `${locale} ${institution}`).toContain(institution);
      }
    }
  });
});
