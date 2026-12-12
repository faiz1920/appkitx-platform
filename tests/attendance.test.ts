import { describe, expect, it } from "vitest";
import {
  ATTENDANCE_DEFAULT_TARGET,
  calculateAttendance,
  formatAttendance,
} from "../src/lib/attendance";

describe("calculateAttendance", () => {
  it("calculates the current attendance percentage", () => {
    const result = calculateAttendance({
      attended: 38,
      total: 50,
      target: ATTENDANCE_DEFAULT_TARGET,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.current).toBeCloseTo(76, 10);
    expect(result.met).toBe(true);
    expect(result.canMiss).toBe(0);
    expect(result.mustAttend).toBe(0);
  });

  it("counts the classes that can be missed above the target", () => {
    const result = calculateAttendance({ attended: 9, total: 10, target: 75 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.met).toBe(true);
    expect(result.canMiss).toBe(2);
  });

  it("counts zero skippable classes when exactly at the target", () => {
    const result = calculateAttendance({ attended: 3, total: 4, target: 75 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.met).toBe(true);
    expect(result.canMiss).toBe(0);
  });

  it("calculates the classes needed to recover", () => {
    const result = calculateAttendance({ attended: 7, total: 10, target: 75 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.met).toBe(false);
    expect(result.canMiss).toBe(0);
    expect(result.mustAttend).toBe(2);
  });

  it("requires more classes when nothing has been attended yet", () => {
    const result = calculateAttendance({ attended: 0, total: 10, target: 75 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.current).toBe(0);
    expect(result.mustAttend).toBe(30);
  });

  it("treats a full attendance record as meeting a 100% target", () => {
    const result = calculateAttendance({
      attended: 10,
      total: 10,
      target: 100,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.met).toBe(true);
    expect(result.reachable).toBe(true);
    expect(result.canMiss).toBe(0);
    expect(result.mustAttend).toBe(0);
  });

  it("marks a 100% target unreachable after a missed class", () => {
    const result = calculateAttendance({ attended: 9, total: 10, target: 100 });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.met).toBe(false);
    expect(result.reachable).toBe(false);
    expect(result.mustAttend).toBeNull();
  });

  it("supports decimal targets", () => {
    const above = calculateAttendance({ attended: 9, total: 10, target: 75.5 });
    expect(above.ok).toBe(true);
    if (above.ok) expect(above.canMiss).toBe(1);

    const below = calculateAttendance({ attended: 7, total: 10, target: 75.5 });
    expect(below.ok).toBe(true);
    if (below.ok) expect(below.mustAttend).toBe(3);
  });

  it("rejects non-integer, out-of-range, and impossible class counts", () => {
    const cases: Array<{
      attended: number;
      total: number;
      target: number;
      code: string;
    }> = [
      { attended: 3.5, total: 10, target: 75, code: "attendedInvalid" },
      { attended: -1, total: 10, target: 75, code: "attendedRange" },
      { attended: 10001, total: 10001, target: 75, code: "attendedRange" },
      { attended: 5, total: 0, target: 75, code: "totalRange" },
      { attended: 5, total: 3.5, target: 75, code: "totalInvalid" },
      { attended: 5, total: 10, target: 0, code: "targetRange" },
      { attended: 5, total: 10, target: 101, code: "targetRange" },
      { attended: 5, total: 10, target: Number.NaN, code: "targetInvalid" },
      { attended: 11, total: 10, target: 75, code: "attendedExceedsTotal" },
    ];

    for (const testCase of cases) {
      const result = calculateAttendance(testCase);
      expect(result.ok, JSON.stringify(testCase)).toBe(false);
      if (!result.ok) {
        expect(result.issues.map((issue) => issue.code)).toContain(
          testCase.code,
        );
      }
    }
  });

  it("reports every invalid field at once", () => {
    const result = calculateAttendance({
      attended: -1,
      total: 0,
      target: 101,
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues.map((issue) => issue.field)).toEqual([
        "attended",
        "total",
        "target",
      ]);
    }
  });
});

describe("formatAttendance", () => {
  it("always shows two fraction digits", () => {
    expect(formatAttendance(76, "en-US")).toBe("76.00");
    expect(formatAttendance(76.666, "en-US")).toBe("76.67");
  });

  it("uses the locale decimal separator", () => {
    expect(formatAttendance(76.5, "es-ES")).toBe("76,50");
  });
});
