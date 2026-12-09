import type { UiLocale } from "@/shared/i18n/locales";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { translate } from "@/shared/i18n/translate";
import {
  extractSearchQueriesFromDetails,
  parseResearchStepMetadata,
  type ResearchStep,
} from "../components/researchStepTypes";

/** Steps shown in the deep research chat timeline. */
const VISIBLE_DEEP_RESEARCH_STEP_TYPES = new Set(["searching", "generating_report"]);

const deepResearchStepKeys: Record<string, { title: TranslationKey; description: TranslationKey }> =
  {
    searching: {
      title: "research.deepStep.searching.title",
      description: "research.deepStep.searching.desc",
    },
    generating_report: {
      title: "research.deepStep.generating_report.title",
      description: "research.deepStep.generating_report.desc",
    },
  };

export interface SubQuestionForSteps {
  searchQueries: string[];
}

export function mapDeepResearchSteps(
  stepsData: Array<{
    stepType: string;
    status: string;
    details?: string;
    metadata?: unknown;
  }>,
  subQuestions: SubQuestionForSteps[],
  locale: UiLocale = "en"
): ResearchStep[] {
  const planningQueries = subQuestions.flatMap((sq) =>
    sq.searchQueries.filter((q) => q.trim().length > 0)
  );

  return stepsData
    .filter((step) => VISIBLE_DEEP_RESEARCH_STEP_TYPES.has(step.stepType))
    .map((step) => {
      const { searchQueries, papersFound } = parseResearchStepMetadata(step.metadata);
      const detailsQueries = step.details
        ? extractSearchQueriesFromDetails(step.details)
        : undefined;
      const resolvedQueries =
        step.stepType === "searching" && planningQueries.length > 0
          ? planningQueries
          : (searchQueries ?? detailsQueries);
      const keys = deepResearchStepKeys[step.stepType];

      return {
        type: step.stepType,
        status: step.status as ResearchStep["status"],
        title: keys ? translate(locale, keys.title) : step.stepType,
        description: keys ? translate(locale, keys.description) : "",
        details: step.details?.trim() === "Report generation complete" ? undefined : step.details,
        searchQueries: resolvedQueries,
        papersFound,
      };
    });
}
