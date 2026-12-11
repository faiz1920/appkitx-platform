import { describe, expect, it } from "vitest";
import {
  CGPA_DEFAULT_MULTIPLIER,
  convertCgpa,
  formatCgpaValue,
} from "../src/lib/cgpa";

describe("convertCgpa", () => {
  it("converts CGPA to percentage with the default CBSE multiplier", () => {
    const result = convertCgpa(
      "cgpa-to-percentage",
      8.2,
      CGPA_DEFAULT_MULTIPLIER,
    );
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.result).toBeCloseTo(77.9, 10);

    const top = convertCgpa("cgpa-to-percentage", 10, CGPA_DEFAULT_MULTIPLIER);
    expect(top.ok).toBe(true);
    if (top.ok) expect(top.result).toBeCloseTo(95, 10);
  });

  it("converts CGPA to percentage with a custom multiplier", () => {
    const result = convertCgpa("cgpa-to-percentage", 7.5, 10);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.result).toBeCloseTo(75, 10);
  });

  it("converts percentage back to CGPA", () => {
    const result = convertCgpa("percentage-to-cgpa", 77.9, 9.5);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.result).toBeCloseTo(8.2, 10);
  });

  it("round-trips through both directions", () => {
    const forward = convertCgpa("cgpa-to-percentage", 8.37, 9.5);
    expect(forward.ok).toBe(true);
    if (!forward.ok) return;

    const back = convertCgpa(
      "percentage-to-cgpa",
      forward.result,
      CGPA_DEFAULT_MULTIPLIER,
    );
    expect(back.ok).toBe(true);
    if (back.ok) expect(back.result).toBeCloseTo(8.37, 10);
  });

  it("accepts zero", () => {
    const result = convertCgpa("cgpa-to-percentage", 0, 9.5);
    expect(result).toEqual({ ok: true, result: 0 });
  });

  it("rejects non-finite and out-of-range values", () => {
    for (const value of [Number.NaN, Number.POSITIVE_INFINITY, -1, 101]) {
      const result = convertCgpa("cgpa-to-percentage", value, 9.5);
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.issues.map((issue) => issue.code)).toContain(
          value === -1 || value === 101 ? "valueRange" : "valueInvalid",
        );
      }
    }
  });

  it("rejects multipliers outside 1 to 100", () => {
    for (const multiplier of [
      0,
      0.5,
      101,
      Number.NaN,
      Number.POSITIVE_INFINITY,
    ]) {
      const result = convertCgpa("cgpa-to-percentage", 8, multiplier);
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.issues.map((issue) => issue.code)).toContain(
          Number.isFinite(multiplier) ? "multiplierRange" : "multiplierInvalid",
        );
      }
    }
  });

  it("reports both fields when both are invalid", () => {
    const result = convertCgpa("percentage-to-cgpa", -5, 0);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.map((issue) => issue.field)).toEqual([
        "value",
        "multiplier",
      ]);
    }
  });
});

describe("formatCgpaValue", () => {
  it("always shows two fraction digits", () => {
    expect(formatCgpaValue(77.9, "en-US")).toBe("77.90");
    expect(formatCgpaValue(8, "en-US")).toBe("8.00");
    expect(formatCgpaValue(78.185, "en-US")).toBe("78.19");
  });

  it("uses the locale decimal separator", () => {
    expect(formatCgpaValue(77.9, "es-ES")).toBe("77,90");
  });
});
