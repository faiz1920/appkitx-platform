import { describe, expect, it } from "vitest";
import {
  calculateFuelCost,
  formatFuelCost,
  formatFuelVolume,
  FUEL_DEFAULT_UNITS,
  FUEL_KM_PER_MILE,
  FUEL_LITERS_PER_UK_GALLON,
  FUEL_LITERS_PER_US_GALLON,
  FUEL_UNIT_SYMBOLS,
  type FuelCostInput,
} from "../src/lib/fuel-cost";

/*
 * Fuel cost contract: exact volume definitions, L/100 km and US/UK mpg,
 * independent distance/price units, currency-neutral cost multiplication,
 * validation issues, overflow handling, and locale-aware display formatting.
 */

const input = (overrides: Partial<FuelCostInput> = {}): FuelCostInput => ({
  distance: 500,
  distanceUnit: "km",
  efficiency: 6,
  efficiencyUnit: "l100km",
  price: 1.8,
  priceUnit: "l",
  ...overrides,
});

describe("fuel cost calculation", () => {
  it("calculates a metric trip in liters", () => {
    const result = calculateFuelCost(input());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.fuelLiters).toBeCloseTo(30, 9);
    expect(result.fuelVolume).toBeCloseTo(30, 9);
    expect(result.volumeUnit).toBe("l");
    expect(result.cost).toBeCloseTo(54, 9);
  });

  it("calculates US mpg and US gallons", () => {
    const result = calculateFuelCost(
      input({
        distance: 100,
        distanceUnit: "mi",
        efficiency: 30,
        efficiencyUnit: "mpgUS",
        price: 3.5,
        priceUnit: "galUS",
      }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.fuelVolume).toBeCloseTo(100 / 30, 9);
    expect(result.fuelLiters).toBeCloseTo(
      (100 / 30) * FUEL_LITERS_PER_US_GALLON,
      9,
    );
    expect(result.cost).toBeCloseTo((100 / 30) * 3.5, 9);
  });

  it("calculates UK mpg and can price fuel per liter", () => {
    const result = calculateFuelCost(
      input({
        distance: 100,
        distanceUnit: "mi",
        efficiency: 40,
        efficiencyUnit: "mpgUK",
        price: 1.5,
        priceUnit: "l",
      }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.fuelLiters).toBeCloseTo(
      (100 / 40) * FUEL_LITERS_PER_UK_GALLON,
      9,
    );
    expect(result.fuelVolume).toBeCloseTo(result.fuelLiters, 9);
    expect(result.cost).toBeCloseTo(result.fuelLiters * 1.5, 9);
  });

  it("converts between distance and efficiency systems", () => {
    const result = calculateFuelCost(
      input({
        distance: 100,
        distanceUnit: "mi",
        efficiency: 8,
        efficiencyUnit: "l100km",
        price: 2,
        priceUnit: "l",
      }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.fuelLiters).toBeCloseTo(
      ((100 * FUEL_KM_PER_MILE) / 100) * 8,
      9,
    );
    expect(result.cost).toBeCloseTo(result.fuelLiters * 2, 9);
  });

  it("converts liters to the selected gallon price unit", () => {
    for (const [priceUnit, divisor] of [
      ["galUS", FUEL_LITERS_PER_US_GALLON],
      ["galUK", FUEL_LITERS_PER_UK_GALLON],
    ] as const) {
      const result = calculateFuelCost(input({ price: 4, priceUnit }));
      expect(result.ok, priceUnit).toBe(true);
      if (!result.ok) continue;
      const expectedVolume = 30 / divisor;
      expect(result.fuelVolume, priceUnit).toBeCloseTo(expectedVolume, 9);
      expect(result.volumeUnit).toBe(priceUnit);
      expect(result.cost, priceUnit).toBeCloseTo(expectedVolume * 4, 9);
    }
  });

  it("uses exact US and UK gallon definitions", () => {
    expect(FUEL_KM_PER_MILE).toBe(1.609344);
    expect(FUEL_LITERS_PER_US_GALLON).toBe(3.785411784);
    expect(FUEL_LITERS_PER_UK_GALLON).toBe(4.54609);
  });

  it("allows a zero price and returns zero cost", () => {
    const result = calculateFuelCost(input({ price: 0 }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.cost).toBe(0);
  });

  it("keeps the default unit selection", () => {
    expect(FUEL_DEFAULT_UNITS).toEqual({
      distanceUnit: "km",
      efficiencyUnit: "l100km",
      priceUnit: "l",
    });
    expect(FUEL_UNIT_SYMBOLS.volume).toEqual({
      l: "L",
      galUS: "US gal",
      galUK: "UK gal",
    });
  });
});

describe("fuel cost validation", () => {
  it("returns typed issues for invalid numbers and units", () => {
    expect(calculateFuelCost(input({ distance: Number.NaN }))).toEqual({
      ok: false,
      issue: "invalid",
    });
    expect(
      calculateFuelCost(
        input({
          distanceUnit: "meters" as unknown as FuelCostInput["distanceUnit"],
        }),
      ),
    ).toEqual({ ok: false, issue: "invalid" });
    expect(
      calculateFuelCost(
        input({
          efficiencyUnit: "kml" as unknown as FuelCostInput["efficiencyUnit"],
        }),
      ),
    ).toEqual({ ok: false, issue: "invalid" });
    expect(
      calculateFuelCost(
        input({ priceUnit: "gal" as unknown as FuelCostInput["priceUnit"] }),
      ),
    ).toEqual({ ok: false, issue: "invalid" });
  });

  it("rejects zero or negative ranges while allowing zero price", () => {
    expect(calculateFuelCost(input({ distance: 0 }))).toEqual({
      ok: false,
      issue: "distance",
    });
    expect(calculateFuelCost(input({ distance: -5 }))).toEqual({
      ok: false,
      issue: "distance",
    });
    expect(calculateFuelCost(input({ efficiency: 0 }))).toEqual({
      ok: false,
      issue: "efficiency",
    });
    expect(calculateFuelCost(input({ efficiency: -1 }))).toEqual({
      ok: false,
      issue: "efficiency",
    });
    expect(calculateFuelCost(input({ price: -0.01 }))).toEqual({
      ok: false,
      issue: "price",
    });
  });

  it("reports overflow instead of Infinity", () => {
    const result = calculateFuelCost(
      input({
        distance: Number.MAX_VALUE,
        efficiency: 100,
        price: Number.MAX_VALUE,
      }),
    );
    expect(result).toEqual({ ok: false, issue: "overflow" });
  });
});

describe("fuel cost formatting", () => {
  it("rounds to at most two decimals and follows the locale", () => {
    expect(formatFuelCost(54, "en-US")).toBe("54");
    expect(formatFuelCost(1234.567, "en-US")).toBe("1,234.57");
    expect(formatFuelCost(1234.567, "es-ES")).toBe("1234,57");
    expect(formatFuelCost(0.001, "en-US")).toBe("0");
    expect(formatFuelCost(-0, "en-US")).toBe("0");
    expect(formatFuelVolume(3.333333, "en-US")).toBe("3.33");
    expect(formatFuelVolume(3.333333, "es-ES")).toBe("3,33");
  });
});
