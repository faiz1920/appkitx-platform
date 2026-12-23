/*
 * Sleep-cycle time planning.
 *
 * Assumes 90-minute cycles and 15 minutes to fall asleep. Times are local
 * wall-clock minutes since midnight. Day offsets report calendar rollover:
 * negative for the previous day, positive for the next day.
 */

export const SLEEP_CYCLE_MINUTES = 90;
export const SLEEP_ONSET_MINUTES = 15;
export const SLEEP_CYCLE_OPTIONS = [4, 5, 6] as const;

export type SleepMode = "wake" | "bed";
export type SleepCycleOption = (typeof SLEEP_CYCLE_OPTIONS)[number];

export interface SleepPlan {
  cycles: SleepCycleOption;
  /** Local wall-clock time in minutes since midnight (0–1439). */
  minutes: number;
  /** Calendar-day shift relative to the entered reference time. */
  dayOffset: number;
  /** Total time planned in bed, including the onset allowance. */
  plannedMinutes: number;
}

function normalizeDay(minutes: number): { minutes: number; dayOffset: number } {
  const dayOffset = Math.floor(minutes / 1440);
  const normalized = ((minutes % 1440) + 1440) % 1440;
  return { minutes: normalized, dayOffset };
}

/** Parse a 24-hour HH:MM string to minutes since midnight, or null. */
export function parseSleepTime(raw: string): number | null {
  const match = raw.trim().match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

/** Format minutes since midnight as 24-hour HH:MM. */
export function formatSleepTime(minutes: number): string {
  const normalized = ((Math.round(minutes) % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

/**
 * Wake-up mode returns bedtimes before the wake time; bed mode returns wake
 * times after the bedtime. Each option includes the onset allowance.
 */
export function buildSleepPlan(mode: SleepMode, minutes: number): SleepPlan[] {
  if (!Number.isFinite(minutes) || minutes < 0 || minutes >= 1440) return [];
  return SLEEP_CYCLE_OPTIONS.map((cycles) => {
    const plannedMinutes = cycles * SLEEP_CYCLE_MINUTES + SLEEP_ONSET_MINUTES;
    const target =
      mode === "wake" ? minutes - plannedMinutes : minutes + plannedMinutes;
    const normalized = normalizeDay(target);
    return {
      cycles,
      minutes: normalized.minutes,
      dayOffset: normalized.dayOffset,
      plannedMinutes,
    };
  });
}

export function splitDuration(minutes: number): {
  hours: number;
  minutes: number;
} {
  const safe =
    Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes) : 0;
  return { hours: Math.floor(safe / 60), minutes: safe % 60 };
}
