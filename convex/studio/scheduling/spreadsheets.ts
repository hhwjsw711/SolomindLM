"use node";

import { v } from "convex/values";
import { internal } from "../../_generated/api";
import type { Doc } from "../../_generated/dataModel";
import { action } from "../../_generated/server";
import {
  badRequestError,
  internalServerError,
  unauthenticatedError,
} from "../../_lib/serviceErrors";
import { getAuthUserId } from "../../auth";
import schema from "../../schema";
import { getDefaultStudioTitle } from "../jobMutations/defaultTitles";

interface ScheduleSpreadsheetResult {
  spreadsheetId: string;
  status: string;
  spreadsheet: Doc<"spreadsheets">;
}

export const scheduleSpreadsheet = action({
  args: {
    notebookId: v.id("notebooks"),
    documentIds: v.optional(v.array(v.id("documents"))),
    title: v.optional(v.string()),
    spreadsheetType: v.optional(v.string()),
    customPrompt: v.optional(v.string()),
  },
  returns: v.object({
    spreadsheetId: v.string(),
    status: v.string(),
    spreadsheet: schema.doc("spreadsheets"),
  }),
  handler: async (ctx, args): Promise<ScheduleSpreadsheetResult> => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();

    await ctx.runMutation(internal._lib.limits.checkDailyLimitInternal, {
      userId,
      feature: "spreadsheet",
    });

    const documentIds = args.documentIds ?? [];
    if (documentIds.length === 0) {
      throw badRequestError(
        "Please select at least one source. Content generation uses only your selected sources.",
        "documentIds"
      );
    }

    const defaultTitle =
      args.title ||
      getDefaultStudioTitle(
        "spreadsheet",
        await ctx.runQuery(internal.userPreferences.index.getUiLocaleByUserId, { userId })
      );
    const spreadsheet = await ctx.runMutation(internal.studio.spreadsheets.index.createInternal, {
      userId,
      notebookId: args.notebookId,
      title: defaultTitle,
      spreadsheetType: args.spreadsheetType || "custom",
      customPrompt: args.customPrompt || "",
      metadata: {
        status: "generating",
        documentIds,
      },
    });
    if (!spreadsheet) {
      throw internalServerError("Failed to create spreadsheet");
    }
    const spreadsheetId = spreadsheet._id;

    await ctx.scheduler.runAfter(0, internal.studio.spreadsheets.job.spreadsheetGeneration, {
      spreadsheetId,
      userId,
      notebookId: args.notebookId,
      documentIds,
      spreadsheetType: args.spreadsheetType || "custom",
      customPrompt: args.customPrompt,
    });

    return { spreadsheetId, status: "generating", spreadsheet };
  },
});
