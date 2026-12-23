/*
 * Calorie (BMR/TDEE) arithmetic using the Mifflin-St Jeor equation.
 *
 * Adult estimates only:
 * - Men: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age + 5
 * - Women: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age − 161
 * - TDEE = BMR × activity factor.
 * Invalid or out-of-range inputs return null rather than NaN/Infinity.
 */

export const CALORIE_SEXES = ["male", "female"] as const;
export type CalorieSex = (typeof CALORIE_SEXES)[number];

export const ACTIVITY_LEVELS = [
  "sedentary",
  "light",
  "moderate",
  "very",
  "extra",
] as const;
export type ActivityLevel = (typeof ACTIVITY_LEVELS)[number];

export const ACTIVITY_FACTORS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  very: 1.725,
  extra: 1.9,
};

export const CALORIE_AGE_MIN = 18;
export const CALORIE_AGE_MAX = 100;
export const CALORIE_HEIGHT_CM_MIN = 100;
export const CALORIE_HEIGHT_CM_MAX = 250;
export const CALORIE_WEIGHT_KG_MIN = 30;
export const CALORIE_WEIGHT_KG_MAX = 300;
export const CALORIE_HEIGHT_FEET_MIN = 3;
export const CALORIE_HEIGHT_FEET_MAX = 8;
export const CALORIE_HEIGHT_INCHES_MAX = 11;
export const CALORIE_WEIGHT_LB_MIN = 66;
export const CALORIE_WEIGHT_LB_MAX = 660;

const LB_TO_KG = 0.45359237;
const CM_PER_INCH = 2.54;

export function kgFromLb(pounds: number): number {
  return pounds * LB_TO_KG;
}

export function cmFromFeetInches(feet: number, inches: number): number {
  return (feet * 12 + inches) * CM_PER_INCH;
}

export interface CalorieInput {
  sex: CalorieSex;
  ageYears: number;
  heightCm: number;
  weightKg: number;
  activity: ActivityLevel;
}

export interface CalorieResult {
  bmr: number;
  tdee: number;
  factor: number;
}

function isFiniteInRange(
  value: number,
  min: number,
  max: number,
  integer = false,
): boolean {
  return (
    Number.isFinite(value) &&
    value >= min &&
    value <= max &&
    (!integer || Number.isInteger(value))
  );
}

export function isValidCalorieInput(input: CalorieInput): boolean {
  return (
    (CALORIE_SEXES as readonly string[]).includes(input.sex) &&
    (ACTIVITY_LEVELS as readonly string[]).includes(input.activity) &&
    isFiniteInRange(input.ageYears, CALORIE_AGE_MIN, CALORIE_AGE_MAX, true) &&
    isFiniteInRange(
      input.heightCm,
      CALORIE_HEIGHT_CM_MIN,
      CALORIE_HEIGHT_CM_MAX,
    ) &&
    isFiniteInRange(
      input.weightKg,
      CALORIE_WEIGHT_KG_MIN,
      CALORIE_WEIGHT_KG_MAX,
    )
  );
}

export function calculateCalories(input: CalorieInput): CalorieResult | null {
  if (!isValidCalorieInput(input)) return null;
  const sexOffset = input.sex === "male" ? 5 : -161;
  const bmr =
    10 * input.weightKg +
    6.25 * input.heightCm -
    5 * input.ageYears +
    sexOffset;
  const factor = ACTIVITY_FACTORS[input.activity];
  const tdee = bmr * factor;
  if (!Number.isFinite(bmr) || !Number.isFinite(tdee)) return null;
  return { bmr, tdee, factor };
}

/** Display calories as a whole localized number; the unit is added by the UI. */
export function formatCalorieNumber(
  value: number,
  intlLocale = "en-US",
): string {
  return Math.round(value).toLocaleString(intlLocale, {
    maximumFractionDigits: 0,
  });
}
