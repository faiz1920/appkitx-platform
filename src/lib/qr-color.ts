/*
 * QR color contrast checks.
 *
 * Scanners need dark modules on a light background and enough luminance
 * difference between them. The UI warns instead of blocking: unusual but
 * readable color pairs are still allowed, and the final decision belongs to
 * the user who can test the code.
 */

import {
  contrastRatio,
  parseHexColor,
  relativeLuminance,
  type RgbColor,
} from "./color";

export { contrastRatio, parseHexColor, relativeLuminance, type RgbColor };

export type QrContrastWarning = "inverted" | "lowContrast";

const MIN_CONTRAST_RATIO = 4.5;

/**
 * Return the reliability warning for a color pair, if any.
 * Inverted codes (light modules on a dark background) are flagged even when
 * their contrast ratio is high.
 */
export function qrContrastWarning(
  foreground: string,
  background: string,
): QrContrastWarning | null {
  const fg = parseHexColor(foreground);
  const bg = parseHexColor(background);
  if (!fg || !bg) return "lowContrast";

  const fgLuminance = relativeLuminance(fg);
  const bgLuminance = relativeLuminance(bg);
  const ratio = contrastRatio(foreground, background);

  /*
   * Identical or effectively identical colors have no luminance separation.
   * Check this before the inversion branch so equal colors are reported as
   * low contrast rather than "inverted".
   */
  if (ratio <= 1.05) {
    return "lowContrast";
  }

  if (fgLuminance >= bgLuminance) {
    return "inverted";
  }

  return ratio < MIN_CONTRAST_RATIO ? "lowContrast" : null;
}
