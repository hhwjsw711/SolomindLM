import type { UiLocale } from "@/shared/i18n/locales";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { translate } from "@/shared/i18n/translate";

const ACTIVITY_DETAIL_KEYS: Record<string, TranslationKey> = {
  "Generating response...": "chat.activity.detail.generatingResponse",
  "Planning searches…": "chat.activity.detail.planningSearches",
  "Planning searches...": "chat.activity.detail.planningSearches",
  "Searching your materials…": "chat.activity.detail.searchingMaterials",
  "Searching your materials...": "chat.activity.detail.searchingMaterials",
  "Formulating answer...": "chat.activity.detail.formulatingAnswer",
  "Running approved research…": "chat.activity.runningApprovedResearch",
  "Running approved research...": "chat.activity.runningApprovedResearch",
};

export function localizeActivityDetail(detail: string, locale: UiLocale): string {
  const trimmed = detail.trim();
  if (!trimmed || locale === "en") return trimmed;
  const key = ACTIVITY_DETAIL_KEYS[trimmed];
  return key ? translate(locale, key) : trimmed;
}

const CONFIDENCE_LEVEL_KEYS: Record<string, TranslationKey> = {
  low: "chat.activity.grounding.confidenceLow",
  medium: "chat.activity.grounding.confidenceMedium",
  high: "chat.activity.grounding.confidenceHigh",
};

export function localizeGroundingMessage(message: string, locale: UiLocale): string {
  const trimmed = message.trim();
  if (!trimmed || locale === "en") return trimmed;
  if (
    trimmed ===
    "Note: Automated check suggests the answer may be only loosely aligned with cited passages"
  ) {
    return translate(locale, "chat.activity.grounding.looselyAligned");
  }
  if (trimmed === "Note: This response may not be fully grounded in your documents") {
    return translate(locale, "chat.activity.grounding.notFullyGrounded");
  }
  const confMatch = /^Response confidence:\s*(low|medium|high)$/i.exec(trimmed);
  if (confMatch) {
    const levelKey = CONFIDENCE_LEVEL_KEYS[confMatch[1].toLowerCase()];
    return translate(locale, "chat.activity.grounding.confidence", {
      level: levelKey ? translate(locale, levelKey) : confMatch[1],
    });
  }
  return trimmed;
}

export function localizeGroundingIssue(issue: string, locale: UiLocale): string {
  const trimmed = issue.trim();
  if (!trimmed || locale === "en") return trimmed;
  if (trimmed === "Low confidence in source coverage") {
    return translate(locale, "chat.activity.grounding.issue.lowCoverage");
  }
  if (trimmed === "No citations found in response") {
    return translate(locale, "chat.activity.grounding.issue.noCitations");
  }
  const invalidCitation = /^Invalid citation \[(\d+)\] - only (\d+) sources provided$/.exec(
    trimmed
  );
  if (invalidCitation) {
    return translate(locale, "chat.activity.grounding.issue.invalidCitation", {
      index: invalidCitation[1],
      total: invalidCitation[2],
    });
  }
  const uncertain = /^Response contains uncertain language: "(.+)"$/.exec(trimmed);
  if (uncertain) {
    return translate(locale, "chat.activity.grounding.issue.uncertainLanguage", {
      phrase: uncertain[1],
    });
  }
  const partialSources = /^Note: Only (\d+) of (\d+) sources cited$/.exec(trimmed);
  if (partialSources) {
    return translate(locale, "chat.activity.grounding.issue.partialSources", {
      cited: partialSources[1],
      total: partialSources[2],
    });
  }
  const lowSim =
    /^Response may not be grounded in cited sources \(similarity: ([0-9.]+), threshold: ([0-9.]+)\)$/.exec(
      trimmed
    );
  if (lowSim) {
    return translate(locale, "chat.activity.grounding.issue.lowSimilarity", {
      similarity: lowSim[1],
      threshold: lowSim[2],
    });
  }
  return trimmed;
}

const RESEARCH_SOURCE_TYPE_KEYS: Record<string, TranslationKey> = {
  web: "research.sourceType.web",
  academic: "research.sourceType.academic",
  notebook: "research.sourceType.notebook",
  news: "research.sourceType.news",
  finance: "research.sourceType.finance",
};

export function localizeResearchSourceType(sourceType: string, locale: UiLocale): string {
  const trimmed = sourceType.trim();
  if (!trimmed || locale === "en") return trimmed;
  const key = RESEARCH_SOURCE_TYPE_KEYS[trimmed.toLowerCase()];
  return key ? translate(locale, key) : trimmed;
}

export function localizeRetrievalBadge(badgeLabel: string, locale: UiLocale): string {
  if (locale === "en") return badgeLabel;
  if (badgeLabel === "WEB") return translate(locale, "chat.source.typeWeb");
  if (badgeLabel === "TEXT") return translate(locale, "chat.source.typeText");
  return badgeLabel;
}
