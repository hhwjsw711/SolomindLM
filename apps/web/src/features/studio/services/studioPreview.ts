import type { UiLocale } from "@/shared/i18n/locales";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { translate } from "@/shared/i18n/translate";
import { getReportSubtitle, normalizeReportTypeId } from "@/shared/types/reportTypes";

const DIFFICULTY_KEYS: Record<string, TranslationKey> = {
  easy: "studio.opt.easy",
  medium: "studio.opt.medium",
  hard: "studio.opt.hard",
};

function localizeStudioDifficulty(difficulty: string | undefined, locale: UiLocale = "en"): string {
  const normalized = (difficulty || "medium").toLowerCase();
  const key = DIFFICULTY_KEYS[normalized];
  if (key) return translate(locale, key);
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

const DEFAULT_STUDIO_TITLE_KEYS: Record<string, TranslationKey> = {
  Flashcards: "studio.tool.flashcards",
  Quiz: "studio.tool.quiz",
  "Written Questions": "studio.tool.writtenQuestions",
  "Mind Map": "studio.tool.mindmap",
  "Audio Overview": "studio.tool.audio",
  Infographic: "studio.tool.infographic",
  Report: "studio.preview.report",
  Spreadsheet: "studio.preview.spreadsheet",
  "Deep Research": "studio.preview.deepResearch",
  "Literature Review": "studio.reportType.literature_review",
};

/**
 * Localizes exact default English studio titles (including legacy DB rows) for display in non-English locales.
 */
export function localizeStudioDefaultTitle(
  title: string | undefined,
  locale: UiLocale = "en"
): string {
  if (!title) return "";
  if (locale === "en") return title;
  const trimmed = title.trim();
  const key = DEFAULT_STUDIO_TITLE_KEYS[trimmed];
  if (key) return translate(locale, key);
  const evidenceMatch = /^(.+): Evidence Table$/.exec(trimmed);
  if (evidenceMatch) {
    return translate(locale, "studio.preview.evidenceTableSuffix", {
      title: localizeStudioDefaultTitle(evidenceMatch[1], locale),
    });
  }
  return title;
}

const SPREADSHEET_TYPE_KEYS: Record<string, TranslationKey> = {
  data_extraction: "studio.sheetType.data_extraction",
  comparison_table: "studio.sheetType.comparison_table",
  timeline: "studio.sheetType.timeline",
  financial_summary: "studio.sheetType.financial_summary",
  custom: "studio.sheetType.custom",
  literature_review: "studio.sheetType.literature_review",
};

export function formatSpreadsheetTypeLabel(
  spreadsheetType: string,
  locale: UiLocale = "en"
): string {
  const key = SPREADSHEET_TYPE_KEYS[spreadsheetType];
  return translate(locale, key ?? "studio.preview.spreadsheet");
}

function formatAudioDurationForListSubtitle(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "";
  const s = Math.max(0, Math.round(seconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export function formatReportPreview(
  reportTypeRaw: string | undefined,
  status: string | undefined,
  locale: UiLocale = "en",
  includeGeneratingSuffix = false
): string {
  const reportType = normalizeReportTypeId(reportTypeRaw || "custom");
  const subtitle = getReportSubtitle(reportType, locale);
  if (status === "failed") return `${subtitle} · ${translate(locale, "studio.preview.failed")}`;
  if (
    includeGeneratingSuffix &&
    (status === "generating" ||
      status === "mapping" ||
      status === "collapsing" ||
      status === "reducing")
  ) {
    return `${subtitle} · ${translate(locale, "studio.preview.generating")}`;
  }
  return subtitle;
}

export function formatFlashcardPreview(
  count: number,
  difficultyRaw: string | undefined,
  status: string | undefined,
  locale: UiLocale = "en"
): string {
  const difficulty = localizeStudioDifficulty(difficultyRaw, locale);
  if (status === "failed") {
    const base = translate(locale, "studio.preview.flashcardsMany", { count, difficulty });
    return `${base} · ${translate(locale, "studio.preview.failed")}`;
  }
  return translate(
    locale,
    count === 1 ? "studio.preview.flashcardsOne" : "studio.preview.flashcardsMany",
    { count, difficulty }
  );
}

export function formatQuestionsPreview(
  count: number,
  difficultyRaw: string | undefined,
  status: string | undefined,
  locale: UiLocale = "en"
): string {
  const difficulty = localizeStudioDifficulty(difficultyRaw, locale);
  if (status === "failed") {
    const base = translate(locale, "studio.preview.questionsMany", { count, difficulty });
    return `${base} · ${translate(locale, "studio.preview.failed")}`;
  }
  return translate(
    locale,
    count === 1 ? "studio.preview.questionsOne" : "studio.preview.questionsMany",
    { count, difficulty }
  );
}

export function formatMindMapPreview(status: string | undefined, locale: UiLocale = "en"): string {
  const label = translate(locale, "studio.tool.mindmap");
  if (status === "failed") return `${label} · ${translate(locale, "studio.preview.failed")}`;
  return label;
}

export function formatAudioOverviewPreview(
  status: string | undefined,
  durationSecondsRaw: unknown,
  locale: UiLocale = "en"
): string {
  const label = translate(locale, "studio.tool.audio");
  if (
    status === "generating" ||
    status === "mapping" ||
    status === "collapsing" ||
    status === "reducing" ||
    status === "synthesizing"
  ) {
    return label;
  }
  if (status === "failed") return `${label} · ${translate(locale, "studio.preview.failed")}`;
  const dur =
    typeof durationSecondsRaw === "number" && Number.isFinite(durationSecondsRaw)
      ? durationSecondsRaw
      : null;
  if (dur != null && dur >= 0) {
    return `${label} · ${formatAudioDurationForListSubtitle(dur)}`;
  }
  return label;
}

export function formatInfographicPreview(
  status: string | undefined,
  locale: UiLocale = "en"
): string {
  const label = translate(locale, "studio.tool.infographic");
  if (
    status === "generating" ||
    status === "mapping" ||
    status === "collapsing" ||
    status === "reducing"
  ) {
    return `${label} · ${translate(locale, "studio.preview.generating")}`;
  }
  if (status === "failed") return `${label} · ${translate(locale, "studio.preview.failed")}`;
  return label;
}

export function formatSpreadsheetPreview(
  spreadsheetTypeRaw: string | undefined,
  status: string | undefined,
  locale: UiLocale = "en",
  includeGeneratingSuffix = false
): string {
  const typeLabel = formatSpreadsheetTypeLabel(spreadsheetTypeRaw || "custom", locale);
  if (includeGeneratingSuffix && status === "generating") {
    return `${translate(locale, "studio.preview.spreadsheet")} · ${translate(locale, "studio.preview.generating")}`;
  }
  if (includeGeneratingSuffix && status === "failed") {
    return `${translate(locale, "studio.preview.spreadsheet")} · ${translate(locale, "studio.preview.failed")}`;
  }
  const base = translate(locale, "studio.preview.spreadsheetFormat", { type: typeLabel });
  if (status === "failed") return `${base} · ${translate(locale, "studio.preview.failed")}`;
  return base;
}

export function formatUserNotePreview(
  isChat: boolean,
  content: string | undefined,
  locale: UiLocale = "en"
): string {
  if (isChat) return translate(locale, "studio.preview.savedChat");
  return content?.substring(0, 100) || translate(locale, "studio.preview.emptyNote");
}
