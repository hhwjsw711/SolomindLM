import type { Id } from "../../_generated/dataModel";
import type { MutationCtx, QueryCtx } from "../../_generated/server";

type StudioTitleKind =
  | "audio"
  | "flashcards"
  | "quiz"
  | "writtenQuestions"
  | "mindmap"
  | "report"
  | "spreadsheet"
  | "infographic";

const DEFAULT_TITLES: Record<StudioTitleKind, { en: string; "zh-CN": string }> = {
  audio: { en: "Audio Overview", "zh-CN": "音频概览" },
  flashcards: { en: "Flashcards", "zh-CN": "闪卡" },
  quiz: { en: "Quiz", "zh-CN": "测验" },
  writtenQuestions: { en: "Written Questions", "zh-CN": "问答题" },
  mindmap: { en: "Mind Map", "zh-CN": "思维导图" },
  report: { en: "Report", "zh-CN": "报告" },
  spreadsheet: { en: "Spreadsheet", "zh-CN": "电子表格" },
  infographic: { en: "Infographic", "zh-CN": "信息图" },
};

export function getDefaultStudioTitle(kind: StudioTitleKind, uiLocale?: string | null): string {
  return uiLocale === "zh-CN" ? DEFAULT_TITLES[kind]["zh-CN"] : DEFAULT_TITLES[kind].en;
}

export async function getDefaultStudioTitleForUser(
  ctx: Pick<QueryCtx | MutationCtx, "db">,
  userId: Id<"users">,
  kind: StudioTitleKind
): Promise<string> {
  const prefs = await ctx.db
    .query("userPreferences")
    .withIndex("by_user", (q) => q.eq("userId", userId))
    .unique();
  return getDefaultStudioTitle(kind, prefs?.uiLocale);
}
