/*
 * QR rendering helpers around uqr.
 *
 * uqr returns a boolean module matrix (with the quiet zone included when a
 * border is requested). PNG drawing lives in the component because it needs
 * a canvas; the SVG string and export filenames are pure and testable.
 */

import { renderSVG } from "uqr";
import type { QrContentType } from "./qr-payload";
import type { QrEccLevel } from "./qr-options";

export interface QrSvgOptions {
  size: number;
  ecc: QrEccLevel;
  /** Quiet zone width in modules; 0 disables it. */
  border: number;
  foreground: string;
  background: string;
}

export function buildQrSvg(payload: string, options: QrSvgOptions): string {
  const svg = renderSVG(payload, {
    ecc: options.ecc,
    border: options.border,
    pixelSize: 1,
    blackColor: options.foreground,
    whiteColor: options.background,
  });

  return svg.replace(
    "<svg ",
    `<svg width="${options.size}" height="${options.size}" shape-rendering="crispEdges" `,
  );
}

const FILENAME_SLUGS: Record<QrContentType, string> = {
  url: "url",
  text: "text",
  email: "email",
  phone: "phone",
  sms: "sms",
  wifi: "wifi",
  vcard: "contact",
};

/**
 * Website host for a URL QR export, without a leading www. or trailing dot.
 * Returns null when the payload is not a usable HTTP(S) hostname.
 */
function websiteName(payload: string): string | null {
  const trimmed = payload.trim();
  if (trimmed === "") return null;

  let url: URL;
  try {
    url = new URL(trimmed);
  } catch {
    try {
      url = new URL(`https://${trimmed}`);
    } catch {
      return null;
    }
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;

  const host = url.hostname
    .toLowerCase()
    .replace(/^www\./, "")
    .replace(/\.+$/, "");
  if (host === "" || !/^[a-z0-9.-]+$/.test(host)) return null;
  return host;
}

/**
 * URL exports use the website name; other types keep descriptive,
 * content-free names so their payload never reaches the filename.
 */
export function qrFilename(
  type: QrContentType,
  extension: "png" | "svg",
  payload = "",
): string {
  if (type === "url") {
    const host = websiteName(payload);
    if (host !== null) return `${host}.${extension}`;
  }
  return `appkitx-qr-${FILENAME_SLUGS[type]}.${extension}`;
}
