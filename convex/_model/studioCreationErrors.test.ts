import { ConvexError } from "convex/values";
import { describe, expect, it, vi } from "vitest";
import type { Id } from "../_generated/dataModel";
import type { MutationCtx } from "../_generated/server";
import { createAudioOverviewAndFetch } from "./audioOverviews";
import { createFlashcardAndFetch } from "./flashcards";
import { createInfographicAndFetch } from "./infographics";
import { createMindmapAndFetch } from "./mindmaps";
import { createNoteAndFetch } from "./notes";
import { createQuizAndFetch, patchQuizUserAnswer } from "./quizzes";
import { createReportAndFetch } from "./reports";
import { createSpreadsheetAndFetch } from "./spreadsheets";
import { createWrittenQuestionAndFetch, patchWrittenQuestionUserAnswer } from "./writtenQuestions";

function makeMissingRowMutationCtx(): MutationCtx {
  return {
    db: {
      insert: vi.fn(async () => "created_id"),
      get: vi.fn(async () => null),
      patch: vi.fn(async () => undefined),
    },
  } as unknown as MutationCtx;
}

async function expectStructuredConvexError(
  promise: Promise<unknown>,
  expected: { code: string; message: string }
) {
  try {
    await promise;
    throw new Error("Expected promise to reject");
  } catch (err) {
    expect(err).toBeInstanceOf(ConvexError);
    expect((err as ConvexError<unknown>).data).toEqual(expected);
  }
}

describe("studio _model structured errors", () => {
  const userId = "user_1" as Id<"users">;
  const notebookId = "notebook_1" as Id<"notebooks">;

  it("throws structured INTERNAL_ERROR ConvexErrors when create*AndFetch cannot read back the inserted row", async () => {
    const ctx = makeMissingRowMutationCtx();

    await expectStructuredConvexError(
      createSpreadsheetAndFetch(ctx, { userId, notebookId, title: "Sheet" }),
      { code: "INTERNAL_ERROR", message: "Failed to create spreadsheet" }
    );
    await expectStructuredConvexError(
      createReportAndFetch(ctx, { userId, notebookId, title: "Report" }),
      { code: "INTERNAL_ERROR", message: "Failed to create report" }
    );
    await expectStructuredConvexError(
      createQuizAndFetch(ctx, { userId, notebookId, title: "Quiz" }),
      { code: "INTERNAL_ERROR", message: "Failed to create quiz" }
    );
    await expectStructuredConvexError(
      createWrittenQuestionAndFetch(ctx, { userId, notebookId, title: "Questions" }),
      { code: "INTERNAL_ERROR", message: "Failed to create written question set" }
    );
    await expectStructuredConvexError(
      createInfographicAndFetch(ctx, { userId, notebookId, title: "Infographic" }),
      { code: "INTERNAL_ERROR", message: "Failed to create infographic" }
    );
    await expectStructuredConvexError(
      createAudioOverviewAndFetch(ctx, { userId, notebookId, title: "Audio" }),
      { code: "INTERNAL_ERROR", message: "Failed to create audio overview" }
    );
    await expectStructuredConvexError(
      createFlashcardAndFetch(ctx, { userId, notebookId, title: "Cards" }),
      { code: "INTERNAL_ERROR", message: "Failed to create flashcard set" }
    );
    await expectStructuredConvexError(
      createNoteAndFetch(ctx, { userId, notebookId, type: "manual", title: "Note" }),
      { code: "INTERNAL_ERROR", message: "Failed to create note" }
    );
    await expectStructuredConvexError(
      createMindmapAndFetch(ctx, { userId, notebookId, title: "Mindmap" }),
      { code: "INTERNAL_ERROR", message: "Failed to create mindmap" }
    );
  });

  it("throws structured NOT_FOUND ConvexErrors when patching answers on missing quizzes or written questions", async () => {
    const ctx = makeMissingRowMutationCtx();

    await expectStructuredConvexError(
      patchQuizUserAnswer(ctx, "quiz_missing" as Id<"quizzes">, 0, 1),
      { code: "NOT_FOUND", message: "Quiz not found" }
    );
    await expectStructuredConvexError(
      patchWrittenQuestionUserAnswer(ctx, "wq_missing" as Id<"writtenQuestions">, "q1", {
        answer: "test",
      }),
      { code: "NOT_FOUND", message: "Written question set not found" }
    );
  });
});
