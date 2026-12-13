import { describe, expect, it } from "vitest";
import { buildLlmsTxt } from "../src/lib/llms";

const options = {
  site: "https://appkitx.com",
  tools: [
    {
      title: "Percentage Calculator",
      href: "/percentage-calculator",
      description: "Percentages, tips, discounts, and percent change.",
    },
    {
      title: "Marks Percentage Calculator",
      href: "/marks-calculator",
      description: "Exam marks to a percentage, overall or subject by subject.",
    },
  ],
  guides: [
    {
      slug: "how-to-choose-a-cpu",
      title: "How to Choose a CPU for Your PC Build",
      description: "Cores, clocks, sockets, and platform costs.",
    },
  ],
  contactEmail: "appkitx@gmail.com",
};

describe("buildLlmsTxt", () => {
  it("opens with the site name and a one-line summary", () => {
    const text = buildLlmsTxt(options);
    expect(text.startsWith("# AppKitX\n\n> Free online calculators")).toBe(
      true,
    );
  });

  it("lists every tool with an absolute URL and its card description", () => {
    const text = buildLlmsTxt(options);
    expect(text).toContain(
      "- [Percentage Calculator](https://appkitx.com/percentage-calculator/): Percentages, tips, discounts, and percent change.",
    );
    expect(text).toContain(
      "- [Marks Percentage Calculator](https://appkitx.com/marks-calculator/): Exam marks to a percentage, overall or subject by subject.",
    );
  });

  it("lists guides under their own section", () => {
    const text = buildLlmsTxt(options);
    expect(text).toContain("## Guides");
    expect(text).toContain(
      "- [How to Choose a CPU for Your PC Build](https://appkitx.com/guides/how-to-choose-a-cpu/): Cores, clocks, sockets, and platform costs.",
    );
  });

  it("ends with about, contact, and only absolute links", () => {
    const text = buildLlmsTxt(options);
    expect(text).toContain("## About");
    expect(text).toContain("- [About AppKitX](https://appkitx.com/about/)");
    expect(text).toContain(
      "- [Contact](https://appkitx.com/contact/): appkitx@gmail.com",
    );
    expect(text).not.toMatch(/\]\(\//);
    expect(text.endsWith("\n")).toBe(true);
  });
});
