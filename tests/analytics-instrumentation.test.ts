import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const TOOL_COMPONENTS = [
  "AgeCalculator",
  "Base64Encoder",
  "BmiCalculator",
  "CaseConverter",
  "CharacterCounter",
  "CompoundInterestCalculator",
  "DateCalculator",
  "DiscountCalculator",
  "ElectricityCostCalculator",
  "EmiCalculator",
  "FuelCostCalculator",
  "GpaCalculator",
  "HashGenerator",
  "JsonFormatter",
  "LoanCalculator",
  "PasswordGenerator",
  "PercentageCalculator",
  "QrCodeGenerator",
  "RandomNumberGenerator",
  "RetirementCalculator",
  "SavingsGoalCalculator",
  "ScientificCalculator",
  "SpeedConverter",
  "TimeZoneConverter",
  "TipCalculator",
  "UnitConverter",
  "UuidGenerator",
  "WordCounter",
  "XmlFormatter",
] as const;

const read = (path: string) => readFileSync(path, "utf8");

describe("tool analytics instrumentation coverage", () => {
  it("announces completion from every registered tool", () => {
    for (const component of TOOL_COMPONENTS) {
      const source = read(`src/components/${component}.astro`);
      expect(source, component).toContain("appkitx:tool-complete");
    }
  });

  it("announces copy success from every clipboard tool", () => {
    for (const component of TOOL_COMPONENTS) {
      const source = read(`src/components/${component}.astro`);
      if (!source.includes("navigator.clipboard")) continue;
      expect(source, component).toContain("appkitx:result-copy");
    }
  });

  it("marks only reactive tools as live completions", () => {
    const liveTools = new Set([
      "CaseConverter",
      "CharacterCounter",
      "QrCodeGenerator",
      "TipCalculator",
      "WordCounter",
    ]);

    for (const component of TOOL_COMPONENTS) {
      const source = read(`src/components/${component}.astro`);
      expect(source.includes('detail: { kind: "live" }'), component).toBe(
        liveTools.has(component),
      );
    }
  });

  it("emits download events only from the QR generator", () => {
    const withDownloads = TOOL_COMPONENTS.filter((component) =>
      read(`src/components/${component}.astro`).includes(
        "appkitx:result-download",
      ),
    );
    expect(withDownloads).toEqual(["QrCodeGenerator"]);
  });

  it("wires all six listener types in the shared tool layout", () => {
    const layout = read("src/layouts/ToolLayout.astro");
    for (const eventName of [
      "tool_view",
      "tool_start",
      "tool_complete",
      "result_copy",
      "result_download",
      "related_tool_click",
    ]) {
      expect(layout).toContain(eventName);
    }
  });

  it("keeps the gtag event call inside the analytics event utility", () => {
    const utility = read("src/lib/analytics-events.ts");
    expect(utility).toContain('gtag("event"');

    for (const component of TOOL_COMPONENTS) {
      expect(read(`src/components/${component}.astro`)).not.toContain(
        'gtag("event"',
      );
    }
  });
});
