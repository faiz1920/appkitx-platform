/*
 * Tip arithmetic and party-size parsing.
 *
 * Contract:
 * - `tipAmount = billAmount × tipPercentage / 100`
 * - `totalAmount = billAmount + tipAmount`
 * - `perPerson = totalAmount / numberOfPeople`
 * - Full precision is kept internally. Only `formatTipAmount` rounds, and it
 *   always shows two decimal places in the page's locale.
 * - The bill may be zero; the tip percentage may be zero or fractional. The
 *   party size must be a safe integer of at least one.
 * - Non-finite inputs or results (for example a bill so large that the tip
 *   overflows) return null instead of NaN or Infinity.
 * - There is no currency selection. Amounts are plain numbers in whatever
 *   currency the bill is written in, so arithmetic never depends on locale.
 *
 * Display rounding:
 * - Each value is formatted from the unrounded result, so the tip and total
 *   are not accumulated from previously rounded parts.
 * - The displayed per-person share is rounded to two decimals. Multiplying a
 *   displayed share back by the party size can therefore differ from the
 *   displayed total by one cent; this is explained next to the result.
 */

export const TIP_PRESETS = [10, 15, 18, 20, 25] as const;

/** Initial tip shown in the form. */
export const TIP_DEFAULT_PERCENT = 15;
export const TIP_DEFAULT_PEOPLE = 1;

export interface TipResult {
  tipAmount: number;
  totalAmount: number;
  perPerson: number;
}

export type PeopleInputIssue =
  "empty" | "invalid" | "fractional" | "range" | "tooLarge";

export type PeopleInputResult =
  { ok: true; value: number } | { ok: false; issue: PeopleInputIssue };

/**
 * Parse a party size. Only whole digits are accepted: "3.0" is fractional
 * input even though its numeric value is an integer, so the user is asked to
 * correct it instead of having it silently rewritten.
 */
export function parsePeopleInput(raw: string): PeopleInputResult {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: false, issue: "empty" };

  if (!/^[0-9]+$/.test(trimmed)) {
    if (/^-?[0-9]*[.,][0-9]+$/.test(trimmed)) {
      return { ok: false, issue: "fractional" };
    }
    return { ok: false, issue: "invalid" };
  }

  const value = Number(trimmed);
  if (!Number.isFinite(value) || !Number.isSafeInteger(value)) {
    return { ok: false, issue: "tooLarge" };
  }
  if (value < 1) return { ok: false, issue: "range" };
  return { ok: true, value };
}

/** Calculate the tip, total, and per-person share, or null when not finite. */
export function calculateTip(
  billAmount: number,
  tipPercentage: number,
  people: number,
): TipResult | null {
  if (!Number.isFinite(billAmount) || billAmount < 0) return null;
  if (!Number.isFinite(tipPercentage) || tipPercentage < 0) return null;
  if (!Number.isSafeInteger(people) || people < 1) return null;

  const tipAmount = (billAmount * tipPercentage) / 100;
  const totalAmount = billAmount + tipAmount;
  const perPerson = totalAmount / people;

  if (
    !Number.isFinite(tipAmount) ||
    !Number.isFinite(totalAmount) ||
    !Number.isFinite(perPerson)
  ) {
    return null;
  }

  return { tipAmount, totalAmount, perPerson };
}

/** Format a monetary amount with exactly two decimals in the page locale. */
export function formatTipAmount(value: number, intlLocale = "en-US"): string {
  const safe = value === 0 ? 0 : value;
  return safe.toLocaleString(intlLocale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Format the tip rate for a label; up to two decimals, no forced zeros. */
export function formatTipPercent(value: number, intlLocale = "en-US"): string {
  const safe = value === 0 ? 0 : value;
  return safe.toLocaleString(intlLocale, {
    maximumFractionDigits: 2,
  });
}
