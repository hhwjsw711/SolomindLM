import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";

/** Sidebar/toolbar label for chat-generated literature report artifacts. */
export function literatureReportToolbarLabel(
  literatureReviewSessionId: string | undefined,
  locale: UiLocale = "en"
): string {
  return literatureReviewSessionId
    ? translate(locale, "studio.lit.literatureReport")
    : translate(locale, "studio.lit.deepResearch");
}
