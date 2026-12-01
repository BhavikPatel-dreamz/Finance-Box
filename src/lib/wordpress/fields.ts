import { decodeEntities, plainText } from "@/lib/wordpress/text";
import { siteHref } from "@/lib/wordpress/links";

/**
 * Safe readers for ACF values returned by WPGraphQL. Each returns `null` (or
 * the fallback) for missing or empty values so components never receive
 * `undefined` image URLs or empty links. HTML is reduced to text: WordPress
 * markup is never injected into the page.
 */

export function text(value: unknown, fallback = ""): string {
  if (typeof value !== "string") return fallback;
  return plainText(value) || fallback;
}

/**
 * Reads an ACF WYSIWYG or multiline text field, converting `</p>` and `<br>`
 * to newlines while stripping remaining HTML tags and decoding entities.
 * Paragraphs are separated by double newlines (`\n\n`).
 */
export function multilineText(value: unknown, fallback = ""): string {
  if (typeof value !== "string" || !value.trim()) return fallback;
  return decodeEntities(
    value
      .replace(/<\/p>/gi, "\n\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, " ")
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim() || fallback;
}

export type CmsLink = { label: string; url: string };

export function link(value: unknown, fallback: CmsLink): CmsLink {
  if (!value || typeof value !== "object") return fallback;
  const item = value as { title?: unknown; url?: unknown };
  return { label: text(item.title, fallback.label), url: siteHref(text(item.url, fallback.url)) };
}

export type CmsMedia = { url: string; alt: string };

/**
 * Reads an ACF image (`{ node { sourceUrl altText } }`). When the media item
 * has no alt text in WordPress, `fallbackAlt` is used.
 */
export function media(value: unknown, fallbackAlt = ""): CmsMedia | null {
  if (!value || typeof value !== "object") return null;
  const node = (value as { node?: { sourceUrl?: unknown; altText?: unknown } | null }).node;
  if (!node || typeof node.sourceUrl !== "string" || !node.sourceUrl) return null;
  const alt = typeof node.altText === "string" ? node.altText.trim() : "";
  return { url: node.sourceUrl, alt: alt || fallbackAlt };
}

/** "…/uploads/2026/10/american-robotics.svg" → "American Robotics". For logos uploaded without alt text. */
export function nameFromFileUrl(url: string) {
  const file = decodeURIComponent(url.split(/[?#]/)[0].split("/").pop() ?? "");
  const words = file.replace(/\.[a-z0-9]+$/i, "").replace(/-\d+x\d+$/, "").split(/[-_\s]+/).filter(Boolean);
  return words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

/**
 * Splits a title whose emphasised phrase is wrapped in `<span>`, `<b>` or
 * `<strong>`: "Trusted by <span>40+</span> companies" → before / emphasis / after.
 */
export function splitEmphasis(value: unknown): { before: string; emphasis: string; after: string } | null {
  if (typeof value !== "string") return null;
  const match = value.match(/^([\s\S]*?)<(span|b|strong)\b[^>]*>([\s\S]*?)<\/\2>([\s\S]*)$/i);
  if (!match) return null;
  return { before: plainText(match[1]), emphasis: plainText(match[3]), after: plainText(match[4]) };
}

/** Text of each `<li>` in an ACF WYSIWYG value; empty when the value has no list. */
export function listItems(value: unknown): string[] {
  if (typeof value !== "string") return [];
  return [...value.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)].map((match) => plainText(match[1])).filter(Boolean);
}

/**
 * Defensive readers for migrated/renamed ACF fields. Use these when a field's
 * type is in transition so a renamed or retyped field degrades to a fallback
 * instead of throwing during render.
 */
export function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

export function asObject(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

export function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

const OFFICIAL_EMAIL = "info@financeinabox.com";
const LEGACY_EMAIL_PATTERN = /^info@financein?abox\.co(?:m)?$/i;

/**
 * Corrects known legacy/typo variants (e.g. `info@financeinabox.co`,
 * `info@financeinbox.com`) returned from CMS or fallback config to
 * `info@financeinabox.com`.
 */
export function normalizeContactEmail(email: string): string {
  const trimmed = email.trim();
  if (!trimmed) return "";
  return LEGACY_EMAIL_PATTERN.test(trimmed) ? OFFICIAL_EMAIL : trimmed;
}
