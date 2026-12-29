/*
 * Appliance electricity use and cost arithmetic.
 *
 * Contract:
 * - Power must be greater than 0, hours per day greater than 0 and no more
 *   than 24, days greater than 0, and rate 0 or more. Non-finite values and
 *   unknown power units return a typed issue.
 * - One kilowatt is exactly 1000 watts. Energy in kWh is
 *   kilowatts × hours per day × days, and cost is kWh × rate.
 * - The module is currency-neutral: it multiplies by the entered rate and
 *   never assumes a currency symbol, tariff, or regional price.
 * - Full precision is kept internally; display formatting rounds only for
 *   presentation.
 */

export const ELECTRICITY_WATTS_PER_KILOWATT = 1000;
export const ELECTRICITY_MAX_HOURS_PER_DAY = 24;

export const ELECTRICITY_POWER_UNITS = ["w", "kw"] as const;
export type ElectricityPowerUnit = (typeof ELECTRICITY_POWER_UNITS)[number];

export const ELECTRICITY_DEFAULT_POWER_UNIT: ElectricityPowerUnit = "w";

export interface ElectricityCostInput {
  power: number;
  powerUnit: ElectricityPowerUnit;
  hoursPerDay: number;
  days: number;
  rate: number;
}

export type ElectricityCostIssue =
  "invalid" | "power" | "hours" | "days" | "rate" | "overflow";

export interface ElectricityCostSuccess {
  ok: true;
  energyKwh: number;
  cost: number;
}

export type ElectricityCostResult =
  ElectricityCostSuccess | { ok: false; issue: ElectricityCostIssue };

function isPowerUnit(value: string): value is ElectricityPowerUnit {
  return (ELECTRICITY_POWER_UNITS as readonly string[]).includes(value);
}

export function electricityPowerSymbol(unit: ElectricityPowerUnit): string {
  return unit === "w" ? "W" : "kW";
}

export function calculateElectricityCost(
  input: ElectricityCostInput,
): ElectricityCostResult {
  const { power, powerUnit, hoursPerDay, days, rate } = input;

  if (
    !Number.isFinite(power) ||
    !Number.isFinite(hoursPerDay) ||
    !Number.isFinite(days) ||
    !Number.isFinite(rate) ||
    !isPowerUnit(powerUnit)
  ) {
    return { ok: false, issue: "invalid" };
  }
  if (power <= 0) return { ok: false, issue: "power" };
  if (hoursPerDay <= 0 || hoursPerDay > ELECTRICITY_MAX_HOURS_PER_DAY) {
    return { ok: false, issue: "hours" };
  }
  if (days <= 0) return { ok: false, issue: "days" };
  if (rate < 0) return { ok: false, issue: "rate" };

  const powerKw =
    powerUnit === "kw" ? power : power / ELECTRICITY_WATTS_PER_KILOWATT;
  const energyKwh = powerKw * hoursPerDay * days;
  const cost = energyKwh * rate;

  if (!Number.isFinite(energyKwh) || !Number.isFinite(cost)) {
    return { ok: false, issue: "overflow" };
  }

  return { ok: true, energyKwh, cost };
}

function normalized(value: number): number {
  const safe = Number.isFinite(value) ? value : 0;
  return Object.is(safe, -0) ? 0 : safe;
}

/** Format a currency-neutral electricity cost for the page locale. */
export function formatElectricityCost(
  value: number,
  intlLocale = "en-US",
): string {
  return normalized(value).toLocaleString(intlLocale, {
    maximumFractionDigits: 2,
  });
}

/** Format energy in kWh for the page locale. */
export function formatElectricityEnergy(
  value: number,
  intlLocale = "en-US",
): string {
  return normalized(value).toLocaleString(intlLocale, {
    maximumFractionDigits: 2,
  });
}
