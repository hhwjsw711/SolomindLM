import type { UiLocale } from "@/shared/i18n/locales";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { translate } from "@/shared/i18n/translate";

/**
 * Report type definitions and utilities
 */

interface ReportTypeConfig {
  id: string;
  labelKey: TranslationKey;
}

const REPORT_TYPES: Record<string, ReportTypeConfig> = {
  custom: { id: "custom", labelKey: "studio.reportType.custom" },
  briefing: { id: "briefing", labelKey: "studio.reportType.briefing" },
  study_guide: { id: "study_guide", labelKey: "studio.reportType.study_guide" },
  blog_post: { id: "blog_post", labelKey: "studio.reportType.blog_post" },
  summary: { id: "summary", labelKey: "studio.reportType.summary" },
  technical_report: { id: "technical_report", labelKey: "studio.reportType.technical_report" },
  concept_explainer: { id: "concept_explainer", labelKey: "studio.reportType.concept_explainer" },
  methodology_overview: {
    id: "methodology_overview",
    labelKey: "studio.reportType.methodology_overview",
  },
  literature_review: { id: "literature_review", labelKey: "studio.reportType.literature_review" },
};

/**
 * Normalize report type ID (handle various formats)
 */
export function normalizeReportTypeId(reportTypeId: string): string {
  if (!reportTypeId) return "custom";

  if (reportTypeId in REPORT_TYPES) {
    return reportTypeId;
  }

  const normalized = reportTypeId.toLowerCase().replace(/\s+/g, "_");
  if (normalized in REPORT_TYPES) {
    return normalized;
  }

  return "custom";
}

function getReportTypeDisplayName(reportTypeId: string, locale: UiLocale = "en"): string {
  const normalized = normalizeReportTypeId(reportTypeId);
  const config = REPORT_TYPES[normalized];
  return config ? translate(locale, config.labelKey) : translate(locale, "studio.preview.report");
}

export function isLiteratureReviewReportType(reportTypeId: string): boolean {
  return normalizeReportTypeId(reportTypeId) === "literature_review";
}

/**
 * Get the subtitle for a report item
 */
export function getReportSubtitle(reportTypeId: string, locale: UiLocale = "en"): string {
  const normalized = normalizeReportTypeId(reportTypeId);
  if (normalized === "literature_review") {
    return translate(locale, "studio.reportType.literature_review");
  }
  const displayName = getReportTypeDisplayName(normalized, locale);
  return translate(locale, "studio.preview.reportFormat", { type: displayName });
}
