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
  "Google Drive": "Google 云端硬盘",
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
  "Written questions": { title: "简答题练习", description: "开放式作答并获得对照资料的即时反馈" },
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
    heading: "从课件到真正掌握，一站搞定。",
    body: "上传讲义、教材和课堂录音，围绕资料提问，并用间隔重复闪卡和测验备考。",
    steps: ["上传本周的课件与笔记", "生成带详细解析的闪卡和测验", "在遗忘临界点按节奏高效复习"],
    linkLabel: "探索学生学习工具",
    notebookTitle: "神经科学 204 期中复习",
    notebookMeta: "8 个来源 · 今日待复习 24 张闪卡",
    outputLabels: ["记忆闪卡", "模拟测验", "音频复盘"],
  },
  researchers: {
    tab: "科研人员",
    heading: "更快阅读文献，结论有据可查。",
    body: "检索学术论文、导入 DOI / BibTeX，筛选文献并生成带 PRISMA 流程图的文献综述。",
    steps: [
      "检索并导入相关研究论文",
      "逐篇筛选并记录纳入/排除理由",
      "生成带引用的综述报告与对比表",
    ],
    linkLabel: "探索科研工作流",
    notebookTitle: "临床试验系统综述",
    notebookMeta: "42 篇论文 · 已附 PRISMA 流程图",
    outputLabels: ["文献综述", "研究对比表", "深度研究"],
  },
  medical: {
    tab: "医学与法律",
    heading: "面对海量专业资料，不漏关键细节。",
    body: "将厚重的诊疗指南、判例和讲义放进同一个笔记本，每个回答都直接定位到原文段落。",
    steps: ["导入教材章节、指南与案例", "针对复杂概念提问并核对出处", "用简答题检验临床或法理表达"],
    linkLabel: "探索简答题练习",
    notebookTitle: "心血管病学与指南精读",
    notebookMeta: "14 个来源 · 3 份学习指南",
    outputLabels: ["简答题", "思维导图", "学习报告"],
  },
  professionals: {
    tab: "职场人士",
    heading: "快速产出简报，每条数据可溯源。",
    body: "丢进行业报告和长文档，快速生成附带引用的简报，随时点击核对原始页面。",
    steps: [
      "添加行业报告、PPT 与网页链接",
      "按需生成结构化简报或对比表",
      "一键分享笔记本给团队成员",
    ],
    linkLabel: "基于来源生成报告",
    notebookTitle: "Q3 市场趋势扫描",
    notebookMeta: "9 个来源 · 已共享给 3 人",
    outputLabels: ["行业简报", "竞品对比表", "信息图"],
  },
};

const ZH_FREE_FEATURES = [
  "最多 5 个笔记本，每个最多 20 个来源",
  "每日无限基础对话与来源引用",
  "闪卡、测验、思维导图、报告与音频概览",
  "基础文献检索与免费导出工具",
];

const ZH_PRO_FEATURES = [
  "最多 200 个笔记本，每个最多 200 个来源",
  "更高频次的深度研究、文献综述与 AI 生成配额",
  "优先访问高级推理模型与全部 Studio 工具",
  "完整引文格式导出与高配额 PDF / 音频处理",
];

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
          features: ZH_FREE_FEATURES,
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
          features: ZH_PRO_FEATURES,
          cta: translate(locale, "landing.pricing.proCta"),
        }
  );
}
