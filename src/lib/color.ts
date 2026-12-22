/*
 * Shared color parsing, conversion, WCAG contrast, and color-vision simulation.
 *
 * All functions are pure and locale-free. Display strings returned by the
 * format* helpers use CSS syntax (dot decimals, commas in functional notation)
 * because they are meant to be pasted into CSS. Only the contrast ratio
 * formatter accepts an Intl locale.
 *
 * Color-vision simulation applies the Machado et al. (2009) full-severity
 * matrices in linear sRGB; achromatopsia uses linear-sRGB luminance. These are
 * approximate design checks, not a medical test.
 */

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface RgbaColor extends RgbColor {
  a: number;
}

export interface HslColor {
  h: number;
  s: number;
  l: number;
}

export type ColorInputIssue = "empty" | "invalid" | "range";

export type ColorInputResult =
  { ok: true; value: RgbaColor } | { ok: false; issue: ColorInputIssue };

export const CONTRAST_DEFAULT_FOREGROUND = "#0f172a";
export const CONTRAST_DEFAULT_BACKGROUND = "#ffffff";
export const COLOR_CONVERTER_DEFAULT = "#0f766e";

export const WCAG_AA_NORMAL_TEXT = 4.5;
export const WCAG_AAA_NORMAL_TEXT = 7;
export const WCAG_AA_LARGE_TEXT = 3;
export const WCAG_AAA_LARGE_TEXT = 4.5;
export const WCAG_AA_NON_TEXT = 3;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/**
 * Parse a three- or six-digit hex color, with or without a leading #.
 * Returns null for unsupported formats. Shared with the QR contrast warning.
 */
export function parseHexColor(value: string): RgbColor | null {
  const hex = value.trim().replace(/^#/, "");

  if (/^[0-9a-f]{3}$/i.test(hex)) {
    return {
      r: Number.parseInt(hex[0] + hex[0], 16),
      g: Number.parseInt(hex[1] + hex[1], 16),
      b: Number.parseInt(hex[2] + hex[2], 16),
    };
  }

  if (/^[0-9a-f]{6}$/i.test(hex)) {
    return {
      r: Number.parseInt(hex.slice(0, 2), 16),
      g: Number.parseInt(hex.slice(2, 4), 16),
      b: Number.parseInt(hex.slice(4, 6), 16),
    };
  }

  return null;
}

function parseAlphaToken(token: string): number | null {
  const trimmed = token.trim();
  if (trimmed === "") return null;
  if (trimmed.endsWith("%")) {
    const value = Number(trimmed.slice(0, -1).trim());
    if (!Number.isFinite(value)) return null;
    if (value < 0 || value > 100) return Number.NaN;
    return value / 100;
  }
  const value = Number(trimmed);
  return Number.isFinite(value) ? value : null;
}

function parseNumber(token: string): number | null {
  if (token.trim() === "") return null;
  const value = Number(token);
  return Number.isFinite(value) ? value : null;
}

function parsePercent(token: string): number | null {
  const trimmed = token.trim();
  const withoutPercent = trimmed.endsWith("%") ? trimmed.slice(0, -1) : trimmed;
  return parseNumber(withoutPercent);
}

function splitFunctionArguments(body: string): {
  components: string[];
  alpha?: string;
} | null {
  if (body.trim() === "") return null;

  if (body.includes(",")) {
    const parts = body.split(",").map((part) => part.trim());
    if (parts.length !== 3 && parts.length !== 4) return null;
    if (parts.some((part) => part === "")) return null;
    return { components: parts.slice(0, 3), alpha: parts[3] };
  }

  const slashParts = body.split("/").map((part) => part.trim());
  if (slashParts.length > 2) return null;
  const components = slashParts[0]?.split(/\s+/).filter(Boolean) ?? [];
  if (components.length !== 3) return null;
  if (slashParts.length === 2) {
    if (!slashParts[1]) return null;
    return { components, alpha: slashParts[1] };
  }
  return { components };
}

/**
 * Parse user-pasted CSS color input:
 * - hex: #rgb, #rgba, #rrggbb, #rrggbbaa (leading # optional)
 * - rgb()/rgba(): comma or space-separated numbers 0–255, optional alpha
 * - hsl()/hsla(): hue in degrees (optional deg), saturation/lightness 0–100%,
 *   optional alpha
 * - alpha: 0–1 or 0–100%
 * Channel values are rounded to the nearest 8-bit integer.
 */
export function parseColorInput(raw: string): ColorInputResult {
  const input = raw.trim();
  if (input === "") return { ok: false, issue: "empty" };

  const hex = input.replace(/^#/, "");
  if (/^[0-9a-f]+$/i.test(hex)) {
    if (![3, 4, 6, 8].includes(hex.length)) {
      return { ok: false, issue: "invalid" };
    }
    const expanded =
      hex.length <= 4 ? [...hex].map((char) => char + char).join("") : hex;
    const r = Number.parseInt(expanded.slice(0, 2), 16);
    const g = Number.parseInt(expanded.slice(2, 4), 16);
    const b = Number.parseInt(expanded.slice(4, 6), 16);
    const a =
      expanded.length === 8
        ? Number.parseInt(expanded.slice(6, 8), 16) / 255
        : 1;
    return { ok: true, value: { r, g, b, a } };
  }

  const fn = input.match(/^([a-z]+)\((.*)\)$/i);
  if (!fn) return { ok: false, issue: "invalid" };
  const name = fn[1]?.toLowerCase();
  if (name !== "rgb" && name !== "rgba" && name !== "hsl" && name !== "hsla") {
    return { ok: false, issue: "invalid" };
  }
  const body = fn[2] ?? "";
  const args = splitFunctionArguments(body);
  if (!args) return { ok: false, issue: "invalid" };

  let alpha = 1;
  if (args.alpha !== undefined) {
    const parsedAlpha = parseAlphaToken(args.alpha);
    if (parsedAlpha === null) return { ok: false, issue: "invalid" };
    if (Number.isNaN(parsedAlpha) || parsedAlpha < 0 || parsedAlpha > 1) {
      return { ok: false, issue: "range" };
    }
    alpha = parsedAlpha;
  }

  if (name === "rgb" || name === "rgba") {
    let rangeIssue = false;
    const channels = args.components.map((token) => {
      const value = parseNumber(token);
      if (value === null) return null;
      if (value < 0 || value > 255) {
        rangeIssue = true;
        return null;
      }
      return Math.round(value);
    });
    if (rangeIssue) return { ok: false, issue: "range" };
    if (channels.some((value) => value === null)) {
      return { ok: false, issue: "invalid" };
    }
    const [r, g, b] = channels as [number, number, number];
    return { ok: true, value: { r, g, b, a: alpha } };
  }

  let rangeIssue = false;
  const hueToken = args.components[0] ?? "";
  const hueText = hueToken.replace(/deg$/i, "");
  const hue = parseNumber(hueText);
  if (hue === null) return { ok: false, issue: "invalid" };
  const saturation = parsePercent(args.components[1] ?? "");
  const lightness = parsePercent(args.components[2] ?? "");
  if (saturation === null || lightness === null) {
    return { ok: false, issue: "invalid" };
  }
  if (saturation < 0 || saturation > 100) rangeIssue = true;
  if (lightness < 0 || lightness > 100) rangeIssue = true;
  if (rangeIssue) return { ok: false, issue: "range" };

  const rgb = hslToRgb(hue, saturation, lightness);
  return { ok: true, value: { ...rgb, a: alpha } };
}

function normalizeHue(h: number): number {
  const wrapped = h % 360;
  return wrapped < 0 ? wrapped + 360 : wrapped;
}

function channelToHex(value: number): string {
  return clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0");
}

function formatAlpha(alpha: number): string {
  return String(Number(clamp(alpha, 0, 1).toFixed(3)));
}

function formatNumber(value: number, maximumFractionDigits = 2): string {
  const rounded = Number(value.toFixed(maximumFractionDigits));
  return String(Object.is(rounded, -0) ? 0 : rounded);
}

/** CSS hex string: #RRGGBB, or #RRGGBBAA when alpha is below 1. */
export function formatHex(color: RgbaColor): string {
  const base =
    `#${channelToHex(color.r)}${channelToHex(color.g)}${channelToHex(color.b)}`.toUpperCase();
  return color.a < 1 ? `${base}${channelToHex(color.a * 255)}` : base;
}

/** CSS rgb()/rgba() string. */
export function formatRgb(color: RgbaColor): string {
  const channels = `${Math.round(color.r)}, ${Math.round(color.g)}, ${Math.round(color.b)}`;
  return color.a < 1
    ? `rgba(${channels}, ${formatAlpha(color.a)})`
    : `rgb(${channels})`;
}

/** Convert RGB (0–255 channels) to HSL (hue 0–360, s/l 0–100). */
export function rgbToHsl(color: RgbColor): HslColor {
  const r = clamp(color.r, 0, 255) / 255;
  const g = clamp(color.g, 0, 255) / 255;
  const b = clamp(color.b, 0, 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  if (delta === 0) {
    return { h: 0, s: 0, l: l * 100 };
  }

  const s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  let h: number;
  if (max === r) h = (g - b) / delta + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / delta + 2;
  else h = (r - g) / delta + 4;

  return { h: h * 60, s: s * 100, l: l * 100 };
}

/** Convert HSL (hue 0–360, s/l 0–100) to rounded RGB channels. */
export function hslToRgb(h: number, s: number, l: number): RgbColor {
  const hue = normalizeHue(h);
  const saturation = clamp(s, 0, 100) / 100;
  const lightness = clamp(l, 0, 100) / 100;
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const segment = hue / 60;
  const x = chroma * (1 - Math.abs((segment % 2) - 1));
  let rPrime = 0;
  let gPrime = 0;
  let bPrime = 0;

  if (segment < 1) [rPrime, gPrime, bPrime] = [chroma, x, 0];
  else if (segment < 2) [rPrime, gPrime, bPrime] = [x, chroma, 0];
  else if (segment < 3) [rPrime, gPrime, bPrime] = [0, chroma, x];
  else if (segment < 4) [rPrime, gPrime, bPrime] = [0, x, chroma];
  else if (segment < 5) [rPrime, gPrime, bPrime] = [x, 0, chroma];
  else [rPrime, gPrime, bPrime] = [chroma, 0, x];

  const m = lightness - chroma / 2;
  return {
    r: Math.round((rPrime + m) * 255),
    g: Math.round((gPrime + m) * 255),
    b: Math.round((bPrime + m) * 255),
  };
}

/** CSS hsl()/hsla() string with up to two decimals per component. */
export function formatHsl(color: RgbaColor): string {
  const hsl = rgbToHsl(color);
  const h = formatNumber(hsl.h);
  const s = formatNumber(hsl.s);
  const l = formatNumber(hsl.l);
  return color.a < 1
    ? `hsla(${h}, ${s}%, ${l}%, ${formatAlpha(color.a)})`
    : `hsl(${h}, ${s}%, ${l}%)`;
}

function channelLuminance(channel: number): number {
  const normalized = clamp(channel, 0, 255) / 255;
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

/** WCAG 2.2 relative luminance for sRGB channels. */
export function relativeLuminance(color: RgbColor): number {
  return (
    0.2126 * channelLuminance(color.r) +
    0.7152 * channelLuminance(color.g) +
    0.0722 * channelLuminance(color.b)
  );
}

/** WCAG 2.2 contrast ratio for two RGB colors (1–21). */
export function contrastRatioRgb(
  foreground: RgbColor,
  background: RgbColor,
): number {
  const fg = relativeLuminance(foreground);
  const bg = relativeLuminance(background);
  const lighter = Math.max(fg, bg);
  const darker = Math.min(fg, bg);
  return (lighter + 0.05) / (darker + 0.05);
}

/** WCAG contrast ratio from two hex strings, or 0 when either is unparseable. */
export function contrastRatio(foreground: string, background: string): number {
  const fg = parseHexColor(foreground);
  const bg = parseHexColor(background);
  if (!fg || !bg) return 0;
  return contrastRatioRgb(fg, bg);
}

export interface ContrastReport {
  ratio: number;
  normalTextAA: boolean;
  normalTextAAA: boolean;
  largeTextAA: boolean;
  largeTextAAA: boolean;
  nonTextAA: boolean;
}

/** Evaluate a WCAG 2.2 ratio for text, large text, and UI/graphics thresholds. */
export function evaluateContrastRatio(ratio: number): ContrastReport {
  return {
    ratio,
    normalTextAA: ratio >= WCAG_AA_NORMAL_TEXT,
    normalTextAAA: ratio >= WCAG_AAA_NORMAL_TEXT,
    largeTextAA: ratio >= WCAG_AA_LARGE_TEXT,
    largeTextAAA: ratio >= WCAG_AAA_LARGE_TEXT,
    nonTextAA: ratio >= WCAG_AA_NON_TEXT,
  };
}

/** Contrast report for two hex strings, or null when either is invalid. */
export function evaluateContrast(
  foreground: string,
  background: string,
): ContrastReport | null {
  const fg = parseHexColor(foreground);
  const bg = parseHexColor(background);
  if (!fg || !bg) return null;
  return evaluateContrastRatio(contrastRatioRgb(fg, bg));
}

/** Format a contrast ratio with two localized decimals, e.g. "4.54:1". */
export function formatContrastRatio(
  ratio: number,
  intlLocale = "en-US",
): string {
  const value = ratio.toLocaleString(intlLocale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${value}:1`;
}

export const COLOR_VISION_TYPES = [
  "protanopia",
  "deuteranopia",
  "tritanopia",
  "achromatopsia",
] as const;

export type ColorVisionType = (typeof COLOR_VISION_TYPES)[number];

export const COLOR_PALETTE_SLOTS = [
  "primary",
  "secondary",
  "text",
  "background",
] as const;

export type ColorPaletteSlot = (typeof COLOR_PALETTE_SLOTS)[number];

export const SIMULATOR_DEFAULT_PALETTE: Record<ColorPaletteSlot, string> = {
  primary: "#0f766e",
  secondary: "#f59e0b",
  text: "#0f172a",
  background: "#ffffff",
};

/*
 * Full-severity (1.0) color-vision-deficiency matrices from Machado, Oliveira,
 * and Fernandes (2009), applied to linear sRGB channels in row-major order.
 */
const COLOR_VISION_MATRICES: Record<
  Exclude<ColorVisionType, "achromatopsia">,
  readonly [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ]
> = {
  protanopia: [
    0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882,
    -0.048116, 1.051998,
  ],
  deuteranopia: [
    0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182,
    0.04294, 0.968881,
  ],
  tritanopia: [
    1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733,
    0.691367, 0.3039,
  ],
};

function srgbChannelToLinear(value: number): number {
  const normalized = clamp(value, 0, 255) / 255;
  return normalized <= 0.04045
    ? normalized / 12.92
    : ((normalized + 0.055) / 1.055) ** 2.4;
}

function linearChannelToSrgb(value: number): number {
  const clamped = clamp(value, 0, 1);
  const encoded =
    clamped <= 0.0031308
      ? clamped * 12.92
      : 1.055 * clamped ** (1 / 2.4) - 0.055;
  return Math.round(encoded * 255);
}

/** Simulate how an opaque RGB color appears under a color-vision difference. */
export function simulateColorVision(
  color: RgbColor,
  type: ColorVisionType,
): RgbColor {
  const r = srgbChannelToLinear(color.r);
  const g = srgbChannelToLinear(color.g);
  const b = srgbChannelToLinear(color.b);

  if (type === "achromatopsia") {
    const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const channel = linearChannelToSrgb(luminance);
    return { r: channel, g: channel, b: channel };
  }

  const matrix = COLOR_VISION_MATRICES[type];
  const outR = matrix[0] * r + matrix[1] * g + matrix[2] * b;
  const outG = matrix[3] * r + matrix[4] * g + matrix[5] * b;
  const outB = matrix[6] * r + matrix[7] * g + matrix[8] * b;
  return {
    r: linearChannelToSrgb(outR),
    g: linearChannelToSrgb(outG),
    b: linearChannelToSrgb(outB),
  };
}
