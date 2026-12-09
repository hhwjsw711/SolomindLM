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
import * as Mindmaps from "../../_model/mindmaps";
import { getAuthUserId } from "../../auth";
import { internalMutation, mutation } from "../../functions";
import schema from "../../schema";
import { getDefaultStudioTitleForUser } from "../jobMutations/defaultTitles";

/**
 * List all mindmaps for a notebook
 */
export const list = query({
  args: { notebookId: v.id("notebooks") },
  returns: v.array(schema.doc("mindmaps")),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    if (!(await canReadNotebook(ctx, args.notebookId, userId))) return [];
    return await Mindmaps.listByNotebook(ctx, args.notebookId);
  },
});

/**
 * Get a specific mindmap by ID
 */
export const get = query({
  args: { id: v.id("mindmaps") },
  returns: v.union(schema.doc("mindmaps"), v.null()),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const mindmap = await Mindmaps.getMindmap(ctx, args.id);

    if (!mindmap) {
      return null;
    }

    try {
      await assertCanReadNotebook(ctx, mindmap.notebookId, userId);
    } catch {
      return null;
    }

    return mindmap;
  },
});

/**
 * Internal: Get a mindmap by ID (for use by jobs)
 */
export const getInternal = internalQuery({
  args: { id: v.id("mindmaps") },
  handler: async (ctx, args) => {
    return await Mindmaps.getMindmap(ctx, args.id);
  },
});

/**
 * Create a new mindmap
 */
export const create = mutation({
  args: {
    notebookId: v.id("notebooks"),
    title: v.string(),
    metadata: v.optional(v.any()),
  },
  returns: schema.doc("mindmaps"),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();

    await assertCanEditNotebook(ctx, args.notebookId, userId);

    return await Mindmaps.createMindmapAndFetch(ctx, {
      userId,
      notebookId: args.notebookId,
      title: args.title,
      data: {},
      metadata: args.metadata,
    });
  },
});

/**
 * Update a mindmap
 */
export const update = mutation({
  args: {
    id: v.id("mindmaps"),
    title: v.optional(v.string()),
    data: v.optional(v.any()),
    metadata: v.optional(v.any()),
  },
  returns: v.union(schema.doc("mindmaps"), v.null()),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();

    const { id, ...updates } = args;

    const existing = await Mindmaps.getMindmap(ctx, id);
    if (!existing) {
      throw notFoundError("Mindmap not found");
    }

    await assertCanEditNotebook(ctx, existing.notebookId, userId);

    await Mindmaps.updateMindmap(ctx, id, updates);

    return await Mindmaps.getMindmap(ctx, id);
  },
});

/**
 * Delete a mindmap
 */
export const remove = mutation({
  args: { id: v.id("mindmaps") },
  returns: v.object({ message: v.string() }),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();

    const mindmap = await Mindmaps.getMindmap(ctx, args.id);
    if (!mindmap) {
      throw notFoundError("Mindmap not found");
    }

    await assertCanEditNotebook(ctx, mindmap.notebookId, userId);

    await Mindmaps.deleteMindmap(ctx, args.id);

    return { message: "Mindmap deleted successfully" };
  },
});

/**
 * Generate a mindmap for a notebook
 */
export const generateMindMap = mutation({
  args: {
    notebookId: v.id("notebooks"),
    documentIds: v.array(v.id("documents")),
    title: v.optional(v.string()),
    /** Steers which sources are read and how the map is organized. */
    customPrompt: v.optional(v.string()),
  },
  returns: v.id("mindmaps"),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError("Not authenticated");

    const { notebookId, documentIds, title } = args;
    const customPrompt = args.customPrompt?.trim() || undefined;
    if (documentIds.length === 0) {
      throw badRequestError(
        "Please select at least one source. Content generation uses only your selected sources.",
        "documentIds"
      );
    }

    await assertCanEditNotebook(ctx, notebookId, userId);
    await checkDailyLimit(ctx, userId, "mindmap");

    const defaultTitle = title || (await getDefaultStudioTitleForUser(ctx, userId, "mindmap"));

    // Create mindmap record
    const mindmapId = await Mindmaps.createMindmap(ctx, {
      userId,
      notebookId,
      title: defaultTitle,
      data: {},
      metadata: { documentIds },
      status: "generating",
    });

    // Schedule the generation job
    await ctx.scheduler.runAfter(0, internal.studio.mindmaps.job.mindmapGeneration, {
      mindmapId,
      userId,
      notebookId,
      documentIds,
      customPrompt,
    });

    return mindmapId;
  },
});

/**
 * Delete a mindmap
 */
export const deleteMindMap = mutation({
  args: {
    mindmapId: v.id("mindmaps"),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError("Not authenticated");

    const mindmap = await Mindmaps.getMindmap(ctx, args.mindmapId);
    if (!mindmap) {
      throw notFoundError("Mindmap not found or access denied");
    }

    await assertCanEditNotebook(ctx, mindmap.notebookId, userId);

    await Mindmaps.deleteMindmap(ctx, args.mindmapId);
    return null;
  },
});

/**
 * Internal: Update mindmap status
 */
export const updateStatus = internalMutation({
  args: {
    mindmapId: v.id("mindmaps"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    await Mindmaps.updateMindmapStatus(ctx, args.mindmapId, args.status);
  },
});

/**
 * Internal: Update mindmap data
 */
export const updateData = internalMutation({
  args: {
    mindmapId: v.id("mindmaps"),
    data: v.any(),
  },
  handler: async (ctx, args) => {
    await Mindmaps.updateMindmapData(ctx, args.mindmapId, args.data);
  },
});

/**
 * Internal: Update mindmap with partial updates
 */
export const patch = internalMutation({
  args: {
    mindmapId: v.id("mindmaps"),
    patch: v.any(),
  },
  handler: async (ctx, args) => {
    await Mindmaps.patchMindmap(ctx, args.mindmapId, args.patch);
  },
});
