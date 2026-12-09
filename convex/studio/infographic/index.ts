import { v } from "convex/values";
import { internal } from "../../_generated/api";
import { internalQuery, query } from "../../_generated/server";
import { checkDailyLimit } from "../../_lib/limits";
import {
  assertCanEditNotebook,
  assertCanReadNotebook,
  canReadNotebook,
} from "../../_lib/notebookAccess";
import { badRequestError, notFoundError, unauthenticatedError } from "../../_lib/serviceErrors";
import * as Infographics from "../../_model/infographics";
import { getAuthUserId } from "../../auth";
import { internalMutation, mutation } from "../../functions";
import schema from "../../schema";
import { getDefaultStudioTitleForUser } from "../jobMutations/defaultTitles";

// List, get, create, update, remove use model functions
export const list = query({
  args: { notebookId: v.id("notebooks") },
  returns: v.array(schema.doc("infographics")),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    if (!(await canReadNotebook(ctx, args.notebookId, userId))) return [];
    return await Infographics.listByNotebook(ctx, args.notebookId);
  },
});

export const get = query({
  args: { id: v.id("infographics") },
  returns: v.union(schema.doc("infographics"), v.null()),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    const infographic = await Infographics.getInfographic(ctx, args.id);
    if (!infographic) return null;
    try {
      await assertCanReadNotebook(ctx, infographic.notebookId, userId);
    } catch (e) {
      if (
        e instanceof Error &&
        (e.message.includes("permission") ||
          e.message.includes("not found") ||
          e.message.includes("Unauthorized"))
      ) {
        return null;
      }
      throw e;
    }
    return infographic;
  },
});

/**
 * Internal: Get an infographic by ID (for use by jobs)
 */
export const getInternal = internalQuery({
  args: { id: v.id("infographics") },
  handler: async (ctx, args) => {
    return await Infographics.getInfographic(ctx, args.id);
  },
});

export const create = mutation({
  args: {
    notebookId: v.id("notebooks"),
    title: v.string(),
    metadata: v.optional(v.any()),
  },
  returns: schema.doc("infographics"),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();
    await assertCanEditNotebook(ctx, args.notebookId, userId);
    return await Infographics.createInfographicAndFetch(ctx, {
      userId,
      notebookId: args.notebookId,
      title: args.title,
      metadata: args.metadata,
    });
  },
});

export const update = mutation({
  args: {
    id: v.id("infographics"),
    title: v.optional(v.string()),
    data: v.optional(v.any()),
    metadata: v.optional(v.any()),
  },
  returns: v.union(schema.doc("infographics"), v.null()),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();
    const { id, ...updates } = args;
    const existing = await Infographics.getInfographic(ctx, id);
    if (!existing) throw notFoundError("Infographic not found");
    await assertCanEditNotebook(ctx, existing.notebookId, userId);
    await Infographics.updateInfographic(ctx, id, updates);
    return await Infographics.getInfographic(ctx, id);
  },
});

export const remove = mutation({
  args: { id: v.id("infographics") },
  returns: v.object({ message: v.string() }),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();
    const infographic = await Infographics.getInfographic(ctx, args.id);
    if (!infographic) throw notFoundError("Infographic not found");
    await assertCanEditNotebook(ctx, infographic.notebookId, userId);
    await Infographics.deleteInfographic(ctx, args.id);
    return { message: "Infographic deleted successfully" };
  },
});

export const generateInfographic = mutation({
  args: {
    notebookId: v.id("notebooks"),
    documentIds: v.array(v.id("documents")),
    title: v.optional(v.string()),
    customPrompt: v.optional(v.string()),
    orientation: v.optional(
      v.union(v.literal("landscape"), v.literal("portrait"), v.literal("square"))
    ),
    visualStyle: v.optional(v.string()),
    detailLevel: v.optional(
      v.union(v.literal("concise"), v.literal("standard"), v.literal("detailed"))
    ),
  },
  returns: v.id("infographics"),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError("Not authenticated");
    await checkDailyLimit(ctx, userId, "infographic");
    const { notebookId, documentIds, title, customPrompt, orientation, visualStyle, detailLevel } =
      args;
    if (documentIds.length === 0) {
      throw badRequestError(
        "Please select at least one source. Content generation uses only your selected sources.",
        "documentIds"
      );
    }
    await assertCanEditNotebook(ctx, notebookId, userId);
    const defaultTitle = title || (await getDefaultStudioTitleForUser(ctx, userId, "infographic"));
    const infographicId = await Infographics.createInfographic(ctx, {
      userId,
      notebookId,
      title: defaultTitle,
      data: {},
      metadata: {
        customPrompt,
        sourceDocumentIds: documentIds,
        orientation,
        visualStyle,
        detailLevel,
      },
      status: "generating",
    });
    await ctx.scheduler.runAfter(0, internal.studio.infographic.generate.generateInfographicImage, {
      infographicId,
      userId,
      notebookId,
      documentIds,
      customPrompt,
      orientation,
      visualStyle,
      detailLevel,
    });
    return infographicId;
  },
});

// Internal mutations delegate to model
export const updateStatus = internalMutation({
  args: {
    infographicId: v.id("infographics"),
    status: v.union(
      v.literal("draft"),
      v.literal("generating"),
      v.literal("completed"),
      v.literal("failed")
    ),
  },
  handler: async (ctx, args) => {
    await Infographics.updateInfographicStatus(ctx, args.infographicId, args.status);
  },
});

export const updateData = internalMutation({
  args: { infographicId: v.id("infographics"), data: v.any() },
  handler: async (ctx, args) => {
    await Infographics.updateInfographicData(ctx, args.infographicId, args.data);
  },
});

export const patch = internalMutation({
  args: {
    infographicId: v.id("infographics"),
    patch: v.object({
      title: v.optional(v.string()),
      status: v.optional(
        v.union(
          v.literal("draft"),
          v.literal("generating"),
          v.literal("completed"),
          v.literal("failed")
        )
      ),
      data: v.optional(v.any()),
      metadata: v.optional(v.any()),
    }),
  },
  handler: async (ctx, args) => {
    await Infographics.patchInfographic(ctx, args.infographicId, args.patch);
  },
});
