/*
 * Shared image-tool rules: accepted inputs, dimension math, filenames, and
 * display formatting. Pure and locale-aware only where formatting needs it.
 *
 * Browser decoding/encoding lives in src/lib/image-browser.ts.
 */

export const IMAGE_INPUT_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export type ImageInputMimeType = (typeof IMAGE_INPUT_MIME_TYPES)[number];

export const IMAGE_OUTPUT_FORMATS = ["jpeg", "png", "webp"] as const;
export type ImageOutputFormat = (typeof IMAGE_OUTPUT_FORMATS)[number];

export const IMAGE_MIME_BY_FORMAT: Record<ImageOutputFormat, string> = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export const IMAGE_EXTENSION_BY_FORMAT: Record<ImageOutputFormat, string> = {
  jpeg: "jpg",
  png: "png",
  webp: "webp",
};

export const IMAGE_MAX_FILE_BYTES = 25 * 1024 * 1024;
export const IMAGE_MAX_PIXELS = 40_000_000;
export const IMAGE_MAX_DIMENSION = 12_000;

export const IMAGE_QUALITY_MIN = 10;
export const IMAGE_QUALITY_MAX = 100;
export const IMAGE_QUALITY_STEP = 5;
export const IMAGE_QUALITY_DEFAULT = 80;

export const IMAGE_COMPRESSOR_DEFAULT_FORMAT: ImageOutputFormat = "webp";

export type ImageFileIssue = "missing" | "type" | "tooLarge";

/** Validate the file metadata before decoding any pixels. */
export function validateImageFile(
  file: Pick<File, "type" | "size"> | null,
): ImageFileIssue | null {
  if (file === null) return "missing";
  if (!(IMAGE_INPUT_MIME_TYPES as readonly string[]).includes(file.type)) {
    return "type";
  }
  if (!Number.isFinite(file.size) || file.size <= 0) return "missing";
  if (file.size > IMAGE_MAX_FILE_BYTES) return "tooLarge";
  return null;
}

export function imageFormatFromMime(mime: string): ImageOutputFormat | null {
  for (const format of IMAGE_OUTPUT_FORMATS) {
    if (IMAGE_MIME_BY_FORMAT[format] === mime) return format;
  }
  return null;
}

export function isWithinPixelLimit(width: number, height: number): boolean {
  return (
    Number.isSafeInteger(width) &&
    Number.isSafeInteger(height) &&
    width > 0 &&
    height > 0 &&
    width <= IMAGE_MAX_DIMENSION &&
    height <= IMAGE_MAX_DIMENSION &&
    width * height <= IMAGE_MAX_PIXELS
  );
}

export type DimensionIssue = "empty" | "invalid" | "range";

export type DimensionResult =
  { ok: true; value: number } | { ok: false; issue: DimensionIssue };

/** Parse a positive whole-pixel dimension between 1 and IMAGE_MAX_DIMENSION. */
export function parseDimensionInput(raw: string): DimensionResult {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: false, issue: "empty" };
  if (!/^[0-9]+$/.test(trimmed)) return { ok: false, issue: "invalid" };
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value)) return { ok: false, issue: "range" };
  if (value < 1 || value > IMAGE_MAX_DIMENSION) {
    return { ok: false, issue: "range" };
  }
  return { ok: true, value };
}

/** The matching dimension when one side changes with the ratio locked. */
export function linkedDimension(
  originalWidth: number,
  originalHeight: number,
  changed: "width" | "height",
  value: number,
): number {
  if (
    !Number.isFinite(originalWidth) ||
    !Number.isFinite(originalHeight) ||
    originalWidth <= 0 ||
    originalHeight <= 0 ||
    !Number.isFinite(value) ||
    value <= 0
  ) {
    return 1;
  }
  const ratio =
    changed === "width"
      ? originalHeight / originalWidth
      : originalWidth / originalHeight;
  return Math.min(IMAGE_MAX_DIMENSION, Math.max(1, Math.round(value * ratio)));
}

/** Fit dimensions inside a preview box without changing the aspect ratio. */
export function fitWithin(
  width: number,
  height: number,
  maxWidth: number,
  maxHeight: number,
): { width: number; height: number } {
  if (width <= 0 || height <= 0 || maxWidth <= 0 || maxHeight <= 0) {
    return { width: 1, height: 1 };
  }
  const scale = Math.min(1, maxWidth / width, maxHeight / height);
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export function qualityFraction(percent: number): number {
  const clamped = Math.min(
    IMAGE_QUALITY_MAX,
    Math.max(
      IMAGE_QUALITY_MIN,
      Number.isFinite(percent) ? percent : IMAGE_QUALITY_DEFAULT,
    ),
  );
  return clamped / 100;
}

/** PNG ignores the canvas quality argument; JPEG/WebP use a 0–1 value. */
export function effectiveQuality(
  format: ImageOutputFormat,
  percent: number,
): number | undefined {
  return format === "png" ? undefined : qualityFraction(percent);
}

export function formatBytes(bytes: number, intlLocale = "en-US"): string {
  const safe = Number.isFinite(bytes) && bytes > 0 ? bytes : 0;
  if (safe < 1024) {
    return `${Math.round(safe).toLocaleString(intlLocale)} B`;
  }
  if (safe < 1024 * 1024) {
    return `${(safe / 1024).toLocaleString(intlLocale, {
      maximumFractionDigits: 1,
    })} KB`;
  }
  return `${(safe / (1024 * 1024)).toLocaleString(intlLocale, {
    maximumFractionDigits: 1,
  })} MB`;
}

export function formatDimensions(
  width: number,
  height: number,
  intlLocale = "en-US",
): string {
  return `${width.toLocaleString(intlLocale)} × ${height.toLocaleString(intlLocale)}`;
}

export interface SizeChange {
  direction: "smaller" | "larger" | "same";
  percent: number;
}

/** Compare output size with original size; percent is rounded to whole numbers. */
export function sizeChange(
  originalBytes: number,
  outputBytes: number,
): SizeChange {
  if (!(originalBytes > 0) || !(outputBytes >= 0)) {
    return { direction: "same", percent: 0 };
  }
  if (outputBytes === originalBytes) {
    return { direction: "same", percent: 0 };
  }
  const percent = Math.round(
    (Math.abs(originalBytes - outputBytes) / originalBytes) * 100,
  );
  return {
    direction: outputBytes < originalBytes ? "smaller" : "larger",
    percent,
  };
}

/** Build a safe download filename from the input name, suffix, and format. */
export function outputFilename(
  originalName: string,
  suffix: string,
  format: ImageOutputFormat,
): string {
  const withoutExtension = originalName.replace(/\.[^./\\]*$/, "");
  const cleaned = withoutExtension
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "-")
    .trim();
  const base =
    cleaned === "" || cleaned === "." || cleaned === ".." ? "image" : cleaned;
  return `${base}${suffix}.${IMAGE_EXTENSION_BY_FORMAT[format]}`;
}
