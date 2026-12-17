import type { LocaleCode } from "./config";
import type { InfoPageKey } from "../lib/editorial";
import { frInfoContent } from "./info-content/fr";
import { zhInfoContent } from "./info-content/zh";
import { hiInfoContent } from "./info-content/hi";
import { arInfoContent } from "./info-content/ar";
import { urInfoContent } from "./info-content/ur";

/*
 * Translated information-page bodies for locales beyond the hand-authored
 * English and Spanish pages. Each body was generated from the rendered
 * English reference page with an online translation service and links were
 * rewritten to the locale prefix. Provenance stays provisional until a
 * native-speaker review is recorded; see doc/TRANSLATION-REVIEWS.md.
 */
export interface LocalizedInfoPage {
  description: string;
  bodyHtml: string;
}

export interface LocalizedInfoContent {
  note: string;
  pages: Record<InfoPageKey, LocalizedInfoPage>;
}

export const INFO_CONTENT: Partial<Record<LocaleCode, LocalizedInfoContent>> = {
  fr: frInfoContent,
  zh: zhInfoContent,
  hi: hiInfoContent,
  ar: arInfoContent,
  ur: urInfoContent,
};
