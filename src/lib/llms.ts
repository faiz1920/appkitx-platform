import { GUIDES_PATH, INFO_PAGE_PATHS } from "./editorial";
import { siteUrl } from "./seo";

/*
 * llms.txt: a compact, link-first index for AI answer engines and agents.
 *
 * It is generated from the same tool registry and guide collection as the
 * site, so it cannot list a tool that has no page. English is the source
 * locale; Spanish pages share the same routes under /es/.
 */

export interface LlmsTool {
  title: string;
  href: string;
  description: string;
}

export interface LlmsGuide {
  slug: string;
  title: string;
  description: string;
}

export interface LlmsTxtOptions {
  site: URL | string | undefined;
  tools: readonly LlmsTool[];
  guides: readonly LlmsGuide[];
  contactEmail: string;
}

export function buildLlmsTxt(options: LlmsTxtOptions): string {
  const { site, tools, guides, contactEmail } = options;
  const lines: string[] = [
    "# AppKitX",
    "",
    "> Free online calculators, converters, and developer tools, plus practical PC hardware guides.",
    "",
    "AppKitX is an independent site. Every tool runs in your browser; inputs are not uploaded or stored. English is the default language; Spanish, French, Chinese (Simplified), Hindi, Arabic, and Urdu pages live under `/es/`, `/fr/`, `/zh/`, `/hi/`, `/ar/`, and `/ur/`.",
    "",
    "## Tools",
    "",
  ];

  for (const tool of tools) {
    lines.push(
      `- [${tool.title}](${siteUrl(tool.href, site)}): ${tool.description}`,
    );
  }

  lines.push("", "## Guides", "");

  for (const guide of guides) {
    lines.push(
      `- [${guide.title}](${siteUrl(`${GUIDES_PATH}/${guide.slug}`, site)}): ${guide.description}`,
    );
  }

  lines.push(
    "",
    "## About",
    "",
    `- [About AppKitX](${siteUrl(INFO_PAGE_PATHS.about, site)})`,
    `- [Contact](${siteUrl(INFO_PAGE_PATHS.contact, site)}): ${contactEmail}`,
    "",
  );

  return lines.join("\n");
}
