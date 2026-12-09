import { api } from "@convex/_generated/api";
import type { Id } from "@convex/_generated/dataModel";
import { useQuery } from "convex/react";
import { useMemo } from "react";
import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import { useI18n } from "@/shared/i18n/useI18n";
import type { Note } from "@/shared/types/index";
import { pickStudioGenerationFields } from "../utils/studioGenerationLabels";
import {
  formatAudioOverviewPreview,
  formatFlashcardPreview,
  formatInfographicPreview,
  formatMindMapPreview,
  formatQuestionsPreview,
  formatReportPreview,
  formatSpreadsheetPreview,
  formatUserNotePreview,
  localizeStudioDefaultTitle,
} from "./studioPreview";

function arrayCount(data: unknown, summaryCount: unknown): number {
  if (Array.isArray(data)) return data.length;
  if (typeof summaryCount === "number" && Number.isFinite(summaryCount)) return summaryCount;
  return 0;
}

function normalizeMindMapNodeData(rawData: any, fallbackTitle: string, locale: UiLocale) {
  const maybeWrapped = rawData?.nodeData?.nodeData ?? rawData?.nodeData ?? rawData;
  const normalized = maybeWrapped && typeof maybeWrapped === "object" ? { ...maybeWrapped } : {};

  if (typeof normalized.topic !== "string" || normalized.topic.trim().length === 0) {
    normalized.topic = fallbackTitle || translate(locale, "studio.tool.mindmap");
  }
  if (typeof normalized.id !== "string" || normalized.id.trim().length === 0) {
    normalized.id = "root";
  }

  return normalized;
}

/**
 * Map a raw database note (with _type discriminator) to the frontend Note interface
 */
export function mapDatabaseNoteToNote(dbNote: any, locale: UiLocale = "en"): Note {
  const { _type } = dbNote;
  const resolvedLocale: UiLocale = locale === "zh-CN" ? "zh-CN" : "en";
  const displayTitle = localizeStudioDefaultTitle(dbNote.title, resolvedLocale);

  switch (_type) {
    case "report":
      return {
        id: dbNote._id,
        title: displayTitle,
        preview: formatReportPreview(
          dbNote.reportType || dbNote.metadata?.reportType,
          dbNote.status,
          resolvedLocale
        ),
        type: "report",
        content: dbNote.content || "",
        status: dbNote.status,
        metadata: {
          reportType: dbNote.reportType || dbNote.metadata?.reportType || "custom",
          documentIds: dbNote.metadata?.documentIds || [],
          error: dbNote.metadata?.error,
          chunksProcessed: dbNote.metadata?.chunksProcessed,
          ...pickStudioGenerationFields(dbNote.metadata),
        },
      };

    case "flashcard": {
      const cardCount = arrayCount(dbNote.cardsData, dbNote._cardsCount);
      return {
        id: dbNote._id,
        title: displayTitle,
        preview: formatFlashcardPreview(
          cardCount,
          dbNote.metadata?.difficulty,
          dbNote.status,
          resolvedLocale
        ),
        type: "flashcard",
        flashcards: dbNote.cardsData || [],
        status: dbNote.status,
        metadata: {
          difficulty: dbNote.metadata?.difficulty || "medium",
          cardCount,
          topic: dbNote.metadata?.topic,
          error: dbNote.metadata?.error,
          ...pickStudioGenerationFields(dbNote.metadata),
        },
      };
    }

    case "quiz": {
      const questionCount = arrayCount(dbNote.questionsData, dbNote._questionsCount);
      return {
        id: dbNote._id,
        title: displayTitle,
        preview: formatQuestionsPreview(
          questionCount,
          dbNote.metadata?.difficulty,
          dbNote.status,
          resolvedLocale
        ),
        type: "quiz",
        questions: dbNote.questionsData || [],
        status: dbNote.status,
        metadata: {
          questionCount,
          difficulty: dbNote.metadata?.difficulty || "medium",
          focusArea: dbNote.metadata?.focusArea,
          error: dbNote.metadata?.error,
          ...pickStudioGenerationFields(dbNote.metadata),
        },
      };
    }

    case "mindmap": {
      const nodeData = normalizeMindMapNodeData(dbNote.data, displayTitle, resolvedLocale);
      return {
        id: dbNote._id,
        title: displayTitle,
        preview: formatMindMapPreview(dbNote.status, resolvedLocale),
        type: "mindmap",
        mindMapData: { nodeData },
        content: JSON.stringify(dbNote.data),
        status: dbNote.status,
        metadata: {
          error: dbNote.metadata?.error,
          documentIds: Array.isArray(dbNote.metadata?.documentIds)
            ? dbNote.metadata.documentIds.filter(
                (id: unknown): id is string => typeof id === "string"
              )
            : undefined,
          ...pickStudioGenerationFields(dbNote.metadata),
        },
      };
    }

    case "audioOverview":
      return {
        id: dbNote._id,
        title: displayTitle,
        preview: formatAudioOverviewPreview(
          dbNote.status,
          dbNote.metadata?.durationSeconds,
          resolvedLocale
        ),
        type: "audioOverview",
        audioUrl: dbNote.audioUrl || "",
        transcript: dbNote.transcript || "",
        status: dbNote.status,
        metadata: dbNote.metadata,
      };

    case "infographic":
      return {
        id: dbNote._id,
        title: displayTitle,
        preview: formatInfographicPreview(dbNote.status, resolvedLocale),
        type: "infographic",
        imageUrl: dbNote.data?.imageUrl || dbNote._imageUrl || "",
        prompt: dbNote.data?.prompt || "",
        status: dbNote.status,
        metadata: {
          sourceDocumentIds: dbNote.data?.metadata?.sourceDocumentIds || [],
          generatedAt: dbNote.data?.metadata?.generatedAt,
          customPrompt: dbNote.metadata?.customPrompt,
          orientation: dbNote.metadata?.orientation,
          visualStyle: dbNote.metadata?.visualStyle,
          detailLevel: dbNote.metadata?.detailLevel,
          error: dbNote.metadata?.error,
          ...pickStudioGenerationFields(dbNote.metadata),
        },
      };

    case "spreadsheet":
      return {
        id: dbNote._id,
        title: displayTitle,
        preview: formatSpreadsheetPreview(
          dbNote.metadata?.spreadsheetType,
          dbNote.status,
          resolvedLocale
        ),
        type: "spreadsheet",
        content: typeof dbNote.data === "string" ? dbNote.data : dbNote.data?.content || "",
        status: dbNote.status,
        metadata: {
          spreadsheetType: dbNote.metadata?.spreadsheetType || "custom",
          documentIds: dbNote.metadata?.documentIds || [],
          error: dbNote.metadata?.error,
          customPrompt: dbNote.metadata?.customPrompt,
          ...pickStudioGenerationFields(dbNote.metadata),
        },
      };

    case "writtenQuestions": {
      const questionCount = arrayCount(dbNote.questionsData, dbNote._questionsCount);
      return {
        id: dbNote._id,
        title: displayTitle,
        preview: formatQuestionsPreview(
          questionCount,
          dbNote.metadata?.difficulty,
          dbNote.status,
          resolvedLocale
        ),
        type: "writtenQuestions",
        questions: dbNote.questionsData || [],
        status: dbNote.status,
        metadata: {
          questionCount,
          difficulty: dbNote.metadata?.difficulty || "medium",
          questionType: dbNote.questionType || "short",
          focusArea: dbNote.metadata?.focusArea,
          totalPoints: dbNote.metadata?.totalPoints,
          error: dbNote.metadata?.error,
          ...pickStudioGenerationFields(dbNote.metadata),
        },
      };
    }

    case "note":
      return {
        id: dbNote._id,
        title: dbNote.title,
        preview: formatUserNotePreview(dbNote.type === "chat", dbNote.content, resolvedLocale),
        type: "note",
        noteType: dbNote.type || "chat",
        content: dbNote.content,
        messages: dbNote.messages,
        status: dbNote.status,
        metadata: {
          messageCount: dbNote.messageCount,
          conversationId: dbNote.conversationId,
          savedAt: new Date(dbNote.createdAt).toISOString(),
          ...dbNote.metadata,
        },
      };

    default:
      throw new Error(`Unknown note type: ${_type}`);
  }
}

const EMPTY_NOTES: Note[] = [];

/**
 * Load all studio notes for a notebook using a SINGLE unified query.
 */
export function useNotes(notebookId: string | null, types?: string[]): Note[] {
  const { locale } = useI18n();
  const notes = useQuery(
    api.notes.index.list,
    notebookId ? { notebookId: notebookId as Id<"notebooks">, types } : "skip"
  );

  return useMemo(
    () => notes?.map((note: unknown) => mapDatabaseNoteToNote(note, locale)) ?? EMPTY_NOTES,
    [notes, locale]
  );
}

/**
 * Load full studio note content when opening a saved item from the list.
 */
export function useNoteDetail(type: string | null, noteId: string | null) {
  const { locale } = useI18n();
  const note = useQuery(api.notes.index.get, type && noteId ? { type, id: noteId as any } : "skip");
  return {
    note: note ? mapDatabaseNoteToNote(note, locale) : null,
    isLoading: note === undefined && Boolean(type && noteId),
  };
}
