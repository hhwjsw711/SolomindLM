import { localizeSourceFailureText } from "@convex/_lib/sourceFailure";
import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import { getUserFacingErrorMessage, parseAppError } from "@/shared/utils/errorParser";

function extractRawErrorMessage(error: unknown): string {
  if (typeof error === "string") return error.trim();
  if (error && typeof error === "object" && "message" in error) {
    const msg = (error as { message?: unknown }).message;
    if (typeof msg === "string") return msg.trim();
  }
  return "";
}

/**
 * Localize persisted studio job failure text (`note.metadata.error`) for display.
 * Preserves structured/known errors with proper translations and avoids leaking raw English stack/API errors in zh-CN.
 */
export function localizeStudioError(error: unknown, locale: UiLocale, fallback: string): string {
  if (!error) return fallback;

  const parsed = parseAppError(error);
  if (parsed) {
    return getUserFacingErrorMessage(error, fallback, { locale });
  }

  const raw = extractRawErrorMessage(error);
  if (!raw) return fallback;
  if (locale === "en") return raw;

  // Already contains CJK characters (e.g., already localized)
  if (/[\u4e00-\u9fff]/.test(raw)) return raw;

  const sourceLocalized = localizeSourceFailureText(raw, locale);
  if (sourceLocalized && sourceLocalized !== raw) return sourceLocalized;

  const lower = raw.toLowerCase();
  if (lower.includes("select at least one source") || lower.includes("no sources")) {
    return translate(locale, "studio.error.noSources");
  }
  if (
    lower.includes("no content") ||
    lower.includes("no extractable") ||
    lower.includes("insufficient content") ||
    lower.includes("no completed documents")
  ) {
    return translate(locale, "studio.error.noContent");
  }
  if (lower.includes("timed out") || lower.includes("timeout") || lower.includes("deadline")) {
    return translate(locale, "studio.error.timedOut");
  }
  if (
    lower.includes("rate limit") ||
    lower.includes("too many requests") ||
    lower.includes("429")
  ) {
    return translate(locale, "studio.error.rateLimit");
  }
  if (
    lower.includes("tts") ||
    lower.includes("elevenlabs") ||
    lower.includes("audio synthesis") ||
    lower.includes("speech")
  ) {
    return translate(locale, "studio.error.audioServiceUnavailable");
  }

  return fallback;
}
