import { describe, expect, it } from "vitest";
import {
  formatCredits,
  formatGpa,
  formatGradePoints,
  validateGpaScale,
  type GpaScale,
} from "../src/lib/gpa";
import {
  calculateSgpa,
  DEFAULT_SGPA_GRADES,
  DEFAULT_SGPA_MAX,
  defaultSgpaGrades,
} from "../src/lib/sgpa";

const defaultScale: GpaScale = {
  name: "10-point example scale",
  max: DEFAULT_SGPA_MAX,
  grades: defaultSgpaGrades(),
};

describe("SGPA default example scale", () => {
  it("documents a 10-point mapping with a zero-point grade", () => {
    expect(DEFAULT_SGPA_MAX).toBe(10);
    expect(DEFAULT_SGPA_GRADES).toEqual([
      { label: "O", points: 10 },
      { label: "A", points: 9 },
      { label: "B", points: 8 },
      { label: "C", points: 7 },
      { label: "D", points: 6 },
      { label: "E", points: 5 },
      { label: "P", points: 4 },
      { label: "F", points: 0 },
    ]);
    expect(validateGpaScale(defaultScale)).toEqual([]);
  });

  it("returns fresh grade mappings", () => {
    const first = defaultSgpaGrades();
    first[0]!.points = 1;
    expect(defaultSgpaGrades()[0]!.points).toBe(10);
  });
});

describe("calculateSgpa", () => {
  it("calculates the worked mixed-credit example", () => {
    const result = calculateSgpa(
      [
        { credits: 4, gradeLabel: "O" },
        { credits: 3, gradeLabel: "A" },
        { credits: 3, gradeLabel: "B" },
        { credits: 2, gradeLabel: "P" },
      ],
      defaultScale,
    );
    expect(result).toEqual({
      ok: true,
      sgpa: 8.25,
      totalCredits: 12,
      courseCount: 4,
    });
  });

  it("keeps a zero-point grade in the denominator", () => {
    const result = calculateSgpa(
      [
        { credits: 3, gradeLabel: "O" },
        { credits: 3, gradeLabel: "F" },
      ],
      defaultScale,
    );
    expect(result).toEqual({
      ok: true,
      sgpa: 5,
      totalCredits: 6,
      courseCount: 2,
    });
    if (result.ok) expect(formatGpa(result.sgpa, "en-US")).toBe("5.00");
  });

  it("supports decimal credits and two-decimal display rounding", () => {
    const result = calculateSgpa(
      [
        { credits: 1.5, gradeLabel: "O" },
        { credits: 2.5, gradeLabel: "A" },
      ],
      defaultScale,
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.sgpa).toBeCloseTo(9.375, 12);
    expect(result.totalCredits).toBe(4);
    expect(formatGpa(result.sgpa, "en-US")).toBe("9.38");
  });

  it("accepts a custom scale and non-English number formatting", () => {
    const scale: GpaScale = {
      name: "5-point custom",
      max: 5,
      grades: [
        { label: "A", points: 5 },
        { label: "B", points: 3 },
      ],
    };
    const result = calculateSgpa(
      [
        { credits: 2, gradeLabel: "A" },
        { credits: 3, gradeLabel: "B" },
      ],
      scale,
    );
    expect(result).toEqual({
      ok: true,
      sgpa: 3.8,
      totalCredits: 5,
      courseCount: 2,
    });
    if (result.ok) {
      expect(formatGpa(result.sgpa, "es-ES")).toBe("3,80");
      expect(formatCredits(result.totalCredits, "es-ES")).toBe("5");
      expect(formatGradePoints(scale.max, "es-ES")).toBe("5,0");
    }
  });

  it("rejects empty, invalid and partially invalid course rows", () => {
    expect(calculateSgpa([], defaultScale)).toEqual({
      ok: false,
      issues: [{ index: -1, code: "noCourses" }],
    });
    expect(
      calculateSgpa(
        [
          { credits: 3, gradeLabel: "O" },
          { credits: 0, gradeLabel: "A" },
        ],
        defaultScale,
      ),
    ).toMatchObject({ ok: false });
    expect(
      calculateSgpa([{ credits: 3, gradeLabel: "Z" }], defaultScale),
    ).toMatchObject({ ok: false });
    expect(
      calculateSgpa([{ credits: 3, gradeLabel: "" }], defaultScale),
    ).toMatchObject({
      ok: false,
    });
  });
});
