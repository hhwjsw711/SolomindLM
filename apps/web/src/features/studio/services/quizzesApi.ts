import { api } from "@convex/_generated/api";
import type { Id } from "@convex/_generated/dataModel";
import { useAction, useMutation, useQuery } from "convex/react";
import { useCallback, useMemo } from "react";
import type { UiLocale } from "@/shared/i18n/locales";
import { useI18n } from "@/shared/i18n/useI18n";
import type { QuizNote, QuizQuestion } from "@/shared/types/index";
import { patchNoteInNotesCache, removeNoteFromNotesCache } from "./notesCache";
import { formatQuestionsPreview, localizeStudioDefaultTitle } from "./studioPreview";
import { useSaveLastViewedIndex } from "./useSaveLastViewedIndex";

export interface CreateQuizParams {
  notebookId: string;
  documentIds: string[];
  questionCount: "fewer" | "standard" | "more"; // 10, 20, 30
  difficulty: string; // 'easy', 'medium', 'hard'
  focus?: string;
}

export interface CreateQuizResponse {
  noteId: string;
  status: string;
  note: { _id: string; title: string; status: string };
}

/** Map 'fewer' | 'standard' | 'more' to API question count (10, 20, 30) */
function questionCountToNumber(count: "fewer" | "standard" | "more"): number {
  const map: Record<string, number> = { fewer: 10, standard: 20, more: 30 };
  return map[count] ?? 20;
}

/**
 * Get question count label
 */
function getQuestionCountLabel(count: string | number): string {
  if (typeof count === "string") {
    const labels: Record<string, string> = {
      fewer: "10",
      standard: "20",
      more: "30",
    };
    return labels[count] || "20";
  }
  return String(count);
}

/**
 * Map a database quiz response to the frontend QuizNote interface
 */
function mapQuizToNote(dbQuiz: any, locale: UiLocale = "en"): QuizNote {
  // Quizzes are stored in the questionsData field
  const questions: QuizQuestion[] = dbQuiz.questionsData || [];
  const questionCount = questions.length;
  const n =
    questionCount > 0
      ? questionCount
      : parseInt(String(getQuestionCountLabel(dbQuiz.metadata?.questionCount || "standard")), 10) ||
        0;
  const status =
    dbQuiz.status === "failed" || dbQuiz.metadata?.phase === "failed" ? "failed" : dbQuiz.status;

  return {
    id: dbQuiz._id,
    title: localizeStudioDefaultTitle(dbQuiz.title, locale),
    preview: formatQuestionsPreview(n, dbQuiz.metadata?.difficulty, status, locale),
    type: "quiz" as const,
    questions,
    userAnswers: dbQuiz.metadata?.userAnswers || {},
    status: dbQuiz.status,
    metadata: {
      questionCount,
      difficulty: dbQuiz.metadata?.difficulty || "medium",
      focusArea: dbQuiz.metadata?.focus,
      lastViewedIndex: dbQuiz.metadata?.lastViewedIndex,
    },
  };
}

/**
 * Get a specific quiz by ID
 */
export function useQuiz(quizId: string | null) {
  const { locale } = useI18n();
  const quiz = useQuery(
    api.studio.quizzes.index.get,
    quizId ? { id: quizId as Id<"quizzes"> } : "skip"
  );
  return quiz ? mapQuizToNote(quiz, locale) : null;
}

/**
 * Create a new quiz and queue generation
 */
export function useCreateQuiz() {
  const schedule = useAction(api.studio.scheduling.quizzes.scheduleQuiz);

  return async (params: CreateQuizParams): Promise<CreateQuizResponse> => {
    const result = await schedule({
      notebookId: params.notebookId as Id<"notebooks">,
      documentIds: params.documentIds as Id<"documents">[],
      questionCount: questionCountToNumber(params.questionCount),
      difficulty: params.difficulty,
      focus: params.focus,
    });

    return {
      noteId: result.quizId,
      status: result.status,
      note: { _id: result.quizId, title: result.quiz?.title ?? "", status: result.status },
    };
  };
}

/**
 * Rename a quiz by ID with optimistic update
 */
export function useRenameQuiz() {
  const updateMutation = useMutation(api.studio.quizzes.index.update);
  const update = useMemo(
    () =>
      updateMutation.withOptimisticUpdate((localStore, { id, title }) => {
        patchNoteInNotesCache(localStore, id, { title });
        // The view also reads the per-type query (live progress) while it is open
        const current = localStore.getQuery(api.studio.quizzes.index.get, { id });
        if (current) {
          localStore.setQuery(api.studio.quizzes.index.get, { id }, { ...current, title });
        }
      }),
    [updateMutation]
  );

  return useCallback(
    async (quizId: string, newTitle: string) => {
      return await update({
        id: quizId as Id<"quizzes">,
        title: newTitle,
      });
    },
    [update]
  );
}

/**
 * Delete a quiz by ID with optimistic update
 */
export function useDeleteQuiz() {
  const removeMutation = useMutation(api.studio.quizzes.index.remove);
  const remove = useMemo(
    () =>
      removeMutation.withOptimisticUpdate((localStore, { id }) => {
        removeNoteFromNotesCache(localStore, id);
        // The view also reads the per-type query (live progress) while it is open
        localStore.setQuery(api.studio.quizzes.index.get, { id }, null);
      }),
    [removeMutation]
  );

  return useCallback(
    async (quizId: string) => {
      await remove({ id: quizId as Id<"quizzes"> });
    },
    [remove]
  );
}

/**
 * Submit an answer for a quiz question
 */
export function useSubmitQuizAnswer() {
  const submitAnswer = useMutation(api.studio.quizzes.index.submitAnswer);

  return async (quizId: string, questionIndex: number, selectedOption: number) => {
    return await submitAnswer({
      id: quizId as Id<"quizzes">,
      questionIndex,
      selectedOption,
    });
  };
}

/**
 * Reset all answers for a quiz ("Try again")
 */
export function useResetQuizAnswers() {
  const reset = useMutation(api.studio.practice.resetAnswers);

  return async (quizId: string) => {
    return await reset({ itemType: "quizzes", itemId: quizId });
  };
}

/**
 * Persist quiz progress (last viewed question index), skipping a write when it is unchanged.
 * Viewers of a public notebook save to their own progress.
 */
export function useUpdateQuizProgress(quizId: string, currentIndex: number, savedIndex: number) {
  useSaveLastViewedIndex("quizzes", quizId, currentIndex, savedIndex);
}
