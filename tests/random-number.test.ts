import { describe, expect, it } from "vitest";
import {
  generateRandomNumbers,
  parseIntegerInput,
  parseQuantityInput,
  randomSourceAvailable,
  RANDOM_DEFAULT_MAX,
  RANDOM_DEFAULT_MIN,
  RANDOM_DEFAULT_QUANTITY,
  RANDOM_QUANTITY_MAX,
  RANDOM_QUANTITY_MIN,
  sortAscending,
  validateRandomOptions,
  type RandomByteSource,
} from "../src/lib/random-number";

/** Deterministic byte source that records how many bytes each draw asked for. */
class SequenceSource implements RandomByteSource {
  readonly requests: number[] = [];
  private readonly bytes: number[];

  constructor(bytes: readonly number[]) {
    this.bytes = [...bytes];
  }

  getRandomValues(array: Uint8Array): Uint8Array {
    this.requests.push(array.length);
    if (this.bytes.length < array.length) {
      throw new Error("test source exhausted");
    }
    array.set(this.bytes.splice(0, array.length));
    return array;
  }
}

/** Source that returns the same byte for every draw. */
class ConstantSource implements RandomByteSource {
  calls = 0;

  constructor(private readonly byte: number) {}

  getRandomValues(array: Uint8Array): Uint8Array {
    this.calls += 1;
    array.fill(this.byte);
    return array;
  }
}

const generate = (
  options: { min: number; max: number; quantity: number; unique?: boolean },
  source: RandomByteSource,
) => generateRandomNumbers({ unique: false, ...options }, source);

describe("parseIntegerInput", () => {
  it("accepts positive, zero, and negative whole numbers", () => {
    expect(parseIntegerInput("0")).toEqual({ ok: true, value: 0 });
    expect(parseIntegerInput("42")).toEqual({ ok: true, value: 42 });
    expect(parseIntegerInput("-42")).toEqual({ ok: true, value: -42 });
    expect(parseIntegerInput(" 7 ")).toEqual({ ok: true, value: 7 });
  });

  it("accepts the full safe-integer boundary", () => {
    expect(parseIntegerInput(String(Number.MAX_SAFE_INTEGER))).toEqual({
      ok: true,
      value: Number.MAX_SAFE_INTEGER,
    });
    expect(parseIntegerInput(String(Number.MIN_SAFE_INTEGER))).toEqual({
      ok: true,
      value: Number.MIN_SAFE_INTEGER,
    });
  });

  it("rejects empty, fractional, exponent, and text input", () => {
    for (const raw of ["", "   "]) {
      expect(parseIntegerInput(raw)).toEqual({ ok: false, issue: "empty" });
    }
    for (const raw of ["1.5", "1e3", "abc", "+5", "--2", "2,5"]) {
      expect(parseIntegerInput(raw)).toEqual({ ok: false, issue: "invalid" });
    }
  });

  it("rejects integers outside the safe range", () => {
    for (const raw of [
      "9007199254740992",
      "-9007199254740992",
      "999999999999999999999",
    ]) {
      expect(parseIntegerInput(raw)).toEqual({ ok: false, issue: "unsafe" });
    }
  });
});

describe("parseQuantityInput", () => {
  it("accepts both boundaries and the default", () => {
    expect(parseQuantityInput("1")).toEqual({ ok: true, value: 1 });
    expect(parseQuantityInput("100")).toEqual({ ok: true, value: 100 });
    expect(parseQuantityInput(String(RANDOM_DEFAULT_QUANTITY))).toEqual({
      ok: true,
      value: RANDOM_DEFAULT_QUANTITY,
    });
  });

  it("rejects empty, fractional, negative, and out-of-range input", () => {
    expect(parseQuantityInput("")).toEqual({ ok: false, issue: "empty" });
    for (const raw of ["0", "101", "1.5", "-1", "1e2", "abc"]) {
      expect(parseQuantityInput(raw).ok).toBe(false);
    }
  });

  it("reports a range issue for whole numbers outside 1–100", () => {
    expect(parseQuantityInput("0")).toEqual({ ok: false, issue: "range" });
    expect(parseQuantityInput("101")).toEqual({ ok: false, issue: "range" });
  });

  it("keeps the default configuration inside the accepted domain", () => {
    expect(RANDOM_DEFAULT_MIN).toBeLessThanOrEqual(RANDOM_DEFAULT_MAX);
    expect(parseQuantityInput(String(RANDOM_QUANTITY_MIN)).ok).toBe(true);
    expect(parseQuantityInput(String(RANDOM_QUANTITY_MAX)).ok).toBe(true);
  });
});

describe("validateRandomOptions", () => {
  const base = { min: 1, max: 10, quantity: 5, unique: false };

  it("accepts a valid range", () => {
    expect(validateRandomOptions(base)).toEqual({ ok: true });
  });

  it("requires safe integers", () => {
    expect(validateRandomOptions({ ...base, min: 1.5 })).toEqual({
      ok: false,
      issue: "minUnsafe",
    });
    expect(
      validateRandomOptions({ ...base, max: Number.MAX_SAFE_INTEGER + 1 }),
    ).toEqual({ ok: false, issue: "maxUnsafe" });
  });

  it("requires min to be less than or equal to max", () => {
    expect(validateRandomOptions({ ...base, min: 11 })).toEqual({
      ok: false,
      issue: "rangeOrder",
    });
    expect(validateRandomOptions({ ...base, min: 10, max: 10 })).toEqual({
      ok: true,
    });
  });

  it("requires a whole quantity from 1 to 100", () => {
    for (const quantity of [0, 101, 1.5, Number.NaN]) {
      expect(validateRandomOptions({ ...base, quantity })).toEqual({
        ok: false,
        issue: "quantityInvalid",
      });
    }
  });

  it("rejects unique requests larger than the range", () => {
    expect(
      validateRandomOptions({ min: 1, max: 5, quantity: 6, unique: true }),
    ).toEqual({ ok: false, issue: "uniqueCapacity", available: 5 });
    expect(
      validateRandomOptions({ min: 7, max: 7, quantity: 2, unique: true }),
    ).toEqual({ ok: false, issue: "uniqueCapacity", available: 1 });
  });

  it("allows a unique request that exactly fills the range", () => {
    expect(
      validateRandomOptions({ min: -2, max: 2, quantity: 5, unique: true }),
    ).toEqual({ ok: true });
  });
});

describe("generateRandomNumbers", () => {
  it("includes both boundaries of the range", () => {
    expect(
      generate({ min: 1, max: 6, quantity: 1 }, new SequenceSource([0])),
    ).toEqual({ ok: true, values: [1] });
    expect(
      generate({ min: 1, max: 6, quantity: 1 }, new SequenceSource([251])),
    ).toEqual({ ok: true, values: [6] });
  });

  it("returns the single value when minimum equals maximum without drawing bytes", () => {
    const source = new SequenceSource([]);
    expect(generate({ min: -9, max: -9, quantity: 1 }, source)).toEqual({
      ok: true,
      values: [-9],
    });
    expect(source.requests).toEqual([]);
  });

  it("handles negative and zero-crossing ranges", () => {
    expect(
      generate({ min: -10, max: -5, quantity: 1 }, new SequenceSource([0])),
    ).toEqual({ ok: true, values: [-10] });
    expect(
      generate({ min: -10, max: -5, quantity: 1 }, new SequenceSource([251])),
    ).toEqual({ ok: true, values: [-5] });
    expect(
      generate({ min: -2, max: 2, quantity: 1 }, new SequenceSource([4])),
    ).toEqual({ ok: true, values: [2] });
  });

  it("keeps every value inside the inclusive range across a batch", () => {
    const source = new ConstantSource(0);
    const result = generate({ min: -3, max: 3, quantity: 100 }, source);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.values).toHaveLength(100);
    for (const value of result.values) {
      expect(Number.isSafeInteger(value)).toBe(true);
      expect(value).toBeGreaterThanOrEqual(-3);
      expect(value).toBeLessThanOrEqual(3);
    }
  });

  it("covers the whole safe-integer range", () => {
    const source = new SequenceSource([0, 0, 0, 0, 0, 0, 0]);
    const result = generate(
      {
        min: Number.MIN_SAFE_INTEGER,
        max: Number.MAX_SAFE_INTEGER,
        quantity: 1,
      },
      source,
    );
    expect(result).toEqual({
      ok: true,
      values: [Number.MIN_SAFE_INTEGER],
    });
    expect(source.requests).toEqual([7]);
  });

  it("rejects an out-of-limit draw before accepting the next one", () => {
    const large = new SequenceSource([
      255, 255, 255, 255, 255, 255, 255, 0, 0, 0, 0, 0, 0, 0,
    ]);
    const result = generate(
      {
        min: Number.MIN_SAFE_INTEGER,
        max: Number.MAX_SAFE_INTEGER,
        quantity: 1,
      },
      large,
    );
    expect(result).toEqual({
      ok: true,
      values: [Number.MIN_SAFE_INTEGER],
    });
    expect(large.requests).toEqual([7, 7]);
  });

  it("draws a single byte for a range of 256 values", () => {
    const source = new SequenceSource([255]);
    expect(generate({ min: 0, max: 255, quantity: 1 }, source)).toEqual({
      ok: true,
      values: [255],
    });
    expect(source.requests).toEqual([1]);
  });

  it("draws two bytes and rejects values above the modulo limit", () => {
    /* Range 0–256 has 257 values; 65535 is the largest accepted 16-bit value. */
    const rejected = new SequenceSource([255, 255, 1, 0]);
    expect(generate({ min: 0, max: 256, quantity: 1 }, rejected)).toEqual({
      ok: true,
      values: [256],
    });
    expect(rejected.requests).toEqual([2, 2]);
  });

  it("avoids modulo bias by rejecting the incomplete tail", () => {
    /*
     * 60 draws over a 6-value range: a naive byte % 6 would over-represent
     * 1–4 (they get 11 byte patterns each in 0–63, 5–6 only 10). Rejection
     * within 0–251 makes the accepted space an exact multiple of 6, so every
     * value appears exactly 10 times.
     */
    const bytes = Array.from({ length: 60 }, (_, index) => index);
    const source = new SequenceSource(bytes);
    const result = generate({ min: 1, max: 6, quantity: 60 }, source);
    expect(result.ok).toBe(true);
    if (!result.ok) return;

    const counts = new Map<number, number>();
    for (const value of result.values) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
    expect([...counts.keys()].sort((a, b) => a - b)).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
    for (const value of [1, 2, 3, 4, 5, 6]) {
      expect(counts.get(value)).toBe(10);
    }
  });

  it("allows duplicates by default", () => {
    const result = generate(
      { min: 0, max: 9, quantity: 5 },
      new ConstantSource(0),
    );
    expect(result).toEqual({ ok: true, values: [0, 0, 0, 0, 0] });
  });

  it("generates the requested quantity from 1 to 100", () => {
    for (const quantity of [1, 100]) {
      const result = generate(
        { min: 1, max: 100, quantity },
        new ConstantSource(0),
      );
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      expect(result.values).toHaveLength(quantity);
    }
  });

  it("returns typed errors and no values for invalid configurations", () => {
    const source = new SequenceSource([]);
    const cases: Array<{
      options: { min: number; max: number; quantity: number; unique: boolean };
      issue: string;
    }> = [
      {
        options: { min: 1.5, max: 10, quantity: 1, unique: false },
        issue: "minUnsafe",
      },
      {
        options: {
          min: 1,
          max: Number.MAX_SAFE_INTEGER + 1,
          quantity: 1,
          unique: false,
        },
        issue: "maxUnsafe",
      },
      {
        options: { min: 10, max: 1, quantity: 1, unique: false },
        issue: "rangeOrder",
      },
      {
        options: { min: 1, max: 10, quantity: 101, unique: false },
        issue: "quantityInvalid",
      },
      {
        options: { min: 1, max: 5, quantity: 6, unique: true },
        issue: "uniqueCapacity",
      },
    ];

    for (const { options, issue } of cases) {
      const result = generateRandomNumbers(options, source);
      expect(result.ok).toBe(false);
      if (result.ok) continue;
      expect(result.issue).toBe(issue);
      expect("values" in result).toBe(false);
    }
    expect(source.requests).toEqual([]);
  });

  it("reports a failing random source without partial values", () => {
    const result = generate(
      { min: 1, max: 100, quantity: 10 },
      new SequenceSource([]),
    );
    expect(result).toEqual({ ok: false, issue: "randomSource" });
  });

  it("treats a rejected loop as a source failure after the attempt cap", () => {
    let calls = 0;
    const result = generate(
      { min: 0, max: 254, quantity: 1 },
      {
        getRandomValues(array: Uint8Array) {
          calls += 1;
          array.fill(255);
          return array;
        },
      },
    );
    /* Range 0–254 accepts 0–254 and rejects only the byte 255. */
    expect(result).toEqual({ ok: false, issue: "randomSource" });
    expect(calls).toBe(1024);
  });
});

describe("unique mode", () => {
  it("fills an entire small range without duplicates", () => {
    const result = generate(
      { min: 1, max: 100, quantity: 100, unique: true },
      new ConstantSource(0),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(new Set(result.values).size).toBe(100);
    expect([...result.values].sort((a, b) => a - b)).toEqual(
      Array.from({ length: 100 }, (_, index) => index + 1),
    );
  });

  it("draws distinct values from a larger range", () => {
    const result = generate(
      { min: -50, max: 50, quantity: 100, unique: true },
      new ConstantSource(7),
    );
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.values).toHaveLength(100);
    expect(new Set(result.values).size).toBe(100);
  });

  it("samples without replacement across the full range", () => {
    const result = generate(
      { min: 1, max: 5, quantity: 5, unique: true },
      new SequenceSource([4, 0, 0, 0, 0]),
    );
    expect(result).toEqual({ ok: true, values: [5, 2, 3, 4, 1] });
  });

  it("rejects a quantity larger than the available values", () => {
    const source = new SequenceSource([]);
    const result = generate(
      { min: 1, max: 5, quantity: 6, unique: true },
      source,
    );
    expect(result).toEqual({
      ok: false,
      issue: "uniqueCapacity",
      available: 5,
    });
    expect(source.requests).toEqual([]);
  });
});

describe("sortAscending", () => {
  it("sorts numerically without mutating the input", () => {
    const values = [3, -1, 10, 2, 0];
    expect(sortAscending(values)).toEqual([-1, 0, 2, 3, 10]);
    expect(values).toEqual([3, -1, 10, 2, 0]);
  });

  it("keeps sorting display-only across extremes", () => {
    const values = [Number.MAX_SAFE_INTEGER, -5, 0, Number.MIN_SAFE_INTEGER];
    expect(sortAscending(values)).toEqual([
      Number.MIN_SAFE_INTEGER,
      -5,
      0,
      Number.MAX_SAFE_INTEGER,
    ]);
  });
});

describe("randomSourceAvailable", () => {
  it("requires getRandomValues", () => {
    expect(randomSourceAvailable({})).toBe(false);
    expect(randomSourceAvailable({ getRandomValues: undefined })).toBe(false);
    expect(randomSourceAvailable({ getRandomValues: (array) => array })).toBe(
      true,
    );
  });
});
