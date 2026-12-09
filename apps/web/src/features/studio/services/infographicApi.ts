import { api } from "@convex/_generated/api";
import type { Id } from "@convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { useCallback, useMemo } from "react";
import type { UiLocale } from "@/shared/i18n/locales";
import { useI18n } from "@/shared/i18n/useI18n";
import type { InfographicNote } from "@/shared/types/index";
import { patchNoteInNotesCache, removeNoteFromNotesCache } from "./notesCache";
import { formatInfographicPreview, localizeStudioDefaultTitle } from "./studioPreview";

export interface CreateInfographicParams {
  notebookId: string;
  documentIds: string[];
  title?: string;
  customPrompt?: string;
  orientation?: "landscape" | "portrait" | "square";
  visualStyle?: string;
  detailLevel?: "concise" | "standard" | "detailed";
}

export interface CreateInfographicResponse {
  infographicId: string;
  status: string;
  infographic: InfographicNote;
}

/**
 * Get preview text based on status and metadata
 */
function mapInfographicToNote(dbInfographic: any, locale: UiLocale = "en"): InfographicNote {
  let imageUrl = "";
  let prompt = "";

  if (dbInfographic.data) {
    try {
      const parsedData =
        typeof dbInfographic.data === "string"
          ? JSON.parse(dbInfographic.data)
          : dbInfographic.data;

      imageUrl = parsedData.imageUrl || "";
      prompt = parsedData.prompt || "";
    } catch {
      imageUrl = "";
      prompt = "";
    }
  }

  return {
    id: dbInfographic._id,
    title: localizeStudioDefaultTitle(dbInfographic.title, locale),
    preview: formatInfographicPreview(
      dbInfographic.metadata?.phase === "generating_image"
        ? "generating"
        : dbInfographic.status === "failed" || dbInfographic.metadata?.phase === "failed"
          ? "failed"
          : dbInfographic.status,
      locale
    ),
    type: "infographic",
    imageUrl,
    prompt,
    status: dbInfographic.status,
    metadata: {
      sourceDocumentIds: dbInfographic.metadata?.sourceDocumentIds || [],
      generatedAt: dbInfographic.metadata?.generatedAt,
      customPrompt: dbInfographic.metadata?.customPrompt,
      error: dbInfographic.metadata?.error,
    },
  };
}

/**
 * Create a new infographic and queue generation
 */
export function useCreateInfographic() {
  const { locale, t } = useI18n();
  const generate = useMutation(api.studio.infographic.index.generateInfographic);

  return async (params: CreateInfographicParams): Promise<CreateInfographicResponse> => {
    const result = await generate({
      notebookId: params.notebookId as Id<"notebooks">,
      documentIds: params.documentIds as Id<"documents">[],
      title: params.title,
      customPrompt: params.customPrompt,
      orientation: params.orientation,
      visualStyle: params.visualStyle,
      detailLevel: params.detailLevel,
    });

    return {
      infographicId: result,
      status: "generating",
      infographic: mapInfographicToNote(
        {
          _id: result,
          status: "generating",
          title: params.title || t("studio.tool.infographic"),
        },
        locale
      ),
    };
  };
}

/**
 * Rename an infographic by ID with optimistic update
 */
export function useRenameInfographic() {
  const updateMutation = useMutation(api.studio.infographic.index.update);
  const update = useMemo(
    () =>
      updateMutation.withOptimisticUpdate((localStore, { id, title }) => {
        patchNoteInNotesCache(localStore, id, { title });
      }),
    [updateMutation]
  );

  return useCallback(
    async (infographicId: string, newTitle: string) => {
      return await update({
        id: infographicId as Id<"infographics">,
        title: newTitle,
      });
    },
    [update]
  );
}

/**
 * Delete an infographic by ID with optimistic update
 */
export function useDeleteInfographic() {
  const removeMutation = useMutation(api.studio.infographic.index.remove);
  const remove = useMemo(
    () =>
      removeMutation.withOptimisticUpdate((localStore, { id }) => {
        removeNoteFromNotesCache(localStore, id);
      }),
    [removeMutation]
  );

  return useCallback(
    async (infographicId: string) => {
      await remove({ id: infographicId as Id<"infographics"> });
    },
    [remove]
  );
}
