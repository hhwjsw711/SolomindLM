import { useCallback } from "react";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import type { InfographicNote, Note } from "@/shared/types/index";
import type { InfographicConfig } from "../../components/CustomizeInfographicModal";
import { useCreateInfographic } from "../../services/infographicApi";
import { useStudioGenerationCatch } from "../useStudioGenerationCatch";
import { confirmStudioContextBudget } from "./studioContextGuard";
import { getStudioGenerationBlocker } from "./studioGenerationGuard";
import type { CreateFlowContext } from "./types";

export function useCreateInfographicFlow(ctx: CreateFlowContext) {
  const createInfographic = useCreateInfographic();
  const catchGenerationError = useStudioGenerationCatch();
  const { locale, t } = useI18n();
  const { error: showErrorToast } = useToast();

  return useCallback(
    async (config: InfographicConfig) => {
      const selectedDocumentIds = ctx.sources.filter((s) => s.selected).map((s) => s.id);
      if (selectedDocumentIds.length === 0) {
        if (ctx.confirm) {
          await ctx.confirm(
            t("studio.flow.noSourcesTitle"),
            t("studio.flow.noSources.infographic"),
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

      const placeholderId = Math.random().toString(36).slice(2, 11);
      const infographicTitle = t("studio.tool.infographic");
      const generatingPreview = t("studio.flow.placeholder.infographicGenerating");
      const newNote: Note = {
        id: placeholderId,
        title: infographicTitle,
        preview: generatingPreview,
        type: "infographic",
        imageUrl: "",
        status: "generating",
        metadata: {
          sourceDocumentIds: selectedDocumentIds,
          generatedAt: 0,
          customPrompt: config.customPrompt,
          orientation: config.orientation,
          visualStyle: config.visualStyle,
          detailLevel: config.detailLevel,
        },
      };

      ctx.onAddNote(newNote);

      try {
        const { infographicId, infographic } = await createInfographic({
          notebookId: ctx.notebookId!,
          documentIds: selectedDocumentIds,
          title: infographicTitle,
          customPrompt: config.customPrompt,
          orientation: config.orientation,
          visualStyle: config.visualStyle,
          detailLevel: config.detailLevel,
        });

        const initialNote: InfographicNote = {
          ...infographic,
          id: infographicId,
          status: (infographic.status ?? "generating") as InfographicNote["status"],
          preview: generatingPreview,
        };

        if (ctx.onUpdateNoteFull) {
          ctx.onUpdateNoteFull(placeholderId, initialNote);
        }
      } catch (error) {
        await catchGenerationError(error, {
          placeholderId,
          onDeleteNote: ctx.onDeleteNote,
          toastMessage: t("studio.flow.startFailed.infographic"),
          devLabel: "Failed to create infographic",
        });
      }
    },
    [ctx, createInfographic, catchGenerationError, showErrorToast, locale, t]
  );
}
