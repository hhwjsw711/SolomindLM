import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import type { CreateFlowContext } from "./types";

/** Returns a user-facing message when generation cannot start, or null if ready. */
export function getStudioGenerationBlocker(
  ctx: Pick<CreateFlowContext, "isAuthenticated" | "notebookId">,
  locale: UiLocale = "en"
): string | null {
  if (!ctx.isAuthenticated) {
    return translate(locale, "studio.guard.signInRequired");
  }
  if (!ctx.notebookId) {
    return translate(locale, "studio.guard.openNotebookRequired");
  }
  return null;
}
