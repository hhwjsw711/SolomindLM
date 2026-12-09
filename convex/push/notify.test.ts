/// <reference types="vite/client" />
import { convexTest } from "convex-test";
import { describe, expect, test, vi } from "vitest";
import { internal } from "../_generated/api";
import type { Id } from "../_generated/dataModel";
import type { MutationCtx } from "../_generated/server";
import schema from "../schema";
import {
  scheduleLiteratureReviewCompletionPush,
  scheduleResearchRunCompletionPush,
  scheduleStudioJobCompletionPush,
} from "./notify";

const rawModules = import.meta.glob("/convex/**/*.ts") as Record<string, () => Promise<unknown>>;
const modules = Object.fromEntries(
  Object.entries(rawModules).map(([key, loader]) => [key.replace(/^\/convex\//, "./"), loader])
);

function makeT() {
  return convexTest(schema, modules);
}

async function seedUser(t: ReturnType<typeof convexTest>, uiLocale?: "en" | "zh-CN") {
  return t.run(async (ctx) => {
    const userId = await ctx.db.insert("users", { name: "Test" });
    const notebookId = await ctx.db.insert("notebooks", {
      userId,
      title: "NB",
      createdAt: Date.now(),
      updatedAt: Date.now(),
    });
    if (uiLocale) {
      await ctx.db.insert("userPreferences", {
        userId,
        uiLocale,
        updatedAt: Date.now(),
      });
    }
    return { userId, notebookId };
  });
}

describe("push.notify locale-aware push copy", () => {
  test("defaults to English when user has no saved uiLocale", async () => {
    const t = makeT();
    const { userId, notebookId } = await seedUser(t);
    const runAfter = vi.fn(async () => "sched_1" as Id<"_scheduled_functions">);

    await t.run(async (ctx) => {
      const fakeCtx = { db: ctx.db, scheduler: { runAfter } } as unknown as MutationCtx;
      await scheduleStudioJobCompletionPush(fakeCtx, {
        userId,
        notebookId,
        itemId: "r1",
        kind: "report",
        title: "Q1 Summary",
      });
    });

    expect(runAfter).toHaveBeenCalledWith(0, internal.push.send.sendPushToUser, {
      userId,
      title: "Report ready",
      body: '"Q1 Summary" is ready to view.',
      data: { type: "studio", kind: "report", notebookId, itemId: "r1" },
    });
  });

  test("schedules localized Chinese studio, research, and literature review pushes when uiLocale is zh-CN", async () => {
    const t = makeT();
    const { userId, notebookId } = await seedUser(t, "zh-CN");
    const runAfter = vi.fn(async () => "sched_2" as Id<"_scheduled_functions">);

    await t.run(async (ctx) => {
      const fakeCtx = { db: ctx.db, scheduler: { runAfter } } as unknown as MutationCtx;

      await scheduleStudioJobCompletionPush(fakeCtx, {
        userId,
        notebookId,
        itemId: "fc1",
        kind: "flashcards",
        title: "细胞生物学",
      });
      await scheduleStudioJobCompletionPush(fakeCtx, {
        userId,
        notebookId,
        itemId: "qz1",
        kind: "quiz",
      });
      await scheduleResearchRunCompletionPush(fakeCtx, {
        userId,
        notebookId,
        runId: "run1" as Id<"researchRuns">,
      });
      await scheduleLiteratureReviewCompletionPush(fakeCtx, {
        userId,
        notebookId,
        sessionId: "lit1" as Id<"literatureReviewSessions">,
      });
    });

    expect(runAfter).toHaveBeenNthCalledWith(1, 0, internal.push.send.sendPushToUser, {
      userId,
      title: "闪卡已生成",
      body: "「细胞生物学」已准备就绪，点击查看。",
      data: { type: "studio", kind: "flashcards", notebookId, itemId: "fc1" },
    });
    expect(runAfter).toHaveBeenNthCalledWith(2, 0, internal.push.send.sendPushToUser, {
      userId,
      title: "测验已生成",
      body: "你生成的内容已准备就绪。",
      data: { type: "studio", kind: "quiz", notebookId, itemId: "qz1" },
    });
    expect(runAfter).toHaveBeenNthCalledWith(3, 0, internal.push.send.sendPushToUser, {
      userId,
      title: "深度研究已完成",
      body: "你的深度研究已完成。",
      data: { type: "research", notebookId, runId: "run1" },
    });
    expect(runAfter).toHaveBeenNthCalledWith(4, 0, internal.push.send.sendPushToUser, {
      userId,
      title: "文献综述已完成",
      body: "你的文献综述已完成。",
      data: { type: "literatureReview", notebookId, sessionId: "lit1" },
    });
  });
});
