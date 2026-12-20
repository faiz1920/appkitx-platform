import {
  calculateGpa,
  type GpaCourse,
  type GpaCourseIssue,
  type GpaGrade,
  type GpaScale,
} from "./gpa";

/*
 * SGPA (semester grade point average) uses the same credit-weighted average
 * as GPA: Σ(credits × grade points) / Σ(credits), scoped to one semester.
 *
 * The default 10-point mapping is a common example, not a universal
 * institutional standard. Grade scales remain fully editable in the UI.
 */

export const DEFAULT_SGPA_MAX = 10;

/** Common example 10-point mapping; institutions vary. */
export const DEFAULT_SGPA_GRADES: readonly GpaGrade[] = [
  { label: "O", points: 10 },
  { label: "A", points: 9 },
  { label: "B", points: 8 },
  { label: "C", points: 7 },
  { label: "D", points: 6 },
  { label: "E", points: 5 },
  { label: "P", points: 4 },
  { label: "F", points: 0 },
];

export function defaultSgpaGrades(): GpaGrade[] {
  return DEFAULT_SGPA_GRADES.map((grade) => ({ ...grade }));
}

export type SgpaResult =
  | {
      ok: true;
      sgpa: number;
      totalCredits: number;
      courseCount: number;
    }
  | { ok: false; issues: GpaCourseIssue[] };

export function calculateSgpa(
  courses: readonly GpaCourse[],
  scale: GpaScale,
): SgpaResult {
  const result = calculateGpa(courses, scale);
  if (!result.ok) return result;
  return {
    ok: true,
    sgpa: result.gpa,
    totalCredits: result.totalCredits,
    courseCount: result.courseCount,
  };
}
