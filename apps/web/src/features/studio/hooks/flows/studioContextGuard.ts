import { AVAILABLE_SMART_MODELS } from "@/shared/constants/models";
import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import {
  assessStudioContextBudget,
  type ContextBudgetSource,
  TOKENS_PER_WORD,
} from "../../utils/studioContextBudget";
import type { CreateFlowContext } from "./types";

export interface StudioContextWarning {
  title: string;
  message: string;
}

/**
 * Backend env vars (`REPORT_LLM` / `QUIZ_LLM` / …) can override the model per studio type
 * independently, and the client has no way to know which one is actually configured. Assume
 * the smallest catalog window so an override to a smaller-context model doesn't silently
 * make this check too generous.
 */
const CONSERVATIVE_MODEL_ID = AVAILABLE_SMART_MODELS.reduce((smallest, model) =>
  model.contextWindowTokens < smallest.contextWindowTokens ? model : smallest
).id;

function formatApproxWords(tokens: number, locale: UiLocale = "en"): string {
  const words = tokens / TOKENS_PER_WORD;
  const step = words >= 10_000 ? 1_000 : 100;
  return (Math.round(words / step) * step).toLocaleString(locale === "zh-CN" ? "zh-CN" : "en-US");
}

/** Warning copy when the selected sources exceed the studio context budget, else null. */
export function getStudioContextWarning(
  sources: ContextBudgetSource[],
  locale: UiLocale = "en"
): StudioContextWarning | null {
  const assessment = assessStudioContextBudget(sources, CONSERVATIVE_MODEL_ID);
  if (assessment.unknownSizeCount > 0) {
    return {
      title: translate(locale, "studio.guard.processingTitle"),
      message:
        assessment.unknownSizeCount === 1
          ? translate(locale, "studio.guard.processingMessageOne")
          : translate(locale, "studio.guard.processingMessageMany", {
              count: assessment.unknownSizeCount,
            }),
    };
  }
  if (!assessment.exceedsBudget) return null;
  return {
    title: translate(locale, "studio.guard.largeSelectionTitle"),
    message: translate(locale, "studio.guard.largeSelectionMessage", {
      estimated: formatApproxWords(assessment.estimatedTokens, locale),
      budget: formatApproxWords(assessment.budgetTokens, locale),
    }),
  };
}

/**
 * Warns before scheduling a studio job whose selected sources exceed the context budget.
 * Resolves true to proceed, false when the user goes back to adjust their selection.
 */
export async function confirmStudioContextBudget(
  ctx: Pick<CreateFlowContext, "confirm"> & { sources: ContextBudgetSource[] },
  locale: UiLocale = "en"
): Promise<boolean> {
  const warning = getStudioContextWarning(ctx.sources, locale);
  if (!warning || !ctx.confirm) return true;
  return ctx.confirm(warning.title, warning.message, {
    confirmText: translate(locale, "studio.guard.generateAnyway"),
    cancelText: translate(locale, "studio.guard.adjustSources"),
    variant: "warning",
  });
}
