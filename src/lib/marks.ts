/*
 * Marks percentage arithmetic.
 *
 * Contract:
 * - percentage = total marks obtained ÷ total maximum marks × 100.
 * - Overall mode is one row; subject-wise mode is 1–MARKS_MAX_SUBJECTS rows,
 *   each with its own maximum so practicals and theory can differ.
 * - Obtained marks are finite, ≥ 0, and never exceed the row maximum; every
 *   maximum is finite, > 0, and within MARKS_MAX_VALUE.
 * - Partial marks are allowed. Full precision is kept here; rounding happens
 *   only in formatMarksPercentage.
 * - Invalid input returns issue codes with the row index, never NaN,
 *   Infinity, or a negative total.
 */

export const MARKS_MAX_SUBJECTS = 12;
export const MARKS_MAX_VALUE = 100000;
export const MARKS_DEFAULT_MAX = 100;

export interface MarksRow {
  obtained: number;
  max: number;
}

export type MarksIssueCode =
  | "obtainedInvalid"
  | "obtainedRange"
  | "maxInvalid"
  | "maxRange"
  | "obtainedExceedsMax"
  | "noRows"
  | "tooManyRows";

export interface MarksIssue {
  /** Row index, or null when the issue belongs to the form as a whole. */
  index: number | null;
  field: "obtained" | "max" | "form";
  code: MarksIssueCode;
}

export type MarksResult =
  | {
      ok: true;
      /** Sum of the row obtained marks, full precision. */
      obtained: number;
      /** Sum of the row maximum marks, full precision. */
      max: number;
      percentage: number;
    }
  | { ok: false; issues: MarksIssue[] };

export function calculateMarks(rows: readonly MarksRow[]): MarksResult {
  if (rows.length === 0) {
    return {
      ok: false,
      issues: [{ index: null, field: "form", code: "noRows" }],
    };
  }

  const issues: MarksIssue[] = [];

  if (rows.length > MARKS_MAX_SUBJECTS) {
    issues.push({ index: null, field: "form", code: "tooManyRows" });
  }

  rows.forEach((row, index) => {
    if (!Number.isFinite(row.obtained)) {
      issues.push({ index, field: "obtained", code: "obtainedInvalid" });
    } else if (row.obtained < 0 || row.obtained > MARKS_MAX_VALUE) {
      issues.push({ index, field: "obtained", code: "obtainedRange" });
    }

    if (!Number.isFinite(row.max)) {
      issues.push({ index, field: "max", code: "maxInvalid" });
    } else if (row.max <= 0 || row.max > MARKS_MAX_VALUE) {
      issues.push({ index, field: "max", code: "maxRange" });
    }

    if (
      Number.isFinite(row.obtained) &&
      Number.isFinite(row.max) &&
      row.max > 0 &&
      row.obtained > row.max
    ) {
      issues.push({ index, field: "obtained", code: "obtainedExceedsMax" });
    }
  });

  if (issues.length > 0) return { ok: false, issues };

  let obtained = 0;
  let max = 0;
  for (const row of rows) {
    obtained += row.obtained;
    max += row.max;
  }

  const percentage = (obtained / max) * 100;
  if (!Number.isFinite(percentage)) {
    return {
      ok: false,
      issues: [{ index: null, field: "max", code: "maxRange" }],
    };
  }

  return { ok: true, obtained, max, percentage };
}

/** Display a percentage with exactly two fraction digits. */
export function formatMarksPercentage(
  value: number,
  intlLocale = "en-US",
): string {
  return new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
