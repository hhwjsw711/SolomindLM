import { api } from "@convex/_generated/api";
import type { Id } from "@convex/_generated/dataModel";
import { useAction, useMutation } from "convex/react";
import { useCallback, useMemo } from "react";
import type { UiLocale } from "@/shared/i18n/locales";
import { useI18n } from "@/shared/i18n/useI18n";
import type { ReportNote } from "@/shared/types/index";
import { normalizeReportTypeId } from "@/shared/types/reportTypes";
import { patchNoteInNotesCache, removeNoteFromNotesCache } from "./notesCache";
import { formatReportPreview, localizeStudioDefaultTitle } from "./studioPreview";

export interface CreateReportParams {
  notebookId: string;
  documentIds: string[];
  reportType: string;
  customPrompt?: string;
}

export interface CreateReportResponse {
  reportId: string;
  status: string;
  note: ReportNote;
}

/**
 * Map a database report response to the frontend ReportNote interface with proper preview
 */
function mapDatabaseReportToNote(dbReport: any, locale: UiLocale = "en"): ReportNote {
  const reportType = normalizeReportTypeId(
    dbReport.reportType || dbReport.metadata?.reportType || "custom"
  );
  const preview = formatReportPreview(reportType, dbReport.status, locale, true);

  return {
    id: dbReport.id ?? dbReport._id,
    title: localizeStudioDefaultTitle(dbReport.title, locale),
    preview,
    type: "report",
    content: dbReport.content || "",
    status: dbReport.status,
    metadata: {
      reportType,
      documentIds: dbReport.metadata?.documentIds || [],
      phase: dbReport.metadata?.phase,
      error: dbReport.metadata?.error,
      chunksProcessed: dbReport.metadata?.chunksProcessed,
    },
  };
}

/**
 * Create a new report and queue generation
 */
export function useCreateReport() {
  const { locale } = useI18n();
  const schedule = useAction(api.studio.scheduling.reports.scheduleReport);

  return async (params: CreateReportParams): Promise<CreateReportResponse> => {
    const result = await schedule({
      notebookId: params.notebookId as Id<"notebooks">,
      documentIds: params.documentIds as Id<"documents">[],
      reportType: params.reportType,
      customPrompt: params.customPrompt,
    });

    return {
      reportId: result.reportId,
      status: result.status,
      note: mapDatabaseReportToNote(
        {
          ...result.report,
          _id: result.reportId,
          reportType: params.reportType,
          metadata: { documentIds: params.documentIds },
        },
        locale
      ),
    };
  };
}

/**
 * Update a report (e.g. title or content) with optimistic update
 */
export function useUpdateReport() {
  const updateMutation = useMutation(api.studio.reports.index.update);
  const update = useMemo(
    () =>
      updateMutation.withOptimisticUpdate((localStore, { id, ...updates }) => {
        patchNoteInNotesCache(localStore, id, updates);
      }),
    [updateMutation]
  );

  return useCallback(
    async (reportId: string, updates: { title?: string; content?: string }) => {
      await update({
        id: reportId as Id<"reports">,
        ...updates,
      });
    },
    [update]
  );
}

/**
 * Delete a report by ID with optimistic update
 */
export function useDeleteReport() {
  const removeMutation = useMutation(api.studio.reports.index.remove);
  const remove = useMemo(
    () =>
      removeMutation.withOptimisticUpdate((localStore, { id }) => {
        removeNoteFromNotesCache(localStore, id);
      }),
    [removeMutation]
  );

  return useCallback(
    async (reportId: string) => {
      await remove({ id: reportId as Id<"reports"> });
    },
    [remove]
  );
}
