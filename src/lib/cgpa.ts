/*
 * CGPA ↔ percentage conversion.
 *
 * Contract:
 * - percentage = CGPA × multiplier.
 * - CGPA = percentage ÷ multiplier.
 * - Inputs must be finite and within the documented ranges. Invalid input
 *   returns issue codes, never NaN, Infinity, or a silently clamped value.
 * - Full precision is kept here; rounding happens only in formatCgpaValue.
 *
 * The 9.5 multiplier is the CBSE convention. Other boards and universities
 * use different multipliers, so the multiplier is an explicit input rather
 * than a rule baked into the arithmetic.
 */

export const CGPA_MAX_VALUE = 100;
export const CGPA_MIN_MULTIPLIER = 1;
export const CGPA_MAX_MULTIPLIER = 100;
export const CGPA_DEFAULT_MULTIPLIER = 9.5;

export type CgpaMode = "cgpa-to-percentage" | "percentage-to-cgpa";

export type CgpaIssueCode =
  "valueInvalid" | "valueRange" | "multiplierInvalid" | "multiplierRange";

export interface CgpaIssue {
  field: "value" | "multiplier";
  code: CgpaIssueCode;
}

export type CgpaConversion =
  { ok: true; result: number } | { ok: false; issues: CgpaIssue[] };

export function convertCgpa(
  mode: CgpaMode,
  value: number,
  multiplier: number,
): CgpaConversion {
  const issues: CgpaIssue[] = [];

  if (!Number.isFinite(value)) {
    issues.push({ field: "value", code: "valueInvalid" });
  } else if (value < 0 || value > CGPA_MAX_VALUE) {
    issues.push({ field: "value", code: "valueRange" });
  }

  if (!Number.isFinite(multiplier)) {
    issues.push({ field: "multiplier", code: "multiplierInvalid" });
  } else if (
    multiplier < CGPA_MIN_MULTIPLIER ||
    multiplier > CGPA_MAX_MULTIPLIER
  ) {
    issues.push({ field: "multiplier", code: "multiplierRange" });
  }

  if (issues.length > 0) return { ok: false, issues };

  const result =
    mode === "cgpa-to-percentage" ? value * multiplier : value / multiplier;

  if (!Number.isFinite(result)) {
    return { ok: false, issues: [{ field: "value", code: "valueInvalid" }] };
  }

  return { ok: true, result };
}

/** Display a converted value with exactly two fraction digits. */
export function formatCgpaValue(value: number, intlLocale = "en-US"): string {
  return new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
