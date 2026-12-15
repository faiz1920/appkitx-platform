/*
 * WhatsApp share links for calculator results.
 *
 * The message is plain text built from the displayed result and current page
 * URL. Nothing leaves the browser until the visitor opens WhatsApp.
 */
export const WHATSAPP_SHARE_ENDPOINT = "https://wa.me/?text=";

export function buildWhatsAppShareUrl(
  summary: string,
  pageUrl: string,
): string {
  const message = [summary.trim(), pageUrl.trim()].filter(Boolean).join(" ");
  return message
    ? `${WHATSAPP_SHARE_ENDPOINT}${encodeURIComponent(message)}`
    : "";
}
