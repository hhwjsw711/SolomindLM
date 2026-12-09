import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";

/** Alert copy for a 400/413 from the free tool, keyed by the server's `error` code. */
export function invalidTextMessage(
  error: string,
  locale: UiLocale = "en"
): { title: string; message: string } {
  switch (error) {
    case "text_too_short":
      return {
        title: translate(locale, "tools.flashcards.invalid.tooShortTitle"),
        message: translate(locale, "tools.flashcards.invalid.tooShortMessage"),
      };
    case "text_too_long":
    case "too_large":
      return {
        title: translate(locale, "tools.flashcards.invalid.tooLongTitle"),
        message: translate(locale, "tools.flashcards.invalid.tooLongMessage"),
      };
    default:
      return {
        title: translate(locale, "tools.flashcards.invalid.genericTitle"),
        message: translate(locale, "tools.flashcards.invalid.genericMessage"),
      };
  }
}
