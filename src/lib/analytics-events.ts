/*
 * Tool analytics events.
 *
 * Privacy contract:
 * - Only the six approved event names are sent.
 * - Only the approved, low-cardinality parameters are sent.
 * - No user input, calculation output, clipboard content, token, secret or
 *   full URL is ever accepted by this module.
 * - Every send is gated by the existing `appkitx.consent` state; events are
 *   never queued while consent is denied.
 */

import { CONSENT_STORAGE_KEY, parseConsent } from "./analytics";
import type { LocaleCode } from "../i18n/config";

export const TOOL_EVENT_NAMES = [
  "tool_view",
  "tool_start",
  "tool_complete",
  "result_copy",
  "result_download",
  "related_tool_click",
] as const;

export type ToolEventName = (typeof TOOL_EVENT_NAMES)[number];

export const TOOL_EVENT_LOCALES = [
  "en",
  "es",
  "fr",
  "zh",
  "hi",
  "ar",
  "ur",
] as const satisfies readonly LocaleCode[];

export type ToolEventLocale = (typeof TOOL_EVENT_LOCALES)[number];

export function isToolEventLocale(value: string): value is ToolEventLocale {
  return (TOOL_EVENT_LOCALES as readonly string[]).includes(value);
}

const NON_DEFAULT_LOCALE_PREFIX = new RegExp(
  `^/(?:${TOOL_EVENT_LOCALES.filter((code) => code !== "en").join("|")})(?=/|$)`,
);

export interface ToolEventContext {
  toolSlug: string;
  toolCategory: string;
  locale: ToolEventLocale;
}

export interface ToolEventExtras {
  interactionMethod?:
    "input" | "change" | "submit" | "action" | "clipboard" | "png" | "svg";
  destinationTool?: string;
}

export interface SendToolEventDependencies {
  storage?: Pick<Storage, "getItem"> | null;
  gtag?: ((...args: unknown[]) => void) | null;
}

const TOOL_EVENT_NAME_SET = new Set<string>(TOOL_EVENT_NAMES);
const INTERACTION_METHODS = new Set([
  "input",
  "change",
  "submit",
  "action",
  "clipboard",
  "png",
  "svg",
]);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isToolEventName(value: string): value is ToolEventName {
  return TOOL_EVENT_NAME_SET.has(value);
}

function browserStorage(): Pick<Storage, "getItem"> | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Read the same persisted choice the consent banner owns. This is not a
 * second consent store: it never writes and never grants permission.
 */
export function readAnalyticsConsent(
  storage: Pick<Storage, "getItem"> | null | undefined = browserStorage(),
): boolean {
  if (storage === null) return false;
  try {
    return parseConsent(storage.getItem(CONSENT_STORAGE_KEY)) === "granted";
  } catch {
    return false;
  }
}

export function toolSlugFromPath(pathname: string): string | null {
  const withoutLocale = pathname.replace(NON_DEFAULT_LOCALE_PREFIX, "");
  const slug = withoutLocale.replace(/^\/+|\/+$/g, "");
  return SLUG_PATTERN.test(slug) ? slug : null;
}

/**
 * Build a validated payload, or null when any value is outside the approved
 * schema. Optional parameters are omitted rather than sent as empty strings.
 */
export function buildToolEventParams(
  name: ToolEventName,
  context: ToolEventContext,
  extras: ToolEventExtras = {},
): Record<string, string> | null {
  if (
    !SLUG_PATTERN.test(context.toolSlug) ||
    !SLUG_PATTERN.test(context.toolCategory)
  ) {
    return null;
  }
  if (!isToolEventLocale(context.locale)) return null;

  const params: Record<string, string> = {
    tool_slug: context.toolSlug,
    tool_category: context.toolCategory,
    locale: context.locale,
  };

  if (extras.interactionMethod !== undefined) {
    if (!INTERACTION_METHODS.has(extras.interactionMethod)) return null;
    params.interaction_method = extras.interactionMethod;
  }

  if (name === "related_tool_click") {
    if (
      extras.destinationTool === undefined ||
      !SLUG_PATTERN.test(extras.destinationTool)
    ) {
      return null;
    }
    params.destination_tool = extras.destinationTool;
  }

  return params;
}

/**
 * Send one approved event if — and only if — analytics consent is currently
 * granted and the existing gtag integration is available.
 *
 * Dependencies are injectable so unit tests can prove the gate without a
 * browser or a network request.
 */
export function sendToolEvent(
  name: ToolEventName,
  context: ToolEventContext,
  extras: ToolEventExtras = {},
  dependencies: SendToolEventDependencies = {},
): boolean {
  const params = buildToolEventParams(name, context, extras);
  if (params === null) return false;

  const storage =
    dependencies.storage === undefined
      ? browserStorage()
      : dependencies.storage;
  if (!readAnalyticsConsent(storage)) return false;

  const gtag =
    dependencies.gtag === undefined
      ? typeof window === "undefined"
        ? null
        : (window as Window & { gtag?: (...args: unknown[]) => void }).gtag
      : dependencies.gtag;
  if (typeof gtag !== "function") return false;

  gtag("event", name, params);
  return true;
}
