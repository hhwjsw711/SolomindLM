import { internal } from "../_generated/api";
import type { Id } from "../_generated/dataModel";
import type { MutationCtx } from "../_generated/server";

type PushLocale = "en" | "zh-CN";

async function resolveUserPushLocale(ctx: MutationCtx, userId: Id<"users">): Promise<PushLocale> {
  const prefs = await ctx.db
    .query("userPreferences")
    .withIndex("by_user", (q) => q.eq("userId", userId))
    .unique();
  return prefs?.uiLocale === "zh-CN" ? "zh-CN" : "en";
}

/**
 * Scheduled (not awaited-for-delivery) from job-completion mutations so a slow or failing
 * push send never affects the mutation's own transaction.
 */
function schedulePush(
  ctx: MutationCtx,
  args: { userId: Id<"users">; title: string; body: string; data: Record<string, string> }
) {
  return ctx.scheduler.runAfter(0, internal.push.send.sendPushToUser, args);
}

const STUDIO_KIND_LABELS = {
  report: "Report ready",
  flashcards: "Flashcards ready",
  quiz: "Quiz ready",
  mindmap: "Mind map ready",
  spreadsheet: "Spreadsheet ready",
  writtenQuestions: "Written questions ready",
  audioOverview: "Audio overview ready",
  infographic: "Infographic ready",
} as const;

export type StudioJobKind = keyof typeof STUDIO_KIND_LABELS;

const STUDIO_KIND_LABELS_ZH: Record<StudioJobKind, string> = {
  report: "报告已生成",
  flashcards: "闪卡已生成",
  quiz: "测验已生成",
  mindmap: "思维导图已生成",
  spreadsheet: "电子表格已生成",
  writtenQuestions: "书面问答题已生成",
  audioOverview: "音频概览已生成",
  infographic: "信息图已生成",
};

export async function scheduleStudioJobCompletionPush(
  ctx: MutationCtx,
  args: {
    userId: Id<"users">;
    notebookId: Id<"notebooks">;
    itemId: string;
    kind: StudioJobKind;
    title?: string;
  }
) {
  const locale = await resolveUserPushLocale(ctx, args.userId);
  const title =
    locale === "zh-CN" ? STUDIO_KIND_LABELS_ZH[args.kind] : STUDIO_KIND_LABELS[args.kind];
  const body =
    locale === "zh-CN"
      ? args.title
        ? `「${args.title}」已准备就绪，点击查看。`
        : "你生成的内容已准备就绪。"
      : args.title
        ? `"${args.title}" is ready to view.`
        : "Your generated content is ready.";

  return schedulePush(ctx, {
    userId: args.userId,
    title,
    body,
    data: { type: "studio", kind: args.kind, notebookId: args.notebookId, itemId: args.itemId },
  });
}

export async function scheduleResearchRunCompletionPush(
  ctx: MutationCtx,
  args: { userId: Id<"users">; notebookId: Id<"notebooks">; runId: Id<"researchRuns"> }
) {
  const locale = await resolveUserPushLocale(ctx, args.userId);
  return schedulePush(ctx, {
    userId: args.userId,
    title: locale === "zh-CN" ? "深度研究已完成" : "Deep research ready",
    body: locale === "zh-CN" ? "你的深度研究已完成。" : "Your deep research run has finished.",
    data: { type: "research", notebookId: args.notebookId, runId: args.runId },
  });
}

export async function scheduleLiteratureReviewCompletionPush(
  ctx: MutationCtx,
  args: {
    userId: Id<"users">;
    notebookId: Id<"notebooks">;
    sessionId: Id<"literatureReviewSessions">;
  }
) {
  const locale = await resolveUserPushLocale(ctx, args.userId);
  return schedulePush(ctx, {
    userId: args.userId,
    title: locale === "zh-CN" ? "文献综述已完成" : "Literature review ready",
    body: locale === "zh-CN" ? "你的文献综述已完成。" : "Your literature review has finished.",
    data: { type: "literatureReview", notebookId: args.notebookId, sessionId: args.sessionId },
  });
}
