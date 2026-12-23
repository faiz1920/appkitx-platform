import { describe, expect, it } from "vitest";
import {
  IMAGE_COMPRESSOR_DEFAULT_FORMAT,
  IMAGE_EXTENSION_BY_FORMAT,
  IMAGE_MAX_DIMENSION,
  IMAGE_MAX_FILE_BYTES,
  IMAGE_MAX_PIXELS,
  IMAGE_MIME_BY_FORMAT,
  IMAGE_OUTPUT_FORMATS,
  IMAGE_QUALITY_DEFAULT,
  effectiveQuality,
  fitWithin,
  formatBytes,
  formatDimensions,
  imageFormatFromMime,
  isWithinPixelLimit,
  linkedDimension,
  outputFilename,
  parseDimensionInput,
  qualityFraction,
  sizeChange,
  validateImageFile,
} from "../src/lib/image-tools";

describe("image file validation", () => {
  it("accepts supported image types at or below 25 MB", () => {
    for (const type of ["image/jpeg", "image/png", "image/webp"]) {
      expect(validateImageFile({ type, size: 1 })).toBeNull();
      expect(
        validateImageFile({ type, size: IMAGE_MAX_FILE_BYTES }),
      ).toBeNull();
    }
  });

  it("rejects missing, unsupported, empty, and oversized files", () => {
    expect(validateImageFile(null)).toBe("missing");
    expect(validateImageFile({ type: "image/png", size: 0 })).toBe("missing");
    expect(validateImageFile({ type: "image/gif", size: 100 })).toBe("type");
    expect(validateImageFile({ type: "text/plain", size: 100 })).toBe("type");
    expect(
      validateImageFile({ type: "image/png", size: IMAGE_MAX_FILE_BYTES + 1 }),
    ).toBe("tooLarge");
  });

  it("maps supported MIME types and keeps output metadata aligned", () => {
    for (const format of IMAGE_OUTPUT_FORMATS) {
      expect(imageFormatFromMime(IMAGE_MIME_BY_FORMAT[format])).toBe(format);
      expect(IMAGE_EXTENSION_BY_FORMAT[format]).toMatch(/^[a-z]+$/);
    }
    expect(imageFormatFromMime("image/gif")).toBeNull();
    expect(imageFormatFromMime("image/jpg")).toBeNull();
    expect(IMAGE_COMPRESSOR_DEFAULT_FORMAT).toBe("webp");
  });
});

describe("dimension parsing and limits", () => {
  it("accepts whole positive dimensions up to the limit", () => {
    expect(parseDimensionInput("1")).toEqual({ ok: true, value: 1 });
    expect(parseDimensionInput(" 800 ")).toEqual({ ok: true, value: 800 });
    expect(parseDimensionInput(String(IMAGE_MAX_DIMENSION))).toEqual({
      ok: true,
      value: IMAGE_MAX_DIMENSION,
    });
  });

  it("reports empty, invalid, and out-of-range dimensions", () => {
    expect(parseDimensionInput("")).toEqual({ ok: false, issue: "empty" });
    expect(parseDimensionInput("   ")).toEqual({ ok: false, issue: "empty" });
    for (const raw of ["0", "-1", "1.5", "1e3", "10px", "abc"]) {
      const result = parseDimensionInput(raw);
      expect(result.ok, raw).toBe(false);
      if (!result.ok) {
        expect(["invalid", "range"], raw).toContain(result.issue);
      }
    }
    expect(parseDimensionInput("0")).toEqual({ ok: false, issue: "range" });
    expect(parseDimensionInput("-1")).toEqual({ ok: false, issue: "invalid" });
    expect(parseDimensionInput("1.5")).toEqual({ ok: false, issue: "invalid" });
    expect(parseDimensionInput(String(IMAGE_MAX_DIMENSION + 1))).toEqual({
      ok: false,
      issue: "range",
    });
  });

  it("enforces dimension and pixel limits", () => {
    expect(isWithinPixelLimit(1, 1)).toBe(true);
    expect(isWithinPixelLimit(12000, 3000)).toBe(true);
    expect(isWithinPixelLimit(12000, 12000)).toBe(false);
    expect(isWithinPixelLimit(IMAGE_MAX_DIMENSION + 1, 1)).toBe(false);
    expect(isWithinPixelLimit(0, 100)).toBe(false);
    expect(isWithinPixelLimit(100.5, 100)).toBe(false);
    expect(IMAGE_MAX_PIXELS).toBe(40_000_000);
  });

  it("computes the linked dimension without losing the ratio", () => {
    expect(linkedDimension(320, 240, "width", 160)).toBe(120);
    expect(linkedDimension(320, 240, "height", 120)).toBe(160);
    expect(linkedDimension(1000, 1, "width", 500)).toBe(1);
    expect(linkedDimension(320, 240, "width", 1)).toBe(1);
    expect(linkedDimension(320, 240, "height", 12000)).toBe(12000);
    expect(linkedDimension(0, 240, "width", 100)).toBe(1);
  });

  it("fits previews inside the box without upscaling", () => {
    expect(fitWithin(320, 240, 480, 360)).toEqual({
      width: 320,
      height: 240,
    });
    expect(fitWithin(1200, 600, 600, 600)).toEqual({
      width: 600,
      height: 300,
    });
    expect(fitWithin(400, 1600, 480, 360)).toEqual({
      width: 90,
      height: 360,
    });
    expect(fitWithin(0, 10, 100, 100)).toEqual({ width: 1, height: 1 });
  });
});

describe("quality and output names", () => {
  it("clamps quality and ignores it for PNG", () => {
    expect(qualityFraction(80)).toBe(0.8);
    expect(qualityFraction(0)).toBe(0.1);
    expect(qualityFraction(200)).toBe(1);
    expect(qualityFraction(Number.NaN)).toBe(0.8);
    expect(effectiveQuality("jpeg", 75)).toBe(0.75);
    expect(effectiveQuality("webp", 60)).toBe(0.6);
    expect(effectiveQuality("png", 80)).toBeUndefined();
    expect(IMAGE_QUALITY_DEFAULT).toBe(80);
  });

  it("builds safe output filenames from the original name", () => {
    expect(outputFilename("photo.png", "-compressed", "webp")).toBe(
      "photo-compressed.webp",
    );
    expect(outputFilename("my.photo.JPG", "-800x600", "jpeg")).toBe(
      "my.photo-800x600.jpg",
    );
    expect(outputFilename("image", "-compressed", "png")).toBe(
      "image-compressed.png",
    );
    expect(outputFilename("", "-compressed", "webp")).toBe(
      "image-compressed.webp",
    );
    expect(outputFilename("a/b:c?.png", "", "png")).toBe("a-b-c-.png");
  });
});

describe("size formatting and comparison", () => {
  it("formats bytes in B, KB, and MB", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(1536)).toBe("1.5 KB");
    expect(formatBytes(1024 * 1024)).toBe("1 MB");
    expect(formatBytes(2.5 * 1024 * 1024)).toBe("2.5 MB");
    expect(formatBytes(1536, "es-ES")).toBe("1,5 KB");
  });

  it("formats dimensions in the page locale", () => {
    expect(formatDimensions(320, 240)).toBe("320 × 240");
    expect(formatDimensions(12000, 3000, "es-ES")).toBe("12.000 × 3000");
  });

  it("reports smaller, larger, and same size changes", () => {
    expect(sizeChange(1000, 400)).toEqual({
      direction: "smaller",
      percent: 60,
    });
    expect(sizeChange(1000, 1250)).toEqual({
      direction: "larger",
      percent: 25,
    });
    expect(sizeChange(1000, 1000)).toEqual({
      direction: "same",
      percent: 0,
    });
    expect(sizeChange(0, 100)).toEqual({ direction: "same", percent: 0 });
  });
});
