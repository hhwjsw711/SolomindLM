import { api } from "@convex/_generated/api";
import type { Id } from "@convex/_generated/dataModel";
import { useMutation } from "convex/react";
import { useCallback, useMemo } from "react";
import type { UiLocale } from "@/shared/i18n/locales";
import { useI18n } from "@/shared/i18n/useI18n";
import type { AudioOverviewNote } from "@/shared/types/index";
import { patchNoteInNotesCache, removeNoteFromNotesCache } from "./notesCache";
import { formatAudioOverviewPreview, localizeStudioDefaultTitle } from "./studioPreview";

export interface CreateAudioOverviewParams {
  notebookId: string;
  documentIds: string[];
  title?: string;
  audioType?: string;
  length?: string;
  focus?: string;
}

export interface CreateAudioOverviewResponse {
  audioOverviewId: string;
  status: string;
  audioOverview: AudioOverviewNote;
}

/**
 * Map a database audio overview response to the frontend AudioOverviewNote interface
 */
function mapAudioOverviewToNote(dbAudio: any, locale: UiLocale = "en"): AudioOverviewNote {
  // Audio content is stored in transcript and audioUrl fields
  const audioUrl = dbAudio.audioUrl || "";
  const transcript = dbAudio.transcript || "";

  return {
    id: dbAudio._id,
    title: localizeStudioDefaultTitle(dbAudio.title, locale),
    preview: formatAudioOverviewPreview(dbAudio.status, dbAudio.metadata?.durationSeconds, locale),
    type: "audioOverview",
    audioUrl,
    transcript,
    status: dbAudio.status,
    metadata: dbAudio.metadata || {},
  };
}

/**
 * Create a new audio overview and queue generation
 */
export function useCreateAudioOverview() {
  const { locale, t } = useI18n();
  const generate = useMutation(api.studio.audio.index.generateAudioOverview);

  return async (params: CreateAudioOverviewParams): Promise<CreateAudioOverviewResponse> => {
    const result = await generate({
      notebookId: params.notebookId as Id<"notebooks">,
      documentIds: params.documentIds as Id<"documents">[],
      title: params.title,
      audioType: params.audioType,
      length: params.length,
      focus: params.focus,
    });

    return {
      audioOverviewId: result,
      status: "pending",
      audioOverview: mapAudioOverviewToNote(
        {
          _id: result,
          status: "pending",
          title: params.title || t("studio.tool.audio"),
        },
        locale
      ),
    };
  };
}

/**
 * Update an audio overview with optimistic update
 */
export function useUpdateAudioOverview() {
  const updateMutation = useMutation(api.studio.audio.index.update);
  const update = useMemo(
    () =>
      updateMutation.withOptimisticUpdate((localStore, { id, ...updates }) => {
        patchNoteInNotesCache(localStore, id, updates);
      }),
    [updateMutation]
  );

  return useCallback(
    async (
      audioOverviewId: string,
      updates: Partial<Pick<AudioOverviewNote, "transcript" | "audioUrl" | "title" | "metadata">>
    ) => {
      return await update({
        id: audioOverviewId as Id<"audioOverviews">,
        ...updates,
      });
    },
    [update]
  );
}

/**
 * Delete an audio overview by ID with optimistic update
 */
export function useDeleteAudioOverview() {
  const removeMutation = useMutation(api.studio.audio.index.remove);
  const remove = useMemo(
    () =>
      removeMutation.withOptimisticUpdate((localStore, { id }) => {
        removeNoteFromNotesCache(localStore, id);
      }),
    [removeMutation]
  );

  return useCallback(
    async (audioOverviewId: string) => {
      await remove({ id: audioOverviewId as Id<"audioOverviews"> });
    },
    [remove]
  );
}
