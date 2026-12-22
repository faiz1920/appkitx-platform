import { describe, expect, it } from "vitest";
import {
  COLOR_PALETTE_SLOTS,
  COLOR_VISION_TYPES,
  COLOR_CONVERTER_DEFAULT,
  CONTRAST_DEFAULT_BACKGROUND,
  CONTRAST_DEFAULT_FOREGROUND,
  SIMULATOR_DEFAULT_PALETTE,
  contrastRatio,
  contrastRatioRgb,
  evaluateContrast,
  evaluateContrastRatio,
  formatContrastRatio,
  formatHex,
  formatHsl,
  formatRgb,
  hslToRgb,
  parseColorInput,
  parseHexColor,
  relativeLuminance,
  rgbToHsl,
  simulateColorVision,
} from "../src/lib/color";

describe("parseHexColor", () => {
  it("accepts three- and six-digit hex with or without #", () => {
    expect(parseHexColor("#fff")).toEqual({ r: 255, g: 255, b: 255 });
    expect(parseHexColor("0f766e")).toEqual({ r: 15, g: 118, b: 110 });
    expect(parseHexColor("#0F172A")).toEqual({ r: 15, g: 23, b: 42 });
  });

  it("rejects unsupported strings", () => {
    for (const input of ["", "#12", "#12345", "rgb(0 0 0)", "#gggggg"]) {
      expect(parseHexColor(input)).toBeNull();
    }
  });
});

describe("parseColorInput", () => {
  it("accepts hex with alpha and expands shorthand", () => {
    expect(parseColorInput("#0f766e")).toEqual({
      ok: true,
      value: { r: 15, g: 118, b: 110, a: 1 },
    });
    expect(parseColorInput("#abc")).toEqual({
      ok: true,
      value: { r: 170, g: 187, b: 204, a: 1 },
    });
    expect(parseColorInput("#0f766e80")).toEqual({
      ok: true,
      value: { r: 15, g: 118, b: 110, a: 128 / 255 },
    });
    expect(parseColorInput("#abcd")).toEqual({
      ok: true,
      value: { r: 170, g: 187, b: 204, a: 221 / 255 },
    });
    expect(parseColorInput("0f766e")).toEqual({
      ok: true,
      value: { r: 15, g: 118, b: 110, a: 1 },
    });
  });

  it("accepts rgb and rgba in comma and space syntax", () => {
    expect(parseColorInput("rgb(15, 118, 110)")).toEqual({
      ok: true,
      value: { r: 15, g: 118, b: 110, a: 1 },
    });
    expect(parseColorInput("rgba(15, 118, 110, 0.5)")).toEqual({
      ok: true,
      value: { r: 15, g: 118, b: 110, a: 0.5 },
    });
    expect(parseColorInput("rgb(15 118 110 / 50%)")).toEqual({
      ok: true,
      value: { r: 15, g: 118, b: 110, a: 0.5 },
    });
    expect(parseColorInput("rgb(15.4, 118.6, 110.2)")).toEqual({
      ok: true,
      value: { r: 15, g: 119, b: 110, a: 1 },
    });
  });

  it("accepts hsl and hsla, including deg and negative hue", () => {
    expect(parseColorInput("hsl(0, 100%, 50%)")).toEqual({
      ok: true,
      value: { r: 255, g: 0, b: 0, a: 1 },
    });
    expect(parseColorInput("hsla(120deg, 100%, 25%, 0.25)")).toEqual({
      ok: true,
      value: { r: 0, g: 128, b: 0, a: 0.25 },
    });
    expect(parseColorInput("hsl(-60 100% 50%)")).toEqual({
      ok: true,
      value: { r: 255, g: 0, b: 255, a: 1 },
    });
  });

  it("reports empty, invalid, and out-of-range input", () => {
    expect(parseColorInput("   ")).toEqual({ ok: false, issue: "empty" });
    for (const input of [
      "#12",
      "rainbow",
      "rgb(1, 2)",
      "rgb(1, 2, 3, 4, 5)",
      "rgb(1, x, 3)",
      "hsl(10, 20%, 30%, x)",
      "hsl(x, 50%, 50%)",
      "rgb(1, 2, 3) trailing",
    ]) {
      expect(parseColorInput(input), input).toEqual({
        ok: false,
        issue: "invalid",
      });
    }
    for (const input of [
      "rgb(256, 0, 0)",
      "rgba(0, 0, 0, 2)",
      "rgba(0, 0, 0, 1.2)",
      "rgb(0 0 0 / 120%)",
      "hsl(0, 101%, 50%)",
      "hsl(0, 50%, -1%)",
    ]) {
      expect(parseColorInput(input), input).toEqual({
        ok: false,
        issue: "range",
      });
    }
  });

  it("ships valid defaults for all color tools", () => {
    expect(parseColorInput(CONTRAST_DEFAULT_FOREGROUND).ok).toBe(true);
    expect(parseColorInput(CONTRAST_DEFAULT_BACKGROUND).ok).toBe(true);
    expect(parseColorInput(COLOR_CONVERTER_DEFAULT).ok).toBe(true);
    for (const slot of COLOR_PALETTE_SLOTS) {
      expect(parseColorInput(SIMULATOR_DEFAULT_PALETTE[slot]).ok).toBe(true);
    }
  });
});

describe("color conversions", () => {
  it("converts RGB to HSL and back", () => {
    expect(rgbToHsl({ r: 255, g: 0, b: 0 })).toEqual({
      h: 0,
      s: 100,
      l: 50,
    });
    expect(rgbToHsl({ r: 0, g: 255, b: 0 })).toEqual({
      h: 120,
      s: 100,
      l: 50,
    });
    expect(rgbToHsl({ r: 0, g: 0, b: 255 })).toEqual({
      h: 240,
      s: 100,
      l: 50,
    });
    expect(rgbToHsl({ r: 255, g: 255, b: 255 })).toEqual({
      h: 0,
      s: 0,
      l: 100,
    });
    expect(rgbToHsl({ r: 0, g: 0, b: 0 })).toEqual({ h: 0, s: 0, l: 0 });
    expect(hslToRgb(0, 100, 50)).toEqual({ r: 255, g: 0, b: 0 });
    expect(hslToRgb(120, 100, 25)).toEqual({ r: 0, g: 128, b: 0 });
    expect(hslToRgb(360, 100, 50)).toEqual({ r: 255, g: 0, b: 0 });
    expect(hslToRgb(-60, 100, 50)).toEqual({ r: 255, g: 0, b: 255 });
    expect(hslToRgb(0, 0, 50)).toEqual({ r: 128, g: 128, b: 128 });
  });

  it("round-trips every 8-bit primary and neutral", () => {
    for (const hex of ["#000000", "#ffffff", "#0f766e", "#f59e0b", "#123456"]) {
      const rgb = parseHexColor(hex);
      expect(rgb).not.toBeNull();
      if (!rgb) continue;
      const hsl = rgbToHsl(rgb);
      expect(hslToRgb(hsl.h, hsl.s, hsl.l)).toEqual(rgb);
    }
  });

  it("formats hex, rgb, and hsl CSS strings", () => {
    const opaque = { r: 15, g: 118, b: 110, a: 1 };
    expect(formatHex(opaque)).toBe("#0F766E");
    expect(formatRgb(opaque)).toBe("rgb(15, 118, 110)");
    expect(formatHsl(opaque)).toBe("hsl(175.34, 77.44%, 26.08%)");

    const transparent = { r: 15, g: 118, b: 110, a: 0.5 };
    expect(formatHex(transparent)).toBe("#0F766E80");
    expect(formatRgb(transparent)).toBe("rgba(15, 118, 110, 0.5)");
    expect(formatHsl(transparent)).toBe("hsla(175.34, 77.44%, 26.08%, 0.5)");
  });

  it("rounds values in parsed rgb input and formats parsed CSS", () => {
    expect(formatRgb({ r: 15.4, g: 118.6, b: 110.2, a: 1 })).toBe(
      "rgb(15, 119, 110)",
    );
    expect(formatAlphaTest()).toBe("rgba(15, 118, 110, 0.25)");
  });
});

function formatAlphaTest(): string {
  return formatRgb({ r: 15, g: 118, b: 110, a: 0.25 });
}

describe("WCAG contrast", () => {
  it("computes relative luminance and contrast extremes", () => {
    expect(relativeLuminance({ r: 255, g: 255, b: 255 })).toBeCloseTo(1, 12);
    expect(relativeLuminance({ r: 0, g: 0, b: 0 })).toBe(0);
    expect(contrastRatio("#000000", "#ffffff")).toBeCloseTo(21, 12);
    expect(contrastRatio("#ffffff", "#000000")).toBeCloseTo(21, 12);
    expect(contrastRatio("#ffffff", "#ffffff")).toBeCloseTo(1, 12);
    expect(contrastRatioRgb({ r: 0, g: 0, b: 0 }, { r: 0, g: 0, b: 0 })).toBe(
      1,
    );
  });

  it("returns 0 for unparseable hex strings", () => {
    expect(contrastRatio("not-a-color", "#ffffff")).toBe(0);
    expect(contrastRatio("#000000", "rgb(0, 0, 0)")).toBe(0);
  });

  it("matches the W3C reference pair #767676 on #ffffff", () => {
    const report = evaluateContrast("#767676", "#ffffff");
    expect(report).not.toBeNull();
    expect(report?.ratio).toBeCloseTo(4.54, 2);
    expect(report?.normalTextAA).toBe(true);
    expect(report?.normalTextAAA).toBe(false);
    expect(report?.largeTextAA).toBe(true);
    expect(report?.largeTextAAA).toBe(true);
    expect(report?.nonTextAA).toBe(true);
  });

  it("applies each threshold independently", () => {
    expect(evaluateContrast("#000000", "#ffffff")).toEqual({
      ratio: 21,
      normalTextAA: true,
      normalTextAAA: true,
      largeTextAA: true,
      largeTextAAA: true,
      nonTextAA: true,
    });
    expect(evaluateContrast("#777777", "#ffffff")).toMatchObject({
      normalTextAA: false,
      normalTextAAA: false,
      largeTextAA: true,
      largeTextAAA: false,
      nonTextAA: true,
    });
    expect(evaluateContrast("#949494", "#ffffff")).toMatchObject({
      normalTextAA: false,
      largeTextAA: true,
      largeTextAAA: false,
      nonTextAA: true,
    });
    expect(evaluateContrast("#cccccc", "#ffffff")).toMatchObject({
      normalTextAA: false,
      largeTextAA: false,
      largeTextAAA: false,
      nonTextAA: false,
    });
  });

  it("evaluates threshold boundaries deterministically", () => {
    expect(evaluateContrastRatio(4.5).normalTextAA).toBe(true);
    expect(evaluateContrastRatio(4.4999).normalTextAA).toBe(false);
    expect(evaluateContrastRatio(7).normalTextAAA).toBe(true);
    expect(evaluateContrastRatio(3).largeTextAA).toBe(true);
    expect(evaluateContrastRatio(3).nonTextAA).toBe(true);
    expect(evaluateContrastRatio(2.9999).nonTextAA).toBe(false);
  });

  it("formats ratios with two localized decimals", () => {
    expect(formatContrastRatio(4.54)).toBe("4.54:1");
    expect(formatContrastRatio(21)).toBe("21.00:1");
    expect(formatContrastRatio(4.54, "es-ES")).toBe("4,54:1");
  });

  it("returns null for invalid contrast inputs", () => {
    expect(evaluateContrast("nope", "#ffffff")).toBeNull();
    expect(evaluateContrast("#000000", "#fff0")).toBeNull();
  });
});

describe("color vision simulation", () => {
  const white = { r: 255, g: 255, b: 255 };
  const black = { r: 0, g: 0, b: 0 };

  it("keeps white and black unchanged for every condition", () => {
    for (const type of COLOR_VISION_TYPES) {
      expect(simulateColorVision(white, type), type).toEqual(white);
      expect(simulateColorVision(black, type), type).toEqual(black);
    }
  });

  it("matches the referenced full-severity matrices", () => {
    const red = { r: 255, g: 0, b: 0 };
    const green = { r: 0, g: 255, b: 0 };
    const blue = { r: 0, g: 0, b: 255 };
    expect(simulateColorVision(red, "protanopia")).toEqual({
      r: 109,
      g: 95,
      b: 0,
    });
    expect(simulateColorVision(green, "deuteranopia")).toEqual({
      r: 239,
      g: 214,
      b: 58,
    });
    expect(simulateColorVision(blue, "tritanopia")).toEqual({
      r: 0,
      g: 107,
      b: 150,
    });
    expect(simulateColorVision(red, "achromatopsia")).toEqual({
      r: 127,
      g: 127,
      b: 127,
    });
  });

  it("produces grayscale channels for achromatopsia", () => {
    for (const slot of COLOR_PALETTE_SLOTS) {
      const rgb = parseHexColor(SIMULATOR_DEFAULT_PALETTE[slot]);
      expect(rgb).not.toBeNull();
      if (!rgb) continue;
      const result = simulateColorVision(rgb, "achromatopsia");
      expect(result.r).toBe(result.g);
      expect(result.g).toBe(result.b);
      expect(result.r).toBeGreaterThanOrEqual(0);
      expect(result.r).toBeLessThanOrEqual(255);
    }
  });

  it("clamps simulated output to valid 8-bit channels", () => {
    const palette = [
      { r: 15, g: 118, b: 110 },
      { r: 245, g: 158, b: 11 },
      { r: 255, g: 0, b: 255 },
    ];
    for (const type of COLOR_VISION_TYPES) {
      for (const color of palette) {
        const result = simulateColorVision(color, type);
        for (const channel of [result.r, result.g, result.b]) {
          expect(Number.isInteger(channel)).toBe(true);
          expect(channel).toBeGreaterThanOrEqual(0);
          expect(channel).toBeLessThanOrEqual(255);
        }
      }
    }
  });
});
