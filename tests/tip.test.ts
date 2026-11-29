import { describe, expect, it } from "vitest";
import {
  calculateTip,
  formatTipAmount,
  formatTipPercent,
  parsePeopleInput,
  TIP_DEFAULT_PEOPLE,
  TIP_DEFAULT_PERCENT,
  TIP_PRESETS,
} from "../src/lib/tip";

describe("calculateTip", () => {
  it("calculates a standard one-person tip", () => {
    expect(calculateTip(100, 15, 1)).toEqual({
      tipAmount: 15,
      totalAmount: 115,
      perPerson: 115,
    });
  });

  it("applies every preset percentage", () => {
    for (const percent of TIP_PRESETS) {
      const result = calculateTip(200, percent, 1);
      expect(result).not.toBeNull();
      expect(result?.tipAmount).toBeCloseTo((200 * percent) / 100, 10);
      expect(result?.totalAmount).toBeCloseTo(200 + (200 * percent) / 100, 10);
    }
  });

  it("supports a custom decimal percentage", () => {
    const result = calculateTip(80, 12.5, 1);
    expect(result?.tipAmount).toBe(10);
    expect(result?.totalAmount).toBe(90);
    expect(result?.perPerson).toBe(90);
  });

  it("supports a zero tip", () => {
    expect(calculateTip(42.5, 0, 1)).toEqual({
      tipAmount: 0,
      totalAmount: 42.5,
      perPerson: 42.5,
    });
  });

  it("supports a zero bill", () => {
    expect(calculateTip(0, 20, 3)).toEqual({
      tipAmount: 0,
      totalAmount: 0,
      perPerson: 0,
    });
  });

  it("keeps full precision for decimal bills", () => {
    const result = calculateTip(19.99, 18, 1);
    expect(result?.tipAmount).toBeCloseTo(3.5982, 12);
    expect(result?.totalAmount).toBeCloseTo(23.5882, 12);
    expect(result?.perPerson).toBeCloseTo(23.5882, 12);
    expect(formatTipAmount(result?.totalAmount ?? 0)).toBe("23.59");
  });

  it("splits the total evenly across several people", () => {
    const result = calculateTip(100, 15, 3);
    expect(result?.totalAmount).toBe(115);
    expect(result?.perPerson).toBeCloseTo(115 / 3, 12);
    expect(formatTipAmount(result?.perPerson ?? 0)).toBe("38.33");
  });

  it("does not accumulate from rounded parts", () => {
    /* 100.05 + 15% = 115.0575; per person over 3 = 38.3525. */
    const result = calculateTip(100.05, 15, 3);
    expect(result?.totalAmount).toBeCloseTo(115.0575, 12);
    expect(result?.perPerson).toBeCloseTo(38.3525, 12);
    expect(formatTipAmount(result?.perPerson ?? 0)).toBe("38.35");
    /* The displayed share multiplied back can differ by display rounding. */
    expect(formatTipAmount(38.35 * 3)).toBe("115.05");
    expect(formatTipAmount(result?.totalAmount ?? 0)).toBe("115.06");
  });

  it("rejects negative, fractional, and unsafe party sizes", () => {
    for (const people of [
      -1,
      0,
      1.5,
      Number.NaN,
      Number.MAX_SAFE_INTEGER + 1,
    ]) {
      expect(calculateTip(100, 15, people)).toBeNull();
    }
  });

  it("rejects negative and non-finite inputs", () => {
    expect(calculateTip(-1, 15, 1)).toBeNull();
    expect(calculateTip(100, -1, 1)).toBeNull();
    expect(calculateTip(Number.NaN, 15, 1)).toBeNull();
    expect(calculateTip(100, Number.NaN, 1)).toBeNull();
    expect(calculateTip(Number.POSITIVE_INFINITY, 15, 1)).toBeNull();
    expect(calculateTip(100, Number.POSITIVE_INFINITY, 1)).toBeNull();
  });

  it("handles very large finite amounts", () => {
    const result = calculateTip(1_000_000_000_000, 20, 1);
    expect(result).not.toBeNull();
    expect(result?.tipAmount).toBe(200_000_000_000);
    expect(Number.isFinite(result?.perPerson)).toBe(true);
  });

  it("returns null instead of Infinity when the tip overflows", () => {
    expect(calculateTip(1e308, 100, 1)).toBeNull();
  });
});

describe("parsePeopleInput", () => {
  it("accepts positive whole numbers", () => {
    expect(parsePeopleInput("1")).toEqual({ ok: true, value: 1 });
    expect(parsePeopleInput("12")).toEqual({ ok: true, value: 12 });
    expect(parsePeopleInput(" 250 ")).toEqual({ ok: true, value: 250 });
  });

  it("rejects empty input", () => {
    expect(parsePeopleInput("")).toEqual({ ok: false, issue: "empty" });
    expect(parsePeopleInput("   ")).toEqual({ ok: false, issue: "empty" });
  });

  it("rejects zero and reports the range", () => {
    expect(parsePeopleInput("0")).toEqual({ ok: false, issue: "range" });
  });

  it("rejects fractional input without rewriting it", () => {
    for (const raw of ["1.5", "2,5", "3.0", "0.5"]) {
      expect(parsePeopleInput(raw)).toEqual({
        ok: false,
        issue: "fractional",
      });
    }
  });

  it("rejects text, negative, and exponent input", () => {
    for (const raw of ["abc", "-1", "+2", "1e3"]) {
      expect(parsePeopleInput(raw)).toEqual({ ok: false, issue: "invalid" });
    }
  });

  it("rejects values beyond the safe integer range", () => {
    expect(parsePeopleInput("9007199254740992")).toEqual({
      ok: false,
      issue: "tooLarge",
    });
    expect(parsePeopleInput("999999999999999999999")).toEqual({
      ok: false,
      issue: "tooLarge",
    });
  });

  it("keeps the default party size valid", () => {
    expect(parsePeopleInput(String(TIP_DEFAULT_PEOPLE)).ok).toBe(true);
  });
});

describe("formatting", () => {
  it("always shows two decimals for amounts", () => {
    expect(formatTipAmount(0)).toBe("0.00");
    expect(formatTipAmount(115)).toBe("115.00");
    expect(formatTipAmount(1234.5)).toBe("1,234.50");
    expect(formatTipAmount(38.333333333)).toBe("38.33");
    expect(formatTipAmount(38.335)).toBe("38.34");
  });

  it("localizes amounts for Spanish", () => {
    /* es-ES applies grouping from five integer digits (CLDR minimumGroupingDigits). */
    expect(formatTipAmount(1234.5, "es-ES")).toBe("1234,50");
    expect(formatTipAmount(12345.5, "es-ES")).toBe("12.345,50");
    expect(formatTipAmount(38.333333333, "es-ES")).toBe("38,33");
  });

  it("formats tip percentages without forcing decimals", () => {
    expect(formatTipPercent(TIP_DEFAULT_PERCENT)).toBe("15");
    expect(formatTipPercent(12.5)).toBe("12.5");
    expect(formatTipPercent(12.5, "es-ES")).toBe("12,5");
    expect(formatTipPercent(18.25)).toBe("18.25");
  });
});
