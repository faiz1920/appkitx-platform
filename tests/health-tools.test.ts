import { describe, expect, it } from "vitest";
import {
  ACTIVITY_FACTORS,
  ACTIVITY_LEVELS,
  CALORIE_AGE_MAX,
  CALORIE_HEIGHT_CM_MAX,
  CALORIE_SEXES,
  calculateCalories,
  cmFromFeetInches,
  formatCalorieNumber,
  isValidCalorieInput,
  kgFromLb,
  type CalorieInput,
} from "../src/lib/calorie";
import {
  SLEEP_CYCLE_MINUTES,
  SLEEP_CYCLE_OPTIONS,
  SLEEP_ONSET_MINUTES,
  buildSleepPlan,
  formatSleepTime,
  parseSleepTime,
  splitDuration,
} from "../src/lib/sleep";

const male: CalorieInput = {
  sex: "male",
  ageYears: 30,
  heightCm: 175,
  weightKg: 70,
  activity: "moderate",
};

describe("calorie arithmetic", () => {
  it("implements the Mifflin-St Jeor equation for men", () => {
    const result = calculateCalories(male);
    expect(result?.bmr).toBeCloseTo(1648.75, 10);
    expect(result?.tdee).toBeCloseTo(1648.75 * 1.55, 10);
    expect(result?.factor).toBe(1.55);
  });

  it("implements the Mifflin-St Jeor equation for women", () => {
    const result = calculateCalories({
      ...male,
      sex: "female",
      ageYears: 25,
      heightCm: 162,
      weightKg: 58,
      activity: "light",
    });
    const bmr = 10 * 58 + 6.25 * 162 - 5 * 25 - 161;
    expect(result?.bmr).toBeCloseTo(bmr, 10);
    expect(result?.tdee).toBeCloseTo(bmr * 1.375, 10);
  });

  it("uses every documented activity factor", () => {
    expect(ACTIVITY_FACTORS).toEqual({
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      very: 1.725,
      extra: 1.9,
    });
    for (const activity of ACTIVITY_LEVELS) {
      const result = calculateCalories({ ...male, activity });
      expect(result).not.toBeNull();
      expect(result?.tdee).toBeCloseTo(
        (result?.bmr ?? 0) * ACTIVITY_FACTORS[activity],
        10,
      );
    }
  });

  it("converts imperial height and weight", () => {
    expect(kgFromLb(154.323583529)).toBeCloseTo(70, 9);
    expect(cmFromFeetInches(5, 9)).toBeCloseTo(175.26, 9);
    expect(cmFromFeetInches(6, 0)).toBeCloseTo(182.88, 9);
  });

  it("rejects out-of-range, fractional age, and non-finite inputs", () => {
    for (const input of [
      { ...male, ageYears: 17 },
      { ...male, ageYears: 101 },
      { ...male, ageYears: 30.5 },
      { ...male, ageYears: Number.NaN },
      { ...male, heightCm: 99 },
      { ...male, heightCm: 251 },
      { ...male, heightCm: Number.POSITIVE_INFINITY },
      { ...male, weightKg: 29 },
      { ...male, weightKg: 301 },
      { ...male, activity: "invalid" as never },
      { ...male, sex: "invalid" as never },
    ]) {
      expect(calculateCalories(input), JSON.stringify(input)).toBeNull();
      expect(isValidCalorieInput(input)).toBe(false);
    }
  });

  it("accepts the documented boundary values", () => {
    expect(calculateCalories({ ...male, ageYears: 18 })).not.toBeNull();
    expect(
      calculateCalories({ ...male, ageYears: CALORIE_AGE_MAX }),
    ).not.toBeNull();
    expect(calculateCalories({ ...male, heightCm: 100 })).not.toBeNull();
    expect(
      calculateCalories({ ...male, heightCm: CALORIE_HEIGHT_CM_MAX }),
    ).not.toBeNull();
    expect(calculateCalories({ ...male, weightKg: 30 })).not.toBeNull();
    expect(calculateCalories({ ...male, weightKg: 300 })).not.toBeNull();
    for (const sex of CALORIE_SEXES) {
      expect(calculateCalories({ ...male, sex })).not.toBeNull();
    }
  });

  it("formats whole calories in the page locale", () => {
    expect(formatCalorieNumber(2555.5625)).toBe("2,556");
    expect(formatCalorieNumber(2555.5625, "es-ES")).toBe("2556");
    expect(formatCalorieNumber(78.2)).toBe("78");
  });
});

describe("sleep plan arithmetic", () => {
  it("parses and formats 24-hour times", () => {
    expect(parseSleepTime("07:00")).toBe(420);
    expect(parseSleepTime("23:30")).toBe(1410);
    expect(parseSleepTime("00:00")).toBe(0);
    expect(parseSleepTime("24:00")).toBeNull();
    expect(parseSleepTime("7:00")).toBeNull();
    expect(parseSleepTime("12:60")).toBeNull();
    expect(parseSleepTime("")).toBeNull();
    expect(formatSleepTime(420)).toBe("07:00");
    expect(formatSleepTime(1410)).toBe("23:30");
    expect(formatSleepTime(1440)).toBe("00:00");
    expect(formatSleepTime(-30)).toBe("23:30");
  });

  it("plans bedtimes before a wake time including the 15-minute onset", () => {
    expect(SLEEP_CYCLE_MINUTES).toBe(90);
    expect(SLEEP_ONSET_MINUTES).toBe(15);
    const plan = buildSleepPlan("wake", parseSleepTime("07:00")!);
    expect(plan).toEqual([
      { cycles: 4, minutes: 45, dayOffset: 0, plannedMinutes: 375 },
      { cycles: 5, minutes: 1395, dayOffset: -1, plannedMinutes: 465 },
      { cycles: 6, minutes: 1305, dayOffset: -1, plannedMinutes: 555 },
    ]);
    expect(plan.map((entry) => formatSleepTime(entry.minutes))).toEqual([
      "00:45",
      "23:15",
      "21:45",
    ]);
  });

  it("plans wake times after a bedtime including the onset", () => {
    const plan = buildSleepPlan("bed", parseSleepTime("23:00")!);
    expect(plan).toEqual([
      { cycles: 4, minutes: 315, dayOffset: 1, plannedMinutes: 375 },
      { cycles: 5, minutes: 405, dayOffset: 1, plannedMinutes: 465 },
      { cycles: 6, minutes: 495, dayOffset: 1, plannedMinutes: 555 },
    ]);
    expect(plan.map((entry) => formatSleepTime(entry.minutes))).toEqual([
      "05:15",
      "06:45",
      "08:15",
    ]);
  });

  it("reports same-day targets when the window stays inside the day", () => {
    const plan = buildSleepPlan("bed", parseSleepTime("08:00")!);
    expect(plan[0]).toMatchObject({
      minutes: 855,
      dayOffset: 0,
    });
    const wakePlan = buildSleepPlan("wake", parseSleepTime("06:00")!);
    expect(wakePlan[2]).toMatchObject({ dayOffset: -1 });
  });

  it("handles all cycle options and rejects invalid input", () => {
    for (const mode of ["wake", "bed"] as const) {
      const plan = buildSleepPlan(mode, 0);
      expect(plan.map((entry) => entry.cycles)).toEqual([
        ...SLEEP_CYCLE_OPTIONS,
      ]);
      expect(
        plan.every((entry) => entry.minutes >= 0 && entry.minutes < 1440),
      ).toBe(true);
    }
    for (const minutes of [-1, 1440, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(buildSleepPlan("wake", minutes)).toEqual([]);
    }
  });

  it("splits planned duration into hours and minutes", () => {
    expect(splitDuration(375)).toEqual({ hours: 6, minutes: 15 });
    expect(splitDuration(465)).toEqual({ hours: 7, minutes: 45 });
    expect(splitDuration(555)).toEqual({ hours: 9, minutes: 15 });
    expect(splitDuration(-5)).toEqual({ hours: 0, minutes: 0 });
    expect(splitDuration(Number.NaN)).toEqual({ hours: 0, minutes: 0 });
  });
});
