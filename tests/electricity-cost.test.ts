import { describe, expect, it } from "vitest";
import {
  calculateElectricityCost,
  ELECTRICITY_DEFAULT_POWER_UNIT,
  ELECTRICITY_MAX_HOURS_PER_DAY,
  ELECTRICITY_WATTS_PER_KILOWATT,
  electricityPowerSymbol,
  formatElectricityCost,
  formatElectricityEnergy,
  type ElectricityCostInput,
} from "../src/lib/electricity-cost";

/*
 * Electricity cost contract: watts/kilowatts conversion, kWh energy,
 * currency-neutral rate multiplication, validation ranges (0 < hours <= 24),
 * overflow handling, and locale-aware display formatting.
 */

const input = (
  overrides: Partial<ElectricityCostInput> = {},
): ElectricityCostInput => ({
  power: 100,
  powerUnit: "w",
  hoursPerDay: 10,
  days: 30,
  rate: 0.2,
  ...overrides,
});

describe("electricity cost calculation", () => {
  it("calculates energy and cost from watts", () => {
    const result = calculateElectricityCost(input());
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.energyKwh).toBeCloseTo(30, 9);
    expect(result.cost).toBeCloseTo(6, 9);
  });

  it("calculates energy and cost from kilowatts", () => {
    const result = calculateElectricityCost(
      input({ power: 2, powerUnit: "kw", hoursPerDay: 2, rate: 0.15 }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.energyKwh).toBeCloseTo(120, 9);
    expect(result.cost).toBeCloseTo(18, 9);
  });

  it("handles fractional power, hours, days, and rate", () => {
    const result = calculateElectricityCost(
      input({
        power: 1500,
        powerUnit: "w",
        hoursPerDay: 1.5,
        days: 10,
        rate: 0.3,
      }),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.energyKwh).toBeCloseTo(22.5, 9);
    expect(result.cost).toBeCloseTo(6.75, 9);
  });

  it("allows a zero rate and returns zero cost", () => {
    const result = calculateElectricityCost(input({ rate: 0 }));
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.energyKwh).toBeCloseTo(30, 9);
    expect(result.cost).toBe(0);
  });

  it("keeps unit constants and symbols stable", () => {
    expect(ELECTRICITY_WATTS_PER_KILOWATT).toBe(1000);
    expect(ELECTRICITY_MAX_HOURS_PER_DAY).toBe(24);
    expect(ELECTRICITY_DEFAULT_POWER_UNIT).toBe("w");
    expect(electricityPowerSymbol("w")).toBe("W");
    expect(electricityPowerSymbol("kw")).toBe("kW");
  });
});

describe("electricity cost validation", () => {
  it("returns typed issues for invalid numbers and unknown units", () => {
    expect(
      calculateElectricityCost(input({ power: Number.POSITIVE_INFINITY })),
    ).toEqual({ ok: false, issue: "invalid" });
    expect(
      calculateElectricityCost(
        input({
          powerUnit: "mw" as unknown as ElectricityCostInput["powerUnit"],
        }),
      ),
    ).toEqual({ ok: false, issue: "invalid" });
  });

  it("rejects out-of-range values", () => {
    expect(calculateElectricityCost(input({ power: 0 }))).toEqual({
      ok: false,
      issue: "power",
    });
    expect(calculateElectricityCost(input({ power: -10 }))).toEqual({
      ok: false,
      issue: "power",
    });
    expect(calculateElectricityCost(input({ hoursPerDay: 0 }))).toEqual({
      ok: false,
      issue: "hours",
    });
    expect(calculateElectricityCost(input({ hoursPerDay: 25 }))).toEqual({
      ok: false,
      issue: "hours",
    });
    expect(calculateElectricityCost(input({ days: 0 }))).toEqual({
      ok: false,
      issue: "days",
    });
    expect(calculateElectricityCost(input({ rate: -0.01 }))).toEqual({
      ok: false,
      issue: "rate",
    });
  });

  it("reports overflow instead of Infinity", () => {
    const result = calculateElectricityCost(
      input({
        power: Number.MAX_VALUE,
        powerUnit: "kw",
        hoursPerDay: 24,
        days: 365,
      }),
    );
    expect(result).toEqual({ ok: false, issue: "overflow" });
  });
});

describe("electricity cost formatting", () => {
  it("rounds to at most two decimals and follows the locale", () => {
    expect(formatElectricityCost(6, "en-US")).toBe("6");
    expect(formatElectricityCost(1234.567, "en-US")).toBe("1,234.57");
    expect(formatElectricityCost(1234.567, "es-ES")).toBe("1234,57");
    expect(formatElectricityCost(-0, "en-US")).toBe("0");
    expect(formatElectricityEnergy(30, "en-US")).toBe("30");
    expect(formatElectricityEnergy(22.5, "en-US")).toBe("22.5");
    expect(formatElectricityEnergy(22.5, "es-ES")).toBe("22,5");
  });
});
