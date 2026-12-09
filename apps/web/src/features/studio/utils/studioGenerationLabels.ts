import type { UiLocale } from "@/shared/i18n/locales";
import type { TranslationKey } from "@/shared/i18n/messages/en";
import { translate } from "@/shared/i18n/translate";
import type { Note, StudioGenerationMetadata } from "@/shared/types/index";

const STUDIO_STEP_KEYS: Record<string, TranslationKey> = {
  "Initializing...": "studio.gen.step.initializing",
  "Loading documents...": "studio.gen.step.loadingDocuments",
  "Processing content...": "studio.gen.step.processingContent",
  "Building mind map structure...": "studio.gen.step.buildingMindMap",
  "Saving results...": "studio.gen.step.savingResults",
  "Selecting best flashcards...": "studio.gen.step.selectingFlashcards",
  "Checking answers against your sources...": "studio.gen.step.checkingAnswers",
  "Selecting best questions...": "studio.gen.step.selectingQuestions",
  "Consolidating data...": "studio.gen.step.consolidatingData",
  "Generating spreadsheet...": "studio.gen.step.generatingSpreadsheet",
  "Consolidating content...": "studio.gen.step.consolidatingContent",
  "Writing dialogue script...": "studio.gen.step.writingDialogue",
  "Uploading audio...": "studio.gen.step.uploadingAudio",
  "Generating question options...": "studio.gen.step.generatingOptions",
  "Synthesizing audio...": "studio.gen.step.synthesizingAudio",
  "Synthesizing content...": "studio.gen.step.synthesizingContent",
  "Generating final report...": "studio.gen.step.generatingFinalReport",
};

function localizeStudioGenerationStep(step: string | undefined, locale: UiLocale): string {
  const trimmed = step?.trim();
  if (!trimmed) return translate(locale, "studio.gen.starting");
  const key = STUDIO_STEP_KEYS[trimmed];
  return key ? translate(locale, key) : trimmed;
}

/**
 * Extract persisted studio job progress fields from raw Convex `metadata`.
 */
export function pickStudioGenerationFields(raw: unknown): StudioGenerationMetadata {
  const m = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const mapResults = m.mapResults;
  let completedMapTasks: number | undefined;
  if (typeof m.completedMapTasks === "number") {
    completedMapTasks = m.completedMapTasks;
  } else if (mapResults && typeof mapResults === "object" && !Array.isArray(mapResults)) {
    completedMapTasks = Object.keys(mapResults as object).length;
  }

  const out: StudioGenerationMetadata = {};
  if (typeof m.phase === "string") out.phase = m.phase;
  if (typeof m.progress === "number" && !Number.isNaN(m.progress)) {
    out.progress = m.progress;
  }
  if (typeof m.currentStep === "string") out.currentStep = m.currentStep;
  if (typeof m.totalMapTasks === "number") out.totalMapTasks = m.totalMapTasks;
  if (completedMapTasks !== undefined) out.completedMapTasks = completedMapTasks;
  return out;
}

export interface StudioGeneratingListLines {
  primary: string;
  progressPercent: number | null;
}

/**
 * Copy for the Studio saved-note row while `status === "generating"`.
 */
export function getStudioGeneratingListLines(
  note: Note,
  locale: UiLocale = "en"
): StudioGeneratingListLines {
  const meta = "metadata" in note ? note.metadata : undefined;
  const gen = pickStudioGenerationFields(meta);
  const primary = localizeStudioGenerationStep(gen.currentStep, locale);
  const progressPercent =
    typeof gen.progress === "number" && gen.progress >= 0 && gen.progress <= 100
      ? Math.round(gen.progress)
      : null;
  return {
    primary,
    progressPercent,
  };
}
