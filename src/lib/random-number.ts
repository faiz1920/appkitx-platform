/*
 * Random integer generation over an inclusive range.
 *
 * Algorithm:
 * - Values come from `crypto.getRandomValues()`. There is no Math.random()
 *   fallback; when Web Crypto is unavailable the caller gets a typed error.
 * - Each draw requests the smallest whole number of bytes that can cover the
 *   range, combines them big-endian into a BigInt, and applies rejection
 *   sampling: values at or above `floor(2^bits / span) * span` are discarded.
 *   The accepted values are therefore an exact multiple of the range size, so
 *   the final modulo has no bias toward low values.
 * - Range arithmetic uses BigInt. Two safe integers can span more than
 *   2^53 values in total, and Number arithmetic would silently round that
 *   width; BigInt keeps the rejection limit exact.
 * - Unique mode uses a virtual Fisher–Yates shuffle: only the swapped
 *   positions are stored, in a Map keyed by BigInt index. It draws exactly
 *   `quantity` samples without replacement in O(quantity) time and memory,
 *   independent of how large the range is, so it never relies on collision
 *   retries. A range smaller than the requested quantity is rejected before
 *   any value is drawn.
 * - An injected byte source keeps the module deterministic in tests. The UI
 *   never exposes that seam.
 *
 * Boundary behavior:
 * - `min` and `max` are inclusive and must be safe integers.
 * - `min === max` returns that value without consuming random bytes.
 * - Negative and zero-crossing ranges are handled with the same BigInt path.
 * - Generation is all-or-nothing: invalid options, an undersized unique
 *   range, or a failing random source return a typed error and no values.
 *
 * These numbers come from the platform's cryptographically strong random
 * source, but this module makes no further security claim. It is intended
 * for sampling, games, testing, and everyday picks.
 */

export const RANDOM_QUANTITY_MIN = 1;
export const RANDOM_QUANTITY_MAX = 100;

export const RANDOM_DEFAULT_MIN = 1;
export const RANDOM_DEFAULT_MAX = 100;
export const RANDOM_DEFAULT_QUANTITY = 1;

/** Rejection attempts allowed for one draw before treating the source as broken. */
const MAX_DRAW_ATTEMPTS = 1024;

/** Minimal surface of Web Crypto used here. */
export interface RandomByteSource {
  getRandomValues?: (array: Uint8Array) => Uint8Array;
}

export type IntegerInputIssue = "empty" | "invalid" | "unsafe";
export type QuantityInputIssue = "empty" | "invalid" | "range";

export type IntegerInputResult =
  { ok: true; value: number } | { ok: false; issue: IntegerInputIssue };

export type QuantityInputResult =
  { ok: true; value: number } | { ok: false; issue: QuantityInputIssue };

export type RandomOptionsIssue =
  | "minUnsafe"
  | "maxUnsafe"
  | "rangeOrder"
  | "quantityInvalid"
  | "uniqueCapacity";

export type RandomGenerationIssue = RandomOptionsIssue | "randomSource";

export interface RandomNumberOptions {
  min: number;
  max: number;
  quantity: number;
  unique: boolean;
}

export type RandomOptionsResult =
  { ok: true } | { ok: false; issue: RandomOptionsIssue; available?: number };

export type RandomGenerationResult =
  | { ok: true; values: number[] }
  | { ok: false; issue: RandomGenerationIssue; available?: number };

/** Raised when the injected or platform random source fails. */
class RandomSourceError extends Error {
  constructor(cause?: unknown) {
    super("The random source is unavailable.");
    this.name = "RandomSourceError";
    this.cause = cause;
  }
}

function defaultSource(): RandomByteSource | undefined {
  if (typeof globalThis.crypto === "undefined") return undefined;
  /*
   * The DOM lib narrows getRandomValues to BufferSource; the runtime contract
   * is the same single-array fill, and the cast keeps injected test sources
   * simple.
   */
  return globalThis.crypto as unknown as RandomByteSource;
}

/** True when the platform can supply random bytes without a weaker fallback. */
export function randomSourceAvailable(
  source: RandomByteSource | undefined = defaultSource(),
): boolean {
  return typeof source?.getRandomValues === "function";
}

/** Parse a whole-number field. Exponents, fractions, and signs other than "-" are invalid. */
export function parseIntegerInput(raw: string): IntegerInputResult {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: false, issue: "empty" };
  if (!/^-?[0-9]+$/.test(trimmed)) return { ok: false, issue: "invalid" };

  const value = Number(trimmed);
  if (!Number.isSafeInteger(value)) return { ok: false, issue: "unsafe" };
  return { ok: true, value };
}

/** Parse the quantity field; the accepted range is 1–100 whole numbers. */
export function parseQuantityInput(raw: string): QuantityInputResult {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: false, issue: "empty" };
  if (!/^[0-9]+$/.test(trimmed)) return { ok: false, issue: "invalid" };

  const value = Number(trimmed);
  if (
    !Number.isInteger(value) ||
    value < RANDOM_QUANTITY_MIN ||
    value > RANDOM_QUANTITY_MAX
  ) {
    return { ok: false, issue: "range" };
  }
  return { ok: true, value };
}

/** Validate a fully parsed configuration before anything is drawn. */
export function validateRandomOptions(
  options: RandomNumberOptions,
): RandomOptionsResult {
  if (!Number.isSafeInteger(options.min)) {
    return { ok: false, issue: "minUnsafe" };
  }
  if (!Number.isSafeInteger(options.max)) {
    return { ok: false, issue: "maxUnsafe" };
  }
  if (options.min > options.max) {
    return { ok: false, issue: "rangeOrder" };
  }
  if (
    !Number.isInteger(options.quantity) ||
    options.quantity < RANDOM_QUANTITY_MIN ||
    options.quantity > RANDOM_QUANTITY_MAX
  ) {
    return { ok: false, issue: "quantityInvalid" };
  }

  if (options.unique) {
    const capacity = BigInt(options.max) - BigInt(options.min) + 1n;
    if (BigInt(options.quantity) > capacity) {
      return {
        ok: false,
        issue: "uniqueCapacity",
        available: Number(capacity),
      };
    }
  }

  return { ok: true };
}

function bitLength(value: bigint): number {
  return value === 0n ? 0 : value.toString(2).length;
}

function drawBytes(source: RandomByteSource, length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  try {
    source.getRandomValues?.(bytes);
  } catch (error) {
    throw new RandomSourceError(error);
  }
  return bytes;
}

/**
 * Uniform BigInt in [0, bound). Rejection sampling removes the modulo bias:
 * only values below the largest multiple of `bound` are accepted, so every
 * residue is produced by the same number of byte patterns.
 */
function uniformBelow(bound: bigint, source: RandomByteSource): bigint {
  if (bound <= 0n) {
    throw new RangeError("Random bound must be positive.");
  }
  /* [0, 1) always yields 0; no random bytes are needed. */
  if (bound === 1n) return 0n;

  const bits = bitLength(bound - 1n);
  const byteLength = Math.ceil(bits / 8);
  const space = 1n << BigInt(byteLength * 8);
  const limit = space - (space % bound);

  for (let attempt = 0; attempt < MAX_DRAW_ATTEMPTS; attempt += 1) {
    const bytes = drawBytes(source, byteLength);
    let value = 0n;
    for (const byte of bytes) {
      value = (value << 8n) | BigInt(byte);
    }
    if (value < limit) return value % bound;
  }

  throw new RandomSourceError("Too many rejected draws.");
}

function drawInRange(
  min: number,
  max: number,
  source: RandomByteSource,
): number {
  const span = BigInt(max) - BigInt(min) + 1n;
  return min + Number(uniformBelow(span, source));
}

/**
 * Draw `quantity` distinct values with a virtual Fisher–Yates shuffle.
 * `swaps` holds only positions that have changed, so memory is O(quantity)
 * even when the range contains trillions of values.
 */
function drawUnique(
  min: number,
  max: number,
  quantity: number,
  source: RandomByteSource,
): number[] {
  const span = BigInt(max) - BigInt(min) + 1n;
  const swaps = new Map<bigint, bigint>();
  const at = (position: bigint): bigint => swaps.get(position) ?? position;
  const values: number[] = [];

  for (let index = 0; index < quantity; index += 1) {
    const start = BigInt(index);
    const target = start + uniformBelow(span - start, source);
    const startValue = at(start);
    const targetValue = at(target);
    if (startValue !== targetValue) {
      swaps.set(start, targetValue);
      swaps.set(target, startValue);
    }
    /* After the swap, position `start` holds the sampled value. */
    values.push(min + Number(targetValue));
  }

  return values;
}

/** Generate random integers; returns no values when anything is invalid. */
export function generateRandomNumbers(
  options: RandomNumberOptions,
  source: RandomByteSource | undefined = defaultSource(),
): RandomGenerationResult {
  const validation = validateRandomOptions(options);
  if (!validation.ok) return validation;

  if (!randomSourceAvailable(source)) {
    return { ok: false, issue: "randomSource" };
  }
  const usableSource = source as RandomByteSource;

  try {
    const values = options.unique
      ? drawUnique(options.min, options.max, options.quantity, usableSource)
      : Array.from({ length: options.quantity }, () =>
          drawInRange(options.min, options.max, usableSource),
        );
    return { ok: true, values };
  } catch (error) {
    if (error instanceof RandomSourceError) {
      return { ok: false, issue: "randomSource" };
    }
    throw error;
  }
}

/** Copy the values in ascending numeric order; the input is left untouched. */
export function sortAscending(values: readonly number[]): number[] {
  return [...values].sort((a, b) => a - b);
}
