import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";

/** Results headline for a score fraction from 0 to 1. */
export function scoreHeadline(fraction: number, locale: UiLocale = "en"): string {
  if (fraction >= 1) return translate(locale, "studio.practice.headline.perfect");
  if (fraction >= 0.7) return translate(locale, "studio.practice.headline.good");
  if (fraction >= 0.4) return translate(locale, "studio.practice.headline.ok");
  return translate(locale, "studio.practice.headline.keepGoing");
}
