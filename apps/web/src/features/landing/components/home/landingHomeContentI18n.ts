import {
  type DailyFeature,
  type FeatureLimit,
  FREE_FEATURE_LIMITS,
  type LimitWindow,
  PRO_FEATURE_LIMITS,
} from "@convex/_lib/errors";
import { FREE_PLAN_FEATURES, PRO_PLAN_FEATURES } from "@/features/billing/planFeatures";
import { formatUsd, PRO_PRICE_USD } from "@/features/billing/planPricing";
import type { UiLocale } from "@/shared/i18n/locales";
import { translate } from "@/shared/i18n/translate";
import {
  AUDIENCES,
  type Audience,
  PLANS,
  type Plan,
  SOURCE_TYPES,
  type SourceType,
  STUDIO_TILES,
  type StudioTile,
} from "./landingHomeContent";

const ZH_SOURCE_LABELS: Record<string, string> = {
  PDFs: "PDF 文档",
  "Slides & docs": "课件与文档",
  YouTube: "YouTube 视频",
  "Web pages": "网页链接",
  Audio: "音频录音",
  Scans: "扫描件",
  "Research papers": "学术论文",
  "Google Drive": "Google Drive",
};

const ZH_STUDIO_TILES: Record<string, { title: string; description: string }> = {
  Chat: { title: "智能对话", description: "围绕笔记本资料随时提问并附带引用" },
  "Deep research": { title: "深度研究", description: "结合网页与笔记本来源的多步骤研究" },
  "Literature review": { title: "文献综述", description: "筛选学术论文并生成综述报告" },
  "Audio overview": { title: "音频概览", description: "把学习资料转成可随时收听的语音摘要" },
  "Mind map": { title: "思维导图", description: "将核心概念与层级关系可视化呈现" },
  Reports: { title: "学习报告", description: "按需生成学习指南与结构化报告草稿" },
  Flashcards: { title: "记忆闪卡", description: "基于资料自动生成的间隔重复闪卡" },
  Quiz: { title: "互动测验", description: "每道选择题都附带详细原理解析" },
  Infographic: { title: "信息图", description: "将复杂要点提炼成一目了然的视觉图表" },
  "Written questions": { title: "问答题", description: "开放式作答并获得对照资料的即时反馈" },
  Spreadsheets: { title: "电子表格", description: "从资料中提取结构化对比表格" },
  "Shared notebooks": { title: "共享笔记本", description: "通过链接协作或复制他人公开笔记本" },
};

const ZH_AUDIENCES: Record<
  string,
  {
    tab: string;
    heading: string;
    body: string;
    steps: [string, string, string];
    linkLabel: string;
    notebookTitle: string;
    notebookMeta: string;
    outputLabels: string[];
  }
> = {
  students: {
    tab: "学生",
    heading: "九天冲刺，十四讲课程，一本搞定。",
    body: "将整门课程的资料放进同一个笔记本，随时针对没听懂的地方提问，并基于你的课件自动生成复习材料。",
    steps: [
      "上传整门课程的课件、阅读材料与录音",
      "随时对没理解的概念提问并核对出处",
      "用记忆闪卡和模拟测验高效备考",
    ],
    linkLabel: "学生版 Better Memory",
    notebookTitle: "经济学 101 · 期中复习",
    notebookMeta: "14 个来源 · 今日已编辑",
    outputLabels: ["62 张闪卡", "模拟测验", "思维导图", "音频复盘"],
  },
  medical: {
    tab: "医学生",
    heading: "知识点太密，容不得半点蒙混。",
    body: "把高密度医学讲义转化为在遗忘临界点推送的间隔重复闪卡，并用问答题检验你的临床推理而非死记硬背。",
    steps: [
      "导入本周讲义与对应教材章节",
      "生成闪卡组并按每日待复习计划巩固",
      "作答问答题并对照原始课件获得批改反馈",
    ],
    linkLabel: "医学生专属闪卡",
    notebookTitle: "药理学 · 第 6 周",
    notebookMeta: "5 个来源 · 2 小时前编辑",
    outputLabels: ["24 张闪卡 · 12 张待复习", "问答题", "8 分钟音频复盘"],
  },
  researchers: {
    tab: "科研人员",
    heading: "从 200 篇论文中筛出真正关键的 12 篇。",
    body: "检索并导入学术论文，记录可追溯的纳入与排除理由，并按指定引文格式起草文献综述。",
    steps: [
      "检索论文，或通过 DOI、BibTeX 与 Zotero 导入",
      "逐篇筛选并记录清晰的纳入与排除理由",
      "生成附带 PRISMA 流程图的文献综述草稿",
    ],
    linkLabel: "AI 文献综述",
    notebookTitle: "学位论文 · 第二章",
    notebookMeta: "48 篇论文 · 昨日已编辑",
    outputLabels: ["文献对比表", "综述草稿 · APA 7", "深度研究"],
  },
  professionals: {
    tab: "职场人士",
    heading: "快速产出简报，每条结论有据可查。",
    body: "丢进行业报告和长文档，快速生成附带引用的简报，随时点击核对原始页面。",
    steps: [
      "添加行业报告、演示文稿与网页链接",
      "按需生成指定格式的结构化简报",
      "一键分享笔记本给团队成员",
    ],
    linkLabel: "基于来源生成报告",
    notebookTitle: "Q3 市场趋势扫描",
    notebookMeta: "9 个来源 · 已共享给 3 人",
    outputLabels: ["行业简报", "竞品对比表", "信息图"],
  },
};

function getWindowLabel(locale: UiLocale, window: LimitWindow): string {
  if (window === "day") return translate(locale, "billing.window.day");
  if (window === "week") return translate(locale, "billing.window.week");
  return translate(locale, "billing.window.month");
}

function requireLimit(limit: FeatureLimit | null, feature: DailyFeature): FeatureLimit {
  if (!limit) throw new Error(`${feature} has no Free limit`);
  return limit;
}

function getLocalizedFreeFeatures(locale: UiLocale): string[] {
  const chat = requireLimit(FREE_FEATURE_LIMITS.chat, "chat");
  const flashcard = requireLimit(FREE_FEATURE_LIMITS.flashcard, "flashcard");
  const audio = requireLimit(FREE_FEATURE_LIMITS.audio, "audio");
  const litReview = requireLimit(FREE_FEATURE_LIMITS.literatureReview, "literatureReview");
  return [
    translate(locale, "billing.feature.freeNotebooks"),
    translate(locale, "billing.feature.chatMessages", {
      count: chat.rate,
      window: getWindowLabel(locale, chat.window),
    }),
    translate(locale, "billing.feature.freeStudioTools", {
      count: flashcard.rate,
      window: getWindowLabel(locale, flashcard.window),
    }),
    translate(locale, "billing.feature.audioRecaps", {
      count: audio.rate,
      window: getWindowLabel(locale, audio.window),
    }),
    translate(locale, "billing.feature.freeLitReview", {
      count: litReview.rate,
      window: getWindowLabel(locale, litReview.window),
    }),
  ];
}

function getLocalizedProFeatures(locale: UiLocale): string[] {
  const chat = PRO_FEATURE_LIMITS.chat;
  const flashcard = PRO_FEATURE_LIMITS.flashcard;
  const audio = PRO_FEATURE_LIMITS.audio;
  const litReview = PRO_FEATURE_LIMITS.literatureReview;
  const deepResearch = PRO_FEATURE_LIMITS.deepResearch;
  const infographic = PRO_FEATURE_LIMITS.infographic;
  return [
    translate(locale, "billing.feature.proNotebooks"),
    translate(locale, "billing.feature.chatMessages", {
      count: chat.rate,
      window: getWindowLabel(locale, chat.window),
    }),
    translate(locale, "billing.feature.proStudioTools", {
      count: flashcard.rate,
      window: getWindowLabel(locale, flashcard.window),
    }),
    translate(locale, "billing.feature.audioRecaps", {
      count: audio.rate,
      window: getWindowLabel(locale, audio.window),
    }),
    translate(locale, "billing.feature.proLitReviews", {
      count: litReview.rate,
      window: getWindowLabel(locale, litReview.window),
    }),
    translate(locale, "billing.feature.deepResearch", {
      count: deepResearch.rate,
      window: getWindowLabel(locale, deepResearch.window),
    }),
    translate(locale, "billing.feature.infographics", {
      count: infographic.rate,
      window: getWindowLabel(locale, infographic.window),
    }),
  ];
}

export function getLocalizedSourceTypes(locale: UiLocale): SourceType[] {
  if (locale === "en") return SOURCE_TYPES;
  return SOURCE_TYPES.map((item) => ({
    ...item,
    label: ZH_SOURCE_LABELS[item.label] ?? item.label,
  }));
}

export function getLocalizedStudioTiles(locale: UiLocale): StudioTile[] {
  if (locale === "en") return STUDIO_TILES;
  return STUDIO_TILES.map((tile) => {
    const zh = ZH_STUDIO_TILES[tile.title];
    return zh ? { ...tile, title: zh.title, description: zh.description } : tile;
  });
}

export function getLocalizedAudiences(locale: UiLocale): Audience[] {
  if (locale === "en") return AUDIENCES;
  return AUDIENCES.map((aud) => {
    const zh = ZH_AUDIENCES[aud.id];
    if (!zh) return aud;
    return {
      ...aud,
      tab: zh.tab,
      heading: zh.heading,
      body: zh.body,
      steps: zh.steps,
      link: { ...aud.link, label: zh.linkLabel },
      notebook: {
        ...aud.notebook,
        title: zh.notebookTitle,
        meta: zh.notebookMeta,
        outputs: aud.notebook.outputs.map((out, idx) => ({
          ...out,
          label: zh.outputLabels[idx] ?? out.label,
        })),
      },
    };
  });
}

export function getLocalizedPlans(locale: UiLocale): Plan[] {
  if (locale === "en") {
    return PLANS.map((plan) => ({
      ...plan,
      features: plan.id === "free" ? FREE_PLAN_FEATURES : PRO_PLAN_FEATURES,
    }));
  }
  return PLANS.map((plan) =>
    plan.id === "free"
      ? {
          ...plan,
          name: translate(locale, "landing.pricing.freeName"),
          description: translate(locale, "landing.pricing.freeDesc"),
          period: {
            annual: translate(locale, "landing.pricing.freePeriod"),
            monthly: translate(locale, "landing.pricing.freePeriod"),
          },
          features: getLocalizedFreeFeatures(locale),
          cta: translate(locale, "landing.pricing.freeCta"),
        }
      : {
          ...plan,
          name: translate(locale, "landing.pricing.proName"),
          description: translate(locale, "landing.pricing.proDesc"),
          period: {
            annual: translate(locale, "landing.pricing.proAnnualPeriod", {
              yearly: formatUsd(PRO_PRICE_USD.yearly),
            }),
            monthly: translate(locale, "landing.pricing.proMonthlyPeriod"),
          },
          features: getLocalizedProFeatures(locale),
          cta: translate(locale, "landing.pricing.proCta"),
        }
  );
}
