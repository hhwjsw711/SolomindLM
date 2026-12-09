import { useCallback } from "react";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import type { Note, SpreadsheetNote } from "@/shared/types/index";
import type { SpreadsheetConfig } from "../../components/CustomizeSpreadsheetsModal";
import { getSpreadsheetTypeLabel, useCreateSpreadsheet } from "../../services/spreadsheetsApi";
import { useStudioGenerationCatch } from "../useStudioGenerationCatch";
import { confirmStudioContextBudget } from "./studioContextGuard";
import { getStudioGenerationBlocker } from "./studioGenerationGuard";
import type { CreateFlowContext } from "./types";

export function useCreateSpreadsheetFlow(ctx: CreateFlowContext) {
  const createSpreadsheet = useCreateSpreadsheet();
  const catchGenerationError = useStudioGenerationCatch();
  const { locale, t } = useI18n();
  const { error: showErrorToast } = useToast();

  return useCallback(
    async (config: SpreadsheetConfig) => {
      const selectedDocumentIds = ctx.sources.filter((s) => s.selected).map((s) => s.id);
      if (selectedDocumentIds.length === 0) {
        if (ctx.confirm) {
          await ctx.confirm(
            t("studio.flow.noSourcesTitle"),
            t("studio.flow.noSources.spreadsheet"),
            { variant: "warning" }
          );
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

      const typeLabel = getSpreadsheetTypeLabel(config.spreadsheetType, locale);
      const spreadsheetTitle = t("studio.flow.placeholder.spreadsheetTitle");

      const placeholderId = Math.random().toString(36).slice(2, 11);
      const newNote: Note = {
        id: placeholderId,
        title: spreadsheetTitle,
        preview: `${spreadsheetTitle} • ${typeLabel}`,
        type: "spreadsheet",
        content: "",
        status: "generating",
        metadata: {
          spreadsheetType: config.spreadsheetType,
          documentIds: selectedDocumentIds,
          customPrompt: config.customPrompt,
        },
      };

      ctx.onAddNote(newNote);

      try {
        const { spreadsheetId, spreadsheet } = await createSpreadsheet({
          notebookId: ctx.notebookId!,
          documentIds: selectedDocumentIds,
          title: spreadsheetTitle,
          spreadsheetType: config.spreadsheetType,
          customPrompt: config.customPrompt,
        });

        const initialNote: SpreadsheetNote = {
          ...spreadsheet,
          id: spreadsheetId,
          status: (spreadsheet.status ?? "generating") as SpreadsheetNote["status"],
        };

        if (ctx.onUpdateNoteFull) {
          ctx.onUpdateNoteFull(placeholderId, initialNote);
        }
      } catch (error) {
        await catchGenerationError(error, {
          placeholderId,
          onDeleteNote: ctx.onDeleteNote,
          toastMessage: t("studio.flow.startFailed.spreadsheet"),
          devLabel: "Failed to create spreadsheet",
        });
      }
    },
    [ctx, createSpreadsheet, catchGenerationError, showErrorToast, locale, t]
  );
}
