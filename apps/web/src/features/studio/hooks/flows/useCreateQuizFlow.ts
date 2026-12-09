import { useCallback } from "react";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import type { Note, QuizNote } from "@/shared/types/index";
import type { QuizConfig } from "../../components/CustomizeQuizModal";
import { useCreateQuiz } from "../../services/quizzesApi";
import { useStudioGenerationCatch } from "../useStudioGenerationCatch";
import { confirmStudioContextBudget } from "./studioContextGuard";
import { getStudioGenerationBlocker } from "./studioGenerationGuard";
import type { CreateFlowContext } from "./types";

const QUIZ_COUNT_MAP = { fewer: 10, standard: 20, more: 30 };

export function useCreateQuizFlow(ctx: CreateFlowContext) {
  const createQuiz = useCreateQuiz();
  const catchGenerationError = useStudioGenerationCatch();
  const { locale, t } = useI18n();
  const { error: showErrorToast } = useToast();

  return useCallback(
    async (config: QuizConfig) => {
      const selectedDocumentIds = ctx.sources.filter((s) => s.selected).map((s) => s.id);
      if (selectedDocumentIds.length === 0) {
        if (ctx.confirm) {
          await ctx.confirm(t("studio.flow.noSourcesTitle"), t("studio.flow.noSources.quiz"), {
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

      const questionCount = QUIZ_COUNT_MAP[config.count];
      const placeholderId = Math.random().toString(36).slice(2, 11);
      const quizLabel = t("studio.tool.quiz");
      const preview = t("studio.flow.placeholder.questionsPreview", {
        count: questionCount,
        meta: t(`studio.opt.${config.difficulty}`),
      });
      const newNote: Note = {
        id: placeholderId,
        title: quizLabel,
        preview,
        type: "quiz",
        questions: [],
        status: "generating",
        metadata: { questionCount, difficulty: config.difficulty, focusArea: config.focus },
      };

      ctx.onAddNote(newNote);

      try {
        const resQuiz = await createQuiz({
          notebookId: ctx.notebookId!,
          documentIds: selectedDocumentIds,
          questionCount: config.count,
          difficulty: config.difficulty,
          focus: config.focus || undefined,
        });
        const quizId =
          (resQuiz as { quizId?: string }).quizId ?? (resQuiz as { noteId?: string }).noteId!;
        const apiNote = (resQuiz as { note?: { _id: string; title: string; status: string } }).note;
        const initialNote: QuizNote = {
          id: quizId,
          title: apiNote?.title ?? quizLabel,
          preview,
          type: "quiz",
          questions: [],
          status: (apiNote?.status ?? resQuiz.status) as QuizNote["status"],
          metadata: { questionCount, difficulty: config.difficulty, focusArea: config.focus },
        };

        if (ctx.onUpdateNoteFull) {
          ctx.onUpdateNoteFull(placeholderId, initialNote);
        }
      } catch (error) {
        await catchGenerationError(error, {
          placeholderId,
          onDeleteNote: ctx.onDeleteNote,
          toastMessage: t("studio.flow.startFailed.quiz"),
          devLabel: "Failed to create quiz",
        });
      }
    },
    [ctx, createQuiz, catchGenerationError, showErrorToast, locale, t]
  );
}
