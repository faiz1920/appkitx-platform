/*
 * Cryptographically random password generation.
 *
 * Policy:
 * - Values come only from `crypto.getRandomValues()`. There is no
 *   Math.random() fallback; without Web Crypto the caller gets a typed error
 *   and the UI disables generation instead of producing weaker secrets.
 * - Each character is picked with rejection sampling over one random byte.
 *   Every pool is smaller than 256, and bytes at or above the largest
 *   multiple of the pool size are discarded, so the modulo has no bias.
 * - When every enabled character set fits inside the requested length (the
 *   minimum length is 8 and there are at most four sets), one character is
 *   drawn from each selected set and the remaining positions come from the
 *   combined pool. The array is then shuffled with a crypto-random
 *   Fisher-Yates pass, so every selected set is guaranteed to be present
 *   without weakening the shuffle.
 * - Entropy is estimated as `length * log2(poolSize)`. The guarantee above
 *   changes the exact distribution slightly, so the value is labeled as an
 *   estimate and never as a guarantee of safety.
 * - An injected byte source keeps the module deterministic in tests. The UI
 *   never exposes that seam.
 */

export const PASSWORD_MIN_LENGTH = 8;
export const PASSWORD_MAX_LENGTH = 64;
export const PASSWORD_DEFAULT_LENGTH = 16;

export const PASSWORD_CHARSETS = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?",
} as const;

export const PASSWORD_AMBIGUOUS_CHARACTERS = "0O1lI";

/** Rejection attempts allowed for one character draw before failing. */
const MAX_DRAW_ATTEMPTS = 1024;

export type PasswordStrength = "weak" | "fair" | "strong" | "veryStrong";

export interface PasswordCharsetOptions {
  lowercase: boolean;
  uppercase: boolean;
  numbers: boolean;
  symbols: boolean;
}

export interface PasswordOptions extends PasswordCharsetOptions {
  length: number;
  excludeAmbiguous: boolean;
}

export const PASSWORD_DEFAULT_OPTIONS: Readonly<PasswordOptions> = {
  length: PASSWORD_DEFAULT_LENGTH,
  lowercase: true,
  uppercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

/** Minimal surface of Web Crypto used here. */
export interface PasswordRandomSource {
  getRandomValues?: (array: Uint8Array) => Uint8Array;
}

export type PasswordLengthIssue = "empty" | "invalid" | "range";
export type PasswordLengthResult =
  { ok: true; value: number } | { ok: false; issue: PasswordLengthIssue };

export type PasswordOptionsIssue = "lengthInvalid" | "noCharsets";
export type PasswordOptionsResult =
  { ok: true; poolSize: number } | { ok: false; issue: PasswordOptionsIssue };

export interface GeneratedPassword {
  password: string;
  length: number;
  poolSize: number;
  entropyBits: number;
  strength: PasswordStrength;
}

/** Raised when Web Crypto is missing or a draw cannot complete. */
export class PasswordCryptoUnavailableError extends Error {
  constructor(cause?: unknown) {
    super("Web Crypto is unavailable.");
    this.name = "PasswordCryptoUnavailableError";
    this.cause = cause;
  }
}

function defaultSource(): PasswordRandomSource | undefined {
  if (typeof globalThis.crypto === "undefined") return undefined;
  return globalThis.crypto as unknown as PasswordRandomSource;
}

/** True when the platform can supply random bytes without a weaker fallback. */
export function passwordCryptoAvailable(
  source: PasswordRandomSource | undefined = defaultSource(),
): boolean {
  return typeof source?.getRandomValues === "function";
}

export function isValidPasswordLength(value: number): boolean {
  return (
    Number.isInteger(value) &&
    value >= PASSWORD_MIN_LENGTH &&
    value <= PASSWORD_MAX_LENGTH
  );
}

/** Parse the length field without accepting fractions or exponents. */
export function parsePasswordLength(raw: string): PasswordLengthResult {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: false, issue: "empty" };
  if (!/^[0-9]+$/.test(trimmed)) return { ok: false, issue: "invalid" };

  const value = Number(trimmed);
  if (!isValidPasswordLength(value)) return { ok: false, issue: "range" };
  return { ok: true, value };
}

function enabledSets(options: PasswordCharsetOptions): string[] {
  const sets: string[] = [];
  if (options.lowercase) sets.push(PASSWORD_CHARSETS.lowercase);
  if (options.uppercase) sets.push(PASSWORD_CHARSETS.uppercase);
  if (options.numbers) sets.push(PASSWORD_CHARSETS.numbers);
  if (options.symbols) sets.push(PASSWORD_CHARSETS.symbols);
  return sets;
}

function filterAmbiguous(
  characters: string,
  excludeAmbiguous: boolean,
): string {
  if (!excludeAmbiguous) return characters;
  return [...characters]
    .filter((character) => !PASSWORD_AMBIGUOUS_CHARACTERS.includes(character))
    .join("");
}

function buildPools(options: PasswordOptions): string[] {
  return enabledSets(options).map((characters) =>
    filterAmbiguous(characters, options.excludeAmbiguous),
  );
}

/** Validate length and character selection before any random bytes are drawn. */
export function validatePasswordOptions(
  options: PasswordOptions,
): PasswordOptionsResult {
  if (!isValidPasswordLength(options.length)) {
    return { ok: false, issue: "lengthInvalid" };
  }
  const pools = buildPools(options);
  if (pools.length === 0) {
    return { ok: false, issue: "noCharsets" };
  }
  const poolSize = pools.reduce((total, pool) => total + pool.length, 0);
  return { ok: true, poolSize };
}

/** Estimated entropy in bits for a uniform draw from the selected pool. */
export function estimatePasswordEntropy(
  length: number,
  poolSize: number,
): number {
  if (length <= 0 || poolSize <= 0) return 0;
  return length * Math.log2(poolSize);
}

/** Map estimated entropy to a coarse strength label. */
export function passwordStrength(entropyBits: number): PasswordStrength {
  if (!Number.isFinite(entropyBits) || entropyBits < 40) return "weak";
  if (entropyBits < 60) return "fair";
  if (entropyBits < 80) return "strong";
  return "veryStrong";
}

function drawByte(source: PasswordRandomSource): number {
  const bytes = new Uint8Array(1);
  try {
    source.getRandomValues?.(bytes);
  } catch (error) {
    throw new PasswordCryptoUnavailableError(error);
  }
  return bytes[0] ?? 0;
}

/** Unbiased integer in [0, bound) from one byte with rejection sampling. */
function randomIndex(bound: number, source: PasswordRandomSource): number {
  if (!Number.isInteger(bound) || bound < 1 || bound > 256) {
    throw new RangeError("Random bound must be an integer from 1 to 256.");
  }
  const limit = 256 - (256 % bound);
  for (let attempt = 0; attempt < MAX_DRAW_ATTEMPTS; attempt += 1) {
    const byte = drawByte(source);
    if (byte < limit) return byte % bound;
  }
  throw new PasswordCryptoUnavailableError("Too many rejected draws.");
}

function pick(characters: string, source: PasswordRandomSource): string {
  const index = randomIndex(characters.length, source);
  return characters[index] ?? "";
}

/**
 * Generate one password from the selected character sets.
 * Invalid options throw RangeError; a missing or failing random source throws
 * PasswordCryptoUnavailableError.
 */
export function generatePassword(
  options: PasswordOptions,
  source: PasswordRandomSource | undefined = defaultSource(),
): GeneratedPassword {
  const validation = validatePasswordOptions(options);
  if (!validation.ok) {
    throw new RangeError(
      validation.issue === "lengthInvalid"
        ? `Password length must be an integer from ${PASSWORD_MIN_LENGTH} to ${PASSWORD_MAX_LENGTH}.`
        : "Select at least one character set.",
    );
  }
  if (!passwordCryptoAvailable(source)) {
    throw new PasswordCryptoUnavailableError();
  }
  const usableSource = source as PasswordRandomSource;
  const pools = buildPools(options);
  const pool = pools.join("");

  const characters: string[] = pools.map((set) => pick(set, usableSource));
  while (characters.length < options.length) {
    characters.push(pick(pool, usableSource));
  }

  /* Crypto-random Fisher-Yates shuffle keeps the guaranteed-set draw unbiased. */
  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swap = randomIndex(index + 1, usableSource);
    const current = characters[index] ?? "";
    characters[index] = characters[swap] ?? "";
    characters[swap] = current;
  }

  const entropyBits = estimatePasswordEntropy(options.length, pool.length);
  return {
    password: characters.join(""),
    length: options.length,
    poolSize: pool.length,
    entropyBits,
    strength: passwordStrength(entropyBits),
  };
}
