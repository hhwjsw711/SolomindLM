import { v } from "convex/values";
import type { Id } from "../_generated/dataModel";
import { type MutationCtx, query } from "../_generated/server";
import { assertFeedbackAdmin, isFeedbackAdminEmail } from "../_lib/feedbackAdmin";
import { rateLimiter } from "../_lib/rateLimits";
import { badRequestError, unauthenticatedError } from "../_lib/serviceErrors";
import { toAdminFeedbackRow } from "../_model/feedback";
import { getAuthUserId } from "../auth";
import { mutation } from "../functions";

const MAX_TEXT = 5000;

const feedbackStatus = v.union(
  v.literal("received"),
  v.literal("planned"),
  v.literal("shipped"),
  v.literal("closed")
);

const submitArgs = {
  type: v.union(v.literal("bug"), v.literal("feature")),
  body: v.string(),
  detail: v.optional(v.string()),
  route: v.string(),
  surface: v.union(v.literal("web"), v.literal("mobile")),
  appVersion: v.string(),
  lastRequestId: v.optional(v.string()),
};

async function derivePlanTier(ctx: MutationCtx, userId: Id<"users">): Promise<"free" | "pro"> {
  const sub = await ctx.db
    .query("stripeSubscriptions")
    .withIndex("by_user_and_status", (q) => q.eq("userId", userId).eq("status", "active"))
    .first();
  return sub ? "pro" : "free";
}

export const submit = mutation({
  args: submitArgs,
  returns: v.object({ id: v.id("feedback") }),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();

    const body = args.body.trim();
    if (!body) throw badRequestError("Enter a description first", "body");
    if (body.length > MAX_TEXT) throw badRequestError("Description is too long", "body");
    const detail = args.detail?.trim() || undefined;
    if (detail && detail.length > MAX_TEXT) throw badRequestError("Detail is too long", "detail");

    await rateLimiter.limit(ctx, "feedbackSubmit", { key: userId, throws: true });

    const now = Date.now();
    const id = await ctx.db.insert("feedback", {
      userId,
      type: args.type,
      body,
      detail,
      route: args.route.slice(0, 512),
      surface: args.surface,
      appVersion: args.appVersion.slice(0, 64),
      lastRequestId: args.lastRequestId?.slice(0, 128),
      planTier: await derivePlanTier(ctx, userId),
      status: "received",
      createdAt: now,
      updatedAt: now,
    });
    return { id };
  },
});

export const isAdmin = query({
  args: {},
  returns: v.boolean(),
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return false;
    const user = await ctx.db.get(userId);
    return isFeedbackAdminEmail(user?.email ?? undefined);
  },
});

const adminFeedbackRowValidator = v.object({
  id: v.string(),
  type: v.union(v.literal("bug"), v.literal("feature")),
  body: v.string(),
  detail: v.optional(v.string()),
  status: v.string(),
  route: v.string(),
  planTier: v.string(),
  surface: v.string(),
  appVersion: v.string(),
  githubIssueNumber: v.optional(v.number()),
  githubIssueUrl: v.optional(v.string()),
  createdAt: v.number(),
});

export const listAll = query({
  args: { status: v.optional(feedbackStatus) },
  returns: v.array(adminFeedbackRowValidator),
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw unauthenticatedError();
    await assertFeedbackAdmin(ctx, userId);

    const status = args.status;
    const rows = status
      ? await ctx.db
          .query("feedback")
          .withIndex("by_status", (q) => q.eq("status", status))
          .order("desc")
          .take(200)
      : await ctx.db.query("feedback").order("desc").take(200);
    return rows.map(toAdminFeedbackRow);
  },
});
