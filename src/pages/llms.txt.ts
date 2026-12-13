import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { localizedToolCatalog } from "../i18n/tool-catalog";
import { CONTACT_EMAIL, GUIDE_SLUGS } from "../lib/editorial";
import { buildLlmsTxt } from "../lib/llms";

export const GET: APIRoute = async ({ site }) => {
  const entries = await getCollection(
    "guides",
    ({ data }) => data.lang === "en",
  );
  const bySlug = new Map(entries.map((entry) => [entry.data.slug, entry.data]));
  const guides = GUIDE_SLUGS.flatMap((slug) => {
    const data = bySlug.get(slug);
    return data === undefined
      ? []
      : [{ slug, title: data.title, description: data.description }];
  });

  const body = buildLlmsTxt({
    site,
    tools: localizedToolCatalog("en"),
    guides,
    contactEmail: CONTACT_EMAIL,
  });

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
