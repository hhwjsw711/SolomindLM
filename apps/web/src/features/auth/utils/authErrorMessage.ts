import { ConvexError } from "convex/values";
import { getActiveLocale, type UiLocale } from "@/shared/i18n/locales";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { translate } from "@/shared/i18n/translate";

/**
 * Maps @convex-dev/auth / Convex action errors to localized copy users can act on.
 * convex/auth.ts rethrows the known Password-provider error identifiers below
 * (InvalidAccountId, InvalidSecret, etc.) as ConvexError so `.data` carries the
 * exact identifier to the client even in production; other server messages
 * still look like "[CONVEX A(auth:signIn)] Uncaught Error: ...".
 */
const AUTH_ERROR_MESSAGE_KEYS: readonly [needle: string, key: TranslationKey][] = [
  ["only send testing emails", "auth.error.resendTestMode"],
  ["Missing API key", "auth.error.missingEmailApiKey"],
  ["InvalidAccountId", "auth.error.invalidAccountId"],
  ["TooManyFailedAttempts", "auth.error.tooManyAttempts"],
  ["InvalidSecret", "auth.error.invalidSecret"],
  ["Invalid code", "auth.error.invalidCode"],
  ["Invalid password", "auth.error.invalidPassword"],
  ["Invalid credentials", "auth.error.invalidCredentials"],
];

export function getConvexAuthUserMessage(
  error: unknown,
  fallback: string,
  locale: UiLocale = getActiveLocale()
): string {
  if (error instanceof ConvexError && typeof error.data === "string") {
    for (const [needle, key] of AUTH_ERROR_MESSAGE_KEYS) {
      if (error.data === needle) return translate(locale, key);
    }
  }
  const raw = error instanceof Error ? error.message : typeof error === "string" ? error : "";
  if (!raw) return fallback;
  for (const [needle, key] of AUTH_ERROR_MESSAGE_KEYS) {
    if (raw.includes(needle)) return translate(locale, key);
  }
  if (locale === "en" && raw.length > 0 && raw.length < 240 && !raw.includes("CONVEX")) {
    return raw;
  }
  return fallback;
}
