/*
 * Attendance percentage, bunk, and recovery arithmetic.
 *
 * Contract:
 * - current = attended ÷ held × 100.
 * - canMiss is the largest number of future classes that can be missed while
 *   attendance stays at or above the target.
 * - mustAttend is the smallest number of consecutive future classes that must
 *   be attended to bring attendance up to the target; null when unreachable.
 * - Classes are whole numbers; the target is a percentage from 1 to 100.
 * - Invalid input returns issue codes, never NaN, Infinity, or a negative
 *   count. Each missed class is permanent, so a 100% target is unreachable
 *   once any class has been missed.
 */

export const ATTENDANCE_MAX_CLASSES = 10000;
export const ATTENDANCE_MIN_TARGET = 1;
export const ATTENDANCE_MAX_TARGET = 100;
export const ATTENDANCE_DEFAULT_TARGET = 75;

export interface AttendanceInput {
  attended: number;
  total: number;
  target: number;
}

export type AttendanceIssueCode =
  | "attendedInvalid"
  | "attendedRange"
  | "totalInvalid"
  | "totalRange"
  | "targetInvalid"
  | "targetRange"
  | "attendedExceedsTotal";

export interface AttendanceIssue {
  field: "attended" | "total" | "target";
  code: AttendanceIssueCode;
}

export type AttendanceResult =
  | {
      ok: true;
      /** Current attendance percentage, full precision. */
      current: number;
      /** True when current attendance is at or above the target. */
      met: boolean;
      /** Future classes that can be missed while staying at or above target. */
      canMiss: number;
      /** Consecutive classes needed to reach target; null when unreachable. */
      mustAttend: number | null;
      /** False only for a 100% target after a class has been missed. */
      reachable: boolean;
    }
  | { ok: false; issues: AttendanceIssue[] };

export function calculateAttendance(input: AttendanceInput): AttendanceResult {
  const { attended, total, target } = input;
  const issues: AttendanceIssue[] = [];

  if (!Number.isFinite(attended) || !Number.isInteger(attended)) {
    issues.push({ field: "attended", code: "attendedInvalid" });
  } else if (attended < 0 || attended > ATTENDANCE_MAX_CLASSES) {
    issues.push({ field: "attended", code: "attendedRange" });
  }

  if (!Number.isFinite(total) || !Number.isInteger(total)) {
    issues.push({ field: "total", code: "totalInvalid" });
  } else if (total < 1 || total > ATTENDANCE_MAX_CLASSES) {
    issues.push({ field: "total", code: "totalRange" });
  }

  if (!Number.isFinite(target)) {
    issues.push({ field: "target", code: "targetInvalid" });
  } else if (target < ATTENDANCE_MIN_TARGET || target > ATTENDANCE_MAX_TARGET) {
    issues.push({ field: "target", code: "targetRange" });
  }

  if (
    Number.isInteger(attended) &&
    Number.isInteger(total) &&
    attended >= 0 &&
    total >= 1 &&
    attended > total
  ) {
    issues.push({ field: "attended", code: "attendedExceedsTotal" });
  }

  if (issues.length > 0) return { ok: false, issues };

  const current = (attended / total) * 100;
  const met = 100 * attended >= target * total - 1e-9;

  const canMiss = met
    ? Math.max(0, Math.floor((100 * attended - target * total) / target + 1e-9))
    : 0;

  const reachable = target < ATTENDANCE_MAX_TARGET || attended === total;
  let mustAttend: number | null = 0;
  if (!met && !reachable) {
    mustAttend = null;
  } else if (!met) {
    mustAttend = Math.max(
      0,
      Math.ceil((target * total - 100 * attended) / (100 - target) - 1e-9),
    );
  }

  return { ok: true, current, met, canMiss, mustAttend, reachable };
}

/** Display a percentage or count with exactly two fraction digits. */
export function formatAttendance(value: number, intlLocale = "en-US"): string {
  return new Intl.NumberFormat(intlLocale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}
