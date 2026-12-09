import { describe, expect, it } from "vitest";
import { buildQrSvg, qrFilename } from "../src/lib/qr-render";

describe("buildQrSvg", () => {
  it("sets the requested dimensions, colors, and crisp module edges", () => {
    const svg = buildQrSvg("https://appkitx.com", {
      size: 320,
      ecc: "M",
      border: 4,
      foreground: "#112233",
      background: "#ffffff",
    });

    expect(svg).toContain("<svg ");
    expect(svg).toContain('width="320"');
    expect(svg).toContain('height="320"');
    expect(svg).toContain('shape-rendering="crispEdges"');
    expect(svg).toContain('fill="#112233"');
    expect(svg).toContain('fill="#ffffff"');
    expect(svg).not.toContain("<script");
  });

  it("encodes the payload into path data rather than raw markup", () => {
    const payload = "hello <script>alert(1)</script>";
    const svg = buildQrSvg(payload, {
      size: 256,
      ecc: "L",
      border: 0,
      foreground: "#000000",
      background: "#ffffff",
    });

    expect(svg).not.toContain(payload);
    expect(svg).not.toContain("<script");
    expect(svg).toContain("<path ");
  });
});

describe("qrFilename", () => {
  it("uses the website name for URL exports", () => {
    expect(
      qrFilename("url", "png", "https://www.nexverratechnologies.com/"),
    ).toBe("nexverratechnologies.com.png");
    expect(qrFilename("url", "svg", "appkitx.com")).toBe("appkitx.com.svg");
    expect(qrFilename("url", "png", "http://example.com/path?q=1")).toBe(
      "example.com.png",
    );
    expect(qrFilename("url", "png", "https://WWW.Example.COM./")).toBe(
      "example.com.png",
    );
    expect(qrFilename("url", "png", "https://sub.www.example.com/")).toBe(
      "sub.www.example.com.png",
    );
  });

  it("falls back to the descriptive URL name when the host is unusable", () => {
    expect(qrFilename("url", "png")).toBe("appkitx-qr-url.png");
    expect(qrFilename("url", "png", "not a url")).toBe("appkitx-qr-url.png");
    expect(qrFilename("url", "png", "mailto:hello@example.com")).toBe(
      "appkitx-qr-url.png",
    );
  });

  it("keeps descriptive, content-free names for non-URL types", () => {
    expect(qrFilename("text", "svg", "Hello QR")).toBe("appkitx-qr-text.svg");
    expect(qrFilename("email", "png", "hello@example.com")).toBe(
      "appkitx-qr-email.png",
    );
    expect(qrFilename("phone", "png", "+15551234567")).toBe(
      "appkitx-qr-phone.png",
    );
    expect(qrFilename("sms", "png", "sms:+15551234567")).toBe(
      "appkitx-qr-sms.png",
    );
    expect(qrFilename("wifi", "png", "WIFI:S:Studio;T:WPA;P:secret;;")).toBe(
      "appkitx-qr-wifi.png",
    );
    expect(qrFilename("vcard", "png", "BEGIN:VCARD")).toBe(
      "appkitx-qr-contact.png",
    );
  });
});
