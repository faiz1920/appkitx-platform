import { describe, expect, it } from "vitest";
import {
  estimatePasswordEntropy,
  generatePassword,
  isValidPasswordLength,
  parsePasswordLength,
  passwordCryptoAvailable,
  passwordStrength,
  PASSWORD_AMBIGUOUS_CHARACTERS,
  PASSWORD_CHARSETS,
  PASSWORD_DEFAULT_LENGTH,
  PASSWORD_DEFAULT_OPTIONS,
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
  PasswordCryptoUnavailableError,
  validatePasswordOptions,
  type PasswordOptions,
  type PasswordRandomSource,
} from "../src/lib/password";

/*
 * Password generator contract: Web Crypto only (no Math.random fallback),
 * unbiased byte rejection sampling, one character from every enabled set,
 * exact character pools and ambiguous-character filtering, length validation,
 * and entropy/strength labels that match the selected pool.
 */

const bytesSource = (
  values: readonly number[],
): PasswordRandomSource & { calls: () => number } => {
  let index = 0;
  let calls = 0;
  return {
    getRandomValues: (array) => {
      calls += 1;
      for (let i = 0; i < array.length; i += 1) {
        array[i] = values[index % values.length] ?? 0;
        index += 1;
      }
      return array;
    },
    calls: () => calls,
  };
};

const options = (
  overrides: Partial<PasswordOptions> = {},
): PasswordOptions => ({
  length: PASSWORD_DEFAULT_LENGTH,
  lowercase: true,
  uppercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
  ...overrides,
});

const ALLOWED_DEFAULT = /^[A-Za-z0-9!@#$%^&*()\-_=+\[\]{};:,.<>?]+$/;
const HAS_LOWER = /[a-z]/;
const HAS_UPPER = /[A-Z]/;
const HAS_NUMBER = /[0-9]/;
const HAS_SYMBOL = /[!@#$%^&*()\-_=+\[\]{};:,.<>?]/;
const AMBIGUOUS = new RegExp(`[${PASSWORD_AMBIGUOUS_CHARACTERS}]`);

describe("password constants and character pools", () => {
  it("keeps the default length inside the accepted range", () => {
    expect(PASSWORD_MIN_LENGTH).toBe(8);
    expect(PASSWORD_MAX_LENGTH).toBe(64);
    expect(PASSWORD_DEFAULT_LENGTH).toBe(16);
    expect(isValidPasswordLength(PASSWORD_DEFAULT_LENGTH)).toBe(true);
    expect(isValidPasswordLength(7)).toBe(false);
    expect(isValidPasswordLength(65)).toBe(false);
    expect(isValidPasswordLength(8.5)).toBe(false);
  });

  it("defines the four pools with the expected sizes", () => {
    expect(PASSWORD_CHARSETS.lowercase).toHaveLength(26);
    expect(PASSWORD_CHARSETS.uppercase).toHaveLength(26);
    expect(PASSWORD_CHARSETS.numbers).toHaveLength(10);
    expect(PASSWORD_CHARSETS.symbols).toHaveLength(25);
    for (const ambiguous of PASSWORD_AMBIGUOUS_CHARACTERS) {
      expect(PASSWORD_CHARSETS.symbols).not.toContain(ambiguous);
    }
  });
});

describe("parsePasswordLength", () => {
  it("accepts whole numbers from 8 to 64, with surrounding spaces", () => {
    expect(parsePasswordLength("8")).toEqual({ ok: true, value: 8 });
    expect(parsePasswordLength(" 16 ")).toEqual({ ok: true, value: 16 });
    expect(parsePasswordLength("64")).toEqual({ ok: true, value: 64 });
  });

  it("classifies empty, malformed, and out-of-range input", () => {
    expect(parsePasswordLength("  ")).toEqual({
      ok: false,
      issue: "empty",
    });
    for (const raw of ["1.5", "1e2", "-8", "+8", "abc"]) {
      expect(parsePasswordLength(raw), raw).toEqual({
        ok: false,
        issue: "invalid",
      });
    }
    for (const raw of ["0", "7", "65", "999"]) {
      expect(parsePasswordLength(raw), raw).toEqual({
        ok: false,
        issue: "range",
      });
    }
  });
});

describe("validatePasswordOptions", () => {
  it("reports the combined pool size", () => {
    expect(validatePasswordOptions(options())).toEqual({
      ok: true,
      poolSize: 87,
    });
    expect(
      validatePasswordOptions(options({ excludeAmbiguous: true })),
    ).toEqual({ ok: true, poolSize: 82 });
    expect(validatePasswordOptions(options({ symbols: false }))).toEqual({
      ok: true,
      poolSize: 62,
    });
  });

  it("rejects invalid lengths and an empty character selection", () => {
    expect(validatePasswordOptions(options({ length: 7 }))).toEqual({
      ok: false,
      issue: "lengthInvalid",
    });
    expect(validatePasswordOptions(options({ length: 65 }))).toEqual({
      ok: false,
      issue: "lengthInvalid",
    });
    expect(
      validatePasswordOptions(
        options({
          lowercase: false,
          uppercase: false,
          numbers: false,
          symbols: false,
        }),
      ),
    ).toEqual({ ok: false, issue: "noCharsets" });
  });
});

describe("entropy and strength", () => {
  it("estimates entropy from length and pool size", () => {
    expect(estimatePasswordEntropy(16, 2)).toBe(16);
    expect(estimatePasswordEntropy(16, 87)).toBeCloseTo(103.087, 3);
    expect(estimatePasswordEntropy(0, 87)).toBe(0);
    expect(estimatePasswordEntropy(16, 0)).toBe(0);
  });

  it("maps entropy to coarse strength labels at the thresholds", () => {
    expect(passwordStrength(Number.NaN)).toBe("weak");
    expect(passwordStrength(0)).toBe("weak");
    expect(passwordStrength(39.99)).toBe("weak");
    expect(passwordStrength(40)).toBe("fair");
    expect(passwordStrength(59.99)).toBe("fair");
    expect(passwordStrength(60)).toBe("strong");
    expect(passwordStrength(79.99)).toBe("strong");
    expect(passwordStrength(80)).toBe("veryStrong");
  });
});

describe("passwordCryptoAvailable", () => {
  it("requires getRandomValues and never accepts an empty source", () => {
    expect(passwordCryptoAvailable({ getRandomValues: (array) => array })).toBe(
      true,
    );
    expect(passwordCryptoAvailable({})).toBe(false);
    expect(passwordCryptoAvailable({ getRandomValues: undefined })).toBe(false);
  });
});

describe("generatePassword", () => {
  it("generates a default password with all four character sets", () => {
    const result = generatePassword(options());
    expect(result.password).toHaveLength(16);
    expect(result.length).toBe(16);
    expect(result.poolSize).toBe(87);
    expect(result.entropyBits).toBeCloseTo(103.087, 3);
    expect(result.strength).toBe("veryStrong");
    expect(result.password).toMatch(ALLOWED_DEFAULT);
    expect(result.password).toMatch(HAS_LOWER);
    expect(result.password).toMatch(HAS_UPPER);
    expect(result.password).toMatch(HAS_NUMBER);
    expect(result.password).toMatch(HAS_SYMBOL);
  });

  it("includes at least one character from every enabled set across lengths", () => {
    for (const length of [8, 9, 16, 32, 64]) {
      for (let sample = 0; sample < 20; sample += 1) {
        const result = generatePassword(options({ length }));
        expect(result.password, `length ${length}`).toHaveLength(length);
        expect(result.password).toMatch(ALLOWED_DEFAULT);
        expect(result.password).toMatch(HAS_LOWER);
        expect(result.password).toMatch(HAS_UPPER);
        expect(result.password).toMatch(HAS_NUMBER);
        expect(result.password).toMatch(HAS_SYMBOL);
      }
    }
  });

  it("honours each character-set switch and excludes spaces", () => {
    const lower = generatePassword(
      options({
        length: 8,
        uppercase: false,
        numbers: false,
        symbols: false,
      }),
    );
    expect(lower.password).toMatch(/^[a-z]{8}$/);

    const digits = generatePassword(
      options({
        length: 12,
        lowercase: false,
        uppercase: false,
        symbols: false,
      }),
    );
    expect(digits.password).toMatch(/^[0-9]{12}$/);

    const symbols = generatePassword(
      options({
        length: 16,
        lowercase: false,
        uppercase: false,
        numbers: false,
      }),
    );
    expect(symbols.password).toMatch(/^[!@#$%^&*()\-_=+\[\]{};:,.<>?]{16}$/);

    const upper = generatePassword(
      options({
        length: 10,
        lowercase: false,
        numbers: false,
        symbols: false,
      }),
    );
    expect(upper.password).toMatch(/^[A-Z]{10}$/);
  });

  it("removes the ambiguous characters when requested", () => {
    for (const length of [8, 16, 64]) {
      for (let sample = 0; sample < 20; sample += 1) {
        const result = generatePassword(
          options({ length, excludeAmbiguous: true }),
        );
        expect(result.password, `length ${length}`).not.toMatch(AMBIGUOUS);
        expect(result.poolSize).toBe(82);
        expect(result.password).toMatch(ALLOWED_DEFAULT);
      }
    }
  });

  it("rejects biased bytes with rejection sampling", () => {
    /*
     * Lowercase only: the byte limit is 234 (256 - 22). Byte 235 would map
     * to "b" under a plain modulo; rejection must discard it and draw 0,
     * then the remaining zeros shuffle only the first guaranteed character.
     */
    const source = bytesSource([235, 0]);
    const result = generatePassword(
      options({
        length: 8,
        uppercase: false,
        numbers: false,
        symbols: false,
      }),
      source,
    );
    expect(result.password).toBe("aaaaaaaa");
    expect(source.calls()).toBeGreaterThan(1);
  });

  it("draws deterministically from an injected byte source", () => {
    const source = bytesSource([0]);
    const result = generatePassword(options({ length: 8 }), source);
    expect(result.password).toHaveLength(8);
    for (const character of result.password) {
      expect(
        Object.values(PASSWORD_CHARSETS).some((pool) =>
          pool.includes(character),
        ),
      ).toBe(true);
    }
    expect(result.password).toMatch(HAS_LOWER);
    expect(result.password).toMatch(HAS_UPPER);
    expect(result.password).toMatch(HAS_NUMBER);
    expect(result.password).toMatch(HAS_SYMBOL);
  });

  it("never calls Math.random", () => {
    const original = Math.random;
    let calls = 0;
    Math.random = () => {
      calls += 1;
      return 0;
    };
    try {
      generatePassword(options());
    } finally {
      Math.random = original;
    }
    expect(calls).toBe(0);
  });

  it("throws typed errors for invalid options, missing crypto, and broken bytes", () => {
    expect(() => generatePassword(options({ length: 7 }))).toThrow(RangeError);
    expect(() =>
      generatePassword(
        options({
          lowercase: false,
          uppercase: false,
          numbers: false,
          symbols: false,
        }),
      ),
    ).toThrow(RangeError);
    expect(() => generatePassword(options(), {})).toThrow(
      PasswordCryptoUnavailableError,
    );
    expect(() =>
      generatePassword(options(), {
        getRandomValues: () => {
          throw new Error("denied");
        },
      }),
    ).toThrow(PasswordCryptoUnavailableError);
    expect(() =>
      generatePassword(
        options({
          length: 8,
          uppercase: false,
          numbers: false,
          symbols: false,
        }),
        bytesSource([255]),
      ),
    ).toThrow(PasswordCryptoUnavailableError);
  });

  it("keeps the default options object immutable at runtime", () => {
    expect(PASSWORD_DEFAULT_OPTIONS).toEqual({
      length: 16,
      lowercase: true,
      uppercase: true,
      numbers: true,
      symbols: true,
      excludeAmbiguous: false,
    });
  });
});
