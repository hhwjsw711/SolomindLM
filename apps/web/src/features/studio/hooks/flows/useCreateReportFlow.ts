import { useCallback } from "react";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import type { Note } from "@/shared/types/index";
import { getReportSubtitle } from "@/shared/types/reportTypes";
import { useCreateReport } from "../../services/reportsApi";
import { useStudioGenerationCatch } from "../useStudioGenerationCatch";
import { confirmStudioContextBudget } from "./studioContextGuard";
import { getStudioGenerationBlocker } from "./studioGenerationGuard";
import type { CreateFlowContext } from "./types";

export function useCreateReportFlow(ctx: CreateFlowContext) {
  const createReport = useCreateReport();
  const catchGenerationError = useStudioGenerationCatch();
  const { locale, t } = useI18n();
  const { error: showErrorToast } = useToast();

  return useCallback(
    async (formatId: string, customPrompt?: string) => {
      const selectedDocumentIds = ctx.sources.filter((s) => s.selected).map((s) => s.id);
      if (selectedDocumentIds.length === 0) {
        if (ctx.confirm) {
          await ctx.confirm(t("studio.flow.noSourcesTitle"), t("studio.flow.noSources.report"), {
            variant: "warning",
          });
        }
        return;
      }
      const blocker = getStudioGenerationBlocker(ctx, locale);
      if (blocker) {
        showErrorToast(blocker);
        return;
      }
      if (!(await confirmStudioContextBudget(ctx, locale))) {
        return;
      }

      const titles: Record<string, string> = {
        briefing: t("studio.flow.placeholder.briefingDocument"),
        study_guide: t("studio.customize.report.format.study_guide.title"),
        blog_post: t("studio.customize.report.format.blog_post.title"),
        summary: t("studio.customize.report.format.summary.title"),
        technical_report: t("studio.customize.report.format.technical_report.title"),
        concept_explainer: t("studio.customize.report.format.concept_explainer.title"),
        methodology_overview: t("studio.customize.report.format.methodology_overview.title"),
        custom: t("studio.flow.placeholder.customReport"),
      };

      const placeholderId = Math.random().toString(36).slice(2, 11);
      const newNote: Note = {
        id: placeholderId,
        title: titles[formatId] || t("studio.flow.placeholder.newReport"),
        preview: getReportSubtitle(formatId, locale),
        type: "report",
        content: "",
        status: "generating",
        metadata: { reportType: formatId, documentIds: selectedDocumentIds },
      };

      ctx.onAddNote(newNote);

      try {
        const { note } = await createReport({
          notebookId: ctx.notebookId!,
          documentIds: selectedDocumentIds,
          reportType: formatId,
          customPrompt,
        });

        if (ctx.onUpdateNoteFull) {
          ctx.onUpdateNoteFull(placeholderId, note);
        }
      } catch (error) {
        await catchGenerationError(error, {
          placeholderId,
          onDeleteNote: ctx.onDeleteNote,
          toastMessage: t("studio.flow.startFailed.report"),
          devLabel: "Failed to create report",
        });
      }
    },
    [ctx, createReport, catchGenerationError, showErrorToast, locale, t]
  );
}
