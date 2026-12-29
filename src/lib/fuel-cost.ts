/*
 * Trip fuel use and cost arithmetic.
 *
 * Contract:
 * - Distance must be greater than 0, efficiency greater than 0, and price
 *   0 or more. Non-finite values and unknown units return a typed issue.
 * - Calculations run through exact volume definitions:
 *   1 mile = 1.609344 km, 1 US gallon = 3.785411784 L, and
 *   1 UK gallon = 4.54609 L.
 * - Fuel volume is returned in the selected price unit (liters, US gallons,
 *   or UK gallons) so cost is simply volume × price.
 * - The module is currency-neutral: it multiplies by the entered price and
 *   never assumes a currency symbol, exchange rate, or regional fuel price.
 * - Full precision is kept internally; display formatting rounds only for
 *   presentation.
 */

export const FUEL_KM_PER_MILE = 1.609344;
export const FUEL_LITERS_PER_US_GALLON = 3.785411784;
export const FUEL_LITERS_PER_UK_GALLON = 4.54609;

export const FUEL_DISTANCE_UNITS = ["km", "mi"] as const;
export type FuelDistanceUnit = (typeof FUEL_DISTANCE_UNITS)[number];

export const FUEL_EFFICIENCY_UNITS = ["l100km", "mpgUS", "mpgUK"] as const;
export type FuelEfficiencyUnit = (typeof FUEL_EFFICIENCY_UNITS)[number];

export const FUEL_PRICE_UNITS = ["l", "galUS", "galUK"] as const;
export type FuelPriceUnit = (typeof FUEL_PRICE_UNITS)[number];

export const FUEL_DEFAULT_UNITS: {
  readonly distanceUnit: FuelDistanceUnit;
  readonly efficiencyUnit: FuelEfficiencyUnit;
  readonly priceUnit: FuelPriceUnit;
} = {
  distanceUnit: "km",
  efficiencyUnit: "l100km",
  priceUnit: "l",
};

/** Locale-independent unit symbols shown in labels and result text. */
export const FUEL_UNIT_SYMBOLS = {
  distance: { km: "km", mi: "mi" },
  efficiency: { l100km: "L/100 km", mpgUS: "mpg (US)", mpgUK: "mpg (UK)" },
  volume: { l: "L", galUS: "US gal", galUK: "UK gal" },
} as const satisfies {
  distance: Record<FuelDistanceUnit, string>;
  efficiency: Record<FuelEfficiencyUnit, string>;
  volume: Record<FuelPriceUnit, string>;
};

export interface FuelCostInput {
  distance: number;
  distanceUnit: FuelDistanceUnit;
  efficiency: number;
  efficiencyUnit: FuelEfficiencyUnit;
  price: number;
  priceUnit: FuelPriceUnit;
}

export type FuelCostIssue =
  "invalid" | "distance" | "efficiency" | "price" | "overflow";

export interface FuelCostSuccess {
  ok: true;
  /** Fuel used by the trip, always in liters. */
  fuelLiters: number;
  /** Fuel used by the trip, expressed in the selected price unit. */
  fuelVolume: number;
  volumeUnit: FuelPriceUnit;
  cost: number;
}

export type FuelCostResult =
  FuelCostSuccess | { ok: false; issue: FuelCostIssue };

function isOneOf<T extends string>(
  value: string,
  allowed: readonly T[],
): value is T {
  return (allowed as readonly string[]).includes(value);
}

export function calculateFuelCost(input: FuelCostInput): FuelCostResult {
  const {
    distance,
    distanceUnit,
    efficiency,
    efficiencyUnit,
    price,
    priceUnit,
  } = input;

  if (
    !Number.isFinite(distance) ||
    !Number.isFinite(efficiency) ||
    !Number.isFinite(price) ||
    !isOneOf(distanceUnit, FUEL_DISTANCE_UNITS) ||
    !isOneOf(efficiencyUnit, FUEL_EFFICIENCY_UNITS) ||
    !isOneOf(priceUnit, FUEL_PRICE_UNITS)
  ) {
    return { ok: false, issue: "invalid" };
  }
  if (distance <= 0) return { ok: false, issue: "distance" };
  if (efficiency <= 0) return { ok: false, issue: "efficiency" };
  if (price < 0) return { ok: false, issue: "price" };

  const distanceKm =
    distanceUnit === "km" ? distance : distance * FUEL_KM_PER_MILE;
  const distanceMiles =
    distanceUnit === "mi" ? distance : distance / FUEL_KM_PER_MILE;

  let fuelLiters: number;
  if (efficiencyUnit === "l100km") {
    fuelLiters = (distanceKm * efficiency) / 100;
  } else if (efficiencyUnit === "mpgUS") {
    fuelLiters = (distanceMiles / efficiency) * FUEL_LITERS_PER_US_GALLON;
  } else {
    fuelLiters = (distanceMiles / efficiency) * FUEL_LITERS_PER_UK_GALLON;
  }

  let fuelVolume: number;
  if (priceUnit === "l") {
    fuelVolume = fuelLiters;
  } else if (priceUnit === "galUS") {
    fuelVolume = fuelLiters / FUEL_LITERS_PER_US_GALLON;
  } else {
    fuelVolume = fuelLiters / FUEL_LITERS_PER_UK_GALLON;
  }

  const cost = fuelVolume * price;
  if (
    !Number.isFinite(fuelLiters) ||
    !Number.isFinite(fuelVolume) ||
    !Number.isFinite(cost)
  ) {
    return { ok: false, issue: "overflow" };
  }

  return {
    ok: true,
    fuelLiters,
    fuelVolume,
    volumeUnit: priceUnit,
    cost,
  };
}

function normalized(value: number): number {
  const safe = Number.isFinite(value) ? value : 0;
  return Object.is(safe, -0) ? 0 : safe;
}

/** Format a currency-neutral cost value for the page locale. */
export function formatFuelCost(value: number, intlLocale = "en-US"): string {
  return normalized(value).toLocaleString(intlLocale, {
    maximumFractionDigits: 2,
  });
}

/** Format a fuel volume for the page locale. */
export function formatFuelVolume(value: number, intlLocale = "en-US"): string {
  return normalized(value).toLocaleString(intlLocale, {
    maximumFractionDigits: 2,
  });
}
