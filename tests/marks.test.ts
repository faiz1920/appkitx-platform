import { describe, expect, it } from "vitest";
import {
  calculateMarks,
  formatMarksPercentage,
  MARKS_MAX_SUBJECTS,
} from "../src/lib/marks";

describe("calculateMarks", () => {
  it("turns one obtained/maximum pair into a percentage", () => {
    const result = calculateMarks([{ obtained: 380, max: 500 }]);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.obtained).toBe(380);
    expect(result.max).toBe(500);
    expect(result.percentage).toBeCloseTo(76, 10);
  });

  it("sums subject rows with different maximums", () => {
    const result = calculateMarks([
      { obtained: 78, max: 100 },
      { obtained: 85, max: 100 },
      { obtained: 92, max: 100 },
      { obtained: 27, max: 30 },
    ]);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.obtained).toBe(282);
    expect(result.max).toBe(330);
    expect(result.percentage).toBeCloseTo((282 / 330) * 100, 10);
  });

  it("keeps decimal marks at full precision", () => {
    const result = calculateMarks([
      { obtained: 78.5, max: 100 },
      { obtained: 61.25, max: 80 },
    ]);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.obtained).toBeCloseTo(139.75, 10);
    expect(result.max).toBe(180);
    expect(result.percentage).toBeCloseTo((139.75 / 180) * 100, 10);
  });

  it("handles zero obtained and full marks", () => {
    const zero = calculateMarks([{ obtained: 0, max: 500 }]);
    expect(zero.ok && zero.percentage).toBe(0);

    const full = calculateMarks([
      { obtained: 100, max: 100 },
      { obtained: 50, max: 50 },
    ]);
    expect(full.ok && full.percentage).toBe(100);
  });

  it("rejects marks above the maximum", () => {
    const result = calculateMarks([{ obtained: 501, max: 500 }]);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.issues).toEqual([
      { index: 0, field: "obtained", code: "obtainedExceedsMax" },
    ]);
  });

  it("rejects impossible row bounds and values", () => {
    const cases: Array<{
      rows: { obtained: number; max: number }[];
      code: string;
    }> = [
      { rows: [{ obtained: -1, max: 100 }], code: "obtainedRange" },
      { rows: [{ obtained: 100001, max: 100001 }], code: "obtainedRange" },
      { rows: [{ obtained: 0, max: 0 }], code: "maxRange" },
      { rows: [{ obtained: 0, max: -5 }], code: "maxRange" },
      { rows: [{ obtained: 100001, max: 100 }], code: "obtainedExceedsMax" },
      {
        rows: [{ obtained: Number.NaN, max: 100 }],
        code: "obtainedInvalid",
      },
      {
        rows: [{ obtained: 0, max: Number.POSITIVE_INFINITY }],
        code: "maxInvalid",
      },
    ];

    for (const testCase of cases) {
      const result = calculateMarks(testCase.rows);
      expect(result.ok, JSON.stringify(testCase.rows)).toBe(false);
      if (!result.ok) {
        expect(result.issues.map((issue) => issue.code)).toContain(
          testCase.code,
        );
      }
    }
  });

  it("requires at least one row and at most the subject limit", () => {
    const empty = calculateMarks([]);
    expect(empty.ok).toBe(false);
    if (!empty.ok) {
      expect(empty.issues).toEqual([
        { index: null, field: "form", code: "noRows" },
      ]);
    }

    const rows = Array.from({ length: MARKS_MAX_SUBJECTS + 1 }, () => ({
      obtained: 1,
      max: 100,
    }));
    const tooMany = calculateMarks(rows);
    expect(tooMany.ok).toBe(false);
    if (!tooMany.ok) {
      expect(tooMany.issues.map((issue) => issue.code)).toContain(
        "tooManyRows",
      );
    }
  });

  it("reports every invalid row with its index", () => {
    const result = calculateMarks([
      { obtained: 10, max: 10 },
      { obtained: -1, max: 0 },
      { obtained: 11, max: 10 },
    ]);
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.issues.map((issue) => issue.index)).toEqual([1, 1, 2]);
    expect(result.issues.map((issue) => issue.field)).toEqual([
      "obtained",
      "max",
      "obtained",
    ]);
  });
});

describe("formatMarksPercentage", () => {
  it("always shows two fraction digits", () => {
    expect(formatMarksPercentage(76, "en-US")).toBe("76.00");
    expect(formatMarksPercentage(83.3333, "en-US")).toBe("83.33");
  });

  it("uses the locale decimal separator", () => {
    expect(formatMarksPercentage(83.5, "es-ES")).toBe("83,50");
  });
});
