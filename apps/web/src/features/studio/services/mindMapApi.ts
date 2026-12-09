import { api } from "@convex/_generated/api";
import type { Id } from "@convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { useCallback, useMemo } from "react";
import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import { useI18n } from "@/shared/i18n/useI18n";
import type { MindMapNote } from "@/shared/types/index";
import { patchNoteInNotesCache, removeNoteFromNotesCache } from "./notesCache";
import { formatMindMapPreview, localizeStudioDefaultTitle } from "./studioPreview";

export interface CreateMindMapParams {
  notebookId: string;
  documentIds: string[];
  title?: string;
  /** Steers which sources are read and how the map is organized. */
  customPrompt?: string;
}

export interface CreateMindMapResponse {
  mindMapId: string;
  status: string;
  mindmap: MindMapNote;
}

function normalizeMindMapNodeData(rawData: any, fallbackTitle: string, locale: UiLocale = "en") {
  const maybeWrapped = rawData?.nodeData?.nodeData ?? rawData?.nodeData ?? rawData;
  const normalized = maybeWrapped && typeof maybeWrapped === "object" ? { ...maybeWrapped } : {};

  if (typeof normalized.topic !== "string" || normalized.topic.trim().length === 0) {
    normalized.topic = fallbackTitle || translate(locale, "studio.tool.mindmap");
  }
  if (typeof normalized.id !== "string" || normalized.id.trim().length === 0) {
    normalized.id = "root";
  }

  return { nodeData: normalized };
}

/**
 * Map a database mindmap response to the frontend MindMapNote interface
 */
function mapMindMapToNote(dbMindMap: any, locale: UiLocale = "en"): MindMapNote {
  const preview = formatMindMapPreview(dbMindMap.status, locale);
  const displayTitle = localizeStudioDefaultTitle(dbMindMap.title, locale);

  // Parse data if it's a string
  let rawMindMapData = dbMindMap.data;
  if (typeof dbMindMap.data === "string") {
    try {
      rawMindMapData = JSON.parse(dbMindMap.data);
    } catch {
      rawMindMapData = null;
    }
  }
  const mindMapData = normalizeMindMapNodeData(rawMindMapData, displayTitle, locale);

  return {
    id: dbMindMap._id,
    title: displayTitle,
    preview,
    type: "mindmap" as const,
    content:
      typeof dbMindMap.data === "string" ? dbMindMap.data : JSON.stringify(dbMindMap.data, null, 2),
    status: dbMindMap.status as MindMapNote["status"],
    metadata: dbMindMap.metadata || {},
    mindMapData,
  };
}

/**
 * Create a new mind map and queue generation
 */
export function useCreateMindMap() {
  const { locale, t } = useI18n();
  const generate = useMutation(api.studio.mindmaps.index.generateMindMap);

  return async (params: CreateMindMapParams): Promise<CreateMindMapResponse> => {
    const result = await generate({
      notebookId: params.notebookId as Id<"notebooks">,
      documentIds: params.documentIds as Id<"documents">[],
      title: params.title,
      customPrompt: params.customPrompt,
    });

    return {
      mindMapId: result,
      status: "pending",
      mindmap: mapMindMapToNote(
        {
          _id: result,
          status: "pending",
          title: params.title || t("studio.tool.mindmap"),
        },
        locale
      ),
    };
  };
}

/**
 * Rename a mind map by ID with optimistic update
 */
export function useRenameMindMap() {
  const updateMutation = useMutation(api.studio.mindmaps.index.update);
  const update = useMemo(
    () =>
      updateMutation.withOptimisticUpdate((localStore, { id, title }) => {
        patchNoteInNotesCache(localStore, id, { title });
      }),
    [updateMutation]
  );

  return useCallback(
    async (mindMapId: string, newTitle: string) => {
      return await update({
        id: mindMapId as Id<"mindmaps">,
        title: newTitle,
      });
    },
    [update]
  );
}

/**
 * Delete a mind map by ID with optimistic update
 */
export function useDeleteMindMap() {
  const removeMutation = useMutation(api.studio.mindmaps.index.remove);
  const remove = useMemo(
    () =>
      removeMutation.withOptimisticUpdate((localStore, { id }) => {
        removeNoteFromNotesCache(localStore, id);
      }),
    [removeMutation]
  );

  return useCallback(
    async (mindMapId: string) => {
      await remove({ id: mindMapId as Id<"mindmaps"> });
    },
    [remove]
  );
}
