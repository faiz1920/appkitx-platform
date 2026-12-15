import { describe, expect, it } from "vitest";
import {
  buildWhatsAppShareUrl,
  WHATSAPP_SHARE_ENDPOINT,
} from "../src/lib/share";

describe("buildWhatsAppShareUrl", () => {
  it("encodes the summary and page URL into a WhatsApp share link", () => {
    const url = buildWhatsAppShareUrl(
      "500 ÷ 600 × 100 = 83.33%",
      "https://appkitx.com/marks-calculator/",
    );

    expect(url).toBe(
      `${WHATSAPP_SHARE_ENDPOINT}500%20%C3%B7%20600%20%C3%97%20100%20%3D%2083.33%25%20https%3A%2F%2Fappkitx.com%2Fmarks-calculator%2F`,
    );
  });

  it("trims both parts and omits a missing page URL", () => {
    expect(buildWhatsAppShareUrl("  75% attendance  ", "")).toBe(
      `${WHATSAPP_SHARE_ENDPOINT}75%25%20attendance`,
    );
  });

  it("returns an empty string when there is nothing to share", () => {
    expect(buildWhatsAppShareUrl("   ", "")).toBe("");
  });
});
