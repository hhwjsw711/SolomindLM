import type { LucideIcon } from "lucide-react";
import {
  BookOpen,
  FileInput,
  FileText,
  Globe,
  Presentation,
  ScrollText,
  Search,
  Telescope,
  Youtube,
} from "lucide-react";
import type { ReactNode } from "react";
import type { UiLocale } from "@/shared/i18n/locales";
import type { OutputCardShape } from "./components/content/OutputCard";
import { AnswerDemo } from "./components/home/demo/CitationDemo";
import { LiteratureTableDemo } from "./components/home/demo/ResearchDemo";
import { FlashcardDemo, QuizDemo } from "./components/home/demo/StudyDemo";
import type { Tone } from "./components/home/tone";

interface SceneSource {
  name: string;
  meta: string;
  icon: LucideIcon;
  tone: Tone;
}

type SceneOutput =
  | { kind: "demo"; render: (className: string) => ReactNode }
  | { kind: "card"; title: string; meta: string; rows: string[]; shape?: OutputCardShape };

interface IntentScene {
  sources: SceneSource[];
  output: SceneOutput;
}

/*
 * The "Your source → What you get" picture on each tool page. Sources match the page's
 * `sourceToOutput.source` caption; the output reuses a home demo card only when the demo's topic matches
 * the page's `sourceToOutput.output` caption, otherwise it is an `OutputCard`.
 */
const INTENT_SCENES: Record<string, IntentScene> = {
  sourceUpload: {
    sources: [
      { name: "Lecture 3 · Cell signalling.pdf", meta: "18 pages", icon: FileText, tone: "pdf" },
      { name: "Week 3 recap", meta: "YouTube · 14 min", icon: Youtube, tone: "video" },
    ],
    output: {
      kind: "card",
      title: "Week 3 · Cell biology",
      meta: "2 sources ready",
      rows: ["Chat with your sources", "Make flashcards", "Generate a quiz"],
    },
  },
  sourceDiscovery: {
    sources: [
      { name: "Search: climate policy", meta: "News · last 30 days", icon: Search, tone: "web" },
    ],
    output: {
      kind: "card",
      title: "Imported articles",
      meta: "20 found",
      rows: [
        "Carbon pricing in the EU",
        "City heat-resilience targets",
        "Emissions trading prices",
      ],
    },
  },
  notebookSharing: {
    sources: [
      { name: "BIO 201 · Midterm", meta: "6 sources · 3 outputs", icon: BookOpen, tone: "share" },
    ],
    output: {
      kind: "card",
      title: "Share link",
      meta: "Anyone with the link",
      rows: ["View · read and study", "Fork · make their own copy"],
    },
  },
  flashcards: {
    sources: [
      { name: "Ch. 10 · Beta blockers.pdf", meta: "32 pages", icon: FileText, tone: "pdf" },
      { name: "Lecture 12 slides", meta: "48 slides", icon: Presentation, tone: "book" },
    ],
    output: { kind: "demo", render: (className) => <FlashcardDemo className={className} /> },
  },
  quiz: {
    sources: [
      { name: "Unit 4 notes", meta: "12 pages", icon: FileText, tone: "book" },
      { name: "Textbook § 10.3", meta: "Pharmacology", icon: BookOpen, tone: "book" },
    ],
    output: { kind: "demo", render: (className) => <QuizDemo className={className} /> },
  },
  audio: {
    sources: [
      { name: "Sleep and memory", meta: "Article", icon: Globe, tone: "web" },
      { name: "Spaced practice", meta: "Article", icon: Globe, tone: "web" },
      { name: "Class notes", meta: "6 pages", icon: FileText, tone: "book" },
    ],
    output: {
      kind: "card",
      title: "Audio overview",
      meta: "8 min · two voices",
      shape: "waveform",
      rows: ["Why sleep helps memory stick"],
    },
  },
  mindmap: {
    sources: [
      { name: "Ch. 6 · Cell signalling.pdf", meta: "40 pages", icon: FileText, tone: "pdf" },
    ],
    output: {
      kind: "card",
      title: "Cell signalling",
      meta: "Mind map · 18 ideas",
      rows: ["Receptors", "Second messengers", "Kinase cascades", "Switching the signal off"],
    },
  },
  reports: {
    sources: [
      { name: "Reading 1 · Supply shocks.pdf", meta: "14 pages", icon: FileText, tone: "pdf" },
      { name: "Reading 2 · Monetary policy.pdf", meta: "22 pages", icon: FileText, tone: "pdf" },
    ],
    output: {
      kind: "card",
      title: "Study guide · Unit 3",
      meta: "Report · 6 sections",
      rows: [
        "1. Key terms",
        "2. How supply shocks spread",
        "3. What central banks can do",
        "4. Likely exam questions",
      ],
    },
  },
  infographic: {
    sources: [
      { name: "Lecture 5 · Photosynthesis.pdf", meta: "20 pages", icon: FileText, tone: "pdf" },
      { name: "Lecture 6 · Calvin cycle.pdf", meta: "16 pages", icon: FileText, tone: "pdf" },
    ],
    output: {
      kind: "card",
      title: "Photosynthesis in four steps",
      meta: "Infographic · 1 page",
      rows: ["Light is absorbed", "Water is split", "ATP and NADPH are made", "Carbon is fixed"],
    },
  },
  // A history card, not WrittenQuestionDemo: that demo is pharmacology and this page's sources are history.
  writtenQuestions: {
    sources: [
      { name: "Treaty of Versailles", meta: "Primary source", icon: ScrollText, tone: "book" },
      { name: "Wilson's Fourteen Points", meta: "Primary source", icon: ScrollText, tone: "book" },
    ],
    output: {
      kind: "card",
      title: "Essay prompt · 2 of 5",
      meta: "Written questions",
      rows: [
        "Explain why the Treaty of Versailles fuelled German resentment.",
        "Feedback · 4 / 5: strong on reparations; add the war guilt clause.",
      ],
    },
  },
  spreadsheets: {
    sources: [
      { name: "Retailer.pdf", meta: "Case A", icon: FileText, tone: "pdf" },
      { name: "Airline.pdf", meta: "Case B", icon: FileText, tone: "pdf" },
      { name: "Telecom.pdf", meta: "Case C", icon: FileText, tone: "pdf" },
    ],
    output: {
      kind: "card",
      title: "Case comparison",
      meta: "Spreadsheet · 3 rows",
      shape: "columns",
      rows: [
        "Case · Revenue · Margin",
        "Retailer · $4.2B · 6%",
        "Airline · $9.8B · 3%",
        "Telecom · $6.1B · 18%",
      ],
    },
  },
  academicDiscovery: {
    sources: [
      {
        name: "Search: transformers in biology",
        meta: "OpenAlex · Semantic Scholar",
        icon: Search,
        tone: "research",
      },
    ],
    output: {
      kind: "card",
      title: "Papers found",
      meta: "Sorted by citations",
      rows: [
        "Transformer models for protein structure · 2023",
        "Attention-based gene expression prediction · 2024",
        "Language models for single-cell data · 2025",
      ],
    },
  },
  paperImport: {
    sources: [
      {
        name: "thesis-project.bib",
        meta: "Zotero export · 24 entries",
        icon: FileInput,
        tone: "pdf",
      },
    ],
    output: {
      kind: "card",
      title: "Imported papers",
      meta: "24 papers · metadata attached",
      rows: ["DOI, authors and year filled in", "Abstracts attached", "Ready to read and cite"],
    },
  },
  citationStyles: {
    sources: [
      {
        name: "12 imported articles",
        meta: "Notebook papers",
        icon: BookOpen,
        tone: "literature",
      },
    ],
    output: {
      kind: "card",
      title: "References · APA 7",
      meta: "Bibliography",
      rows: [
        "Nguyen, L. (2024). Sleep and memory consolidation. Journal of Cognitive Science, 12(3), 45–61.",
        "Okafor, C., & Lind, M. (2023). Spaced practice in undergraduate biology. Learning Research, 8(1), 3–19.",
      ],
    },
  },
  literatureReview: {
    sources: [
      {
        name: "β-blockers in reactive airway disease.pdf",
        meta: "Meta-analysis",
        icon: FileText,
        tone: "pdf",
      },
      { name: "Bisoprolol in mild asthma.pdf", meta: "RCT", icon: FileText, tone: "pdf" },
      {
        name: "+ 22 more papers",
        meta: "Beta blockers in asthma",
        icon: BookOpen,
        tone: "literature",
      },
    ],
    output: { kind: "demo", render: (className) => <LiteratureTableDemo className={className} /> },
  },
  chat: {
    sources: [
      { name: "Ch. 10 · Beta blockers.pdf", meta: "32 pages", icon: FileText, tone: "pdf" },
      { name: "Lecture 12 slides", meta: "48 slides", icon: Presentation, tone: "book" },
      { name: "Asthma guideline.pdf", meta: "60 pages", icon: FileText, tone: "pdf" },
    ],
    output: { kind: "demo", render: (className) => <AnswerDemo className={className} /> },
  },
  deepResearch: {
    sources: [
      {
        name: "Question: are beta blockers safe in asthma?",
        meta: "10 notebook papers",
        icon: Telescope,
        tone: "research",
      },
    ],
    output: {
      kind: "card",
      title: "Research report",
      meta: "Web + notebook sources",
      rows: [
        "1. Background",
        "2. What the trials show",
        "3. Where sources disagree",
        "Sources · 10 notebook · 14 web",
      ],
    },
  },
};

type SceneLocalization = {
  sources: Array<{ name: string; meta: string }>;
  output?: { title: string; meta: string; rows: string[] };
};

const INTENT_SCENES_ZH: Record<string, SceneLocalization> = {
  sourceUpload: {
    sources: [
      { name: "第 3 讲 · 细胞信号传导.pdf", meta: "18 页" },
      { name: "第 3 周课程回顾", meta: "YouTube · 14 分钟" },
    ],
    output: {
      title: "第 3 周 · 细胞生物学",
      meta: "2 份来源已就绪",
      rows: ["与自有资料对话", "生成复习闪卡", "创建自测题"],
    },
  },
  sourceDiscovery: {
    sources: [{ name: "检索：气候政策", meta: "新闻 · 近 30 天" }],
    output: {
      title: "已导入文章",
      meta: "找到 20 篇",
      rows: ["欧盟碳定价机制进展", "城市高温韧性目标", "碳排放交易价格趋势"],
    },
  },
  notebookSharing: {
    sources: [{ name: "BIO 201 · 期中复习", meta: "6 份来源 · 3 项产出" }],
    output: {
      title: "分享链接",
      meta: "知道链接的人可访问",
      rows: ["查看 · 直接阅读与复习", "复制 · 保存为自己的副本"],
    },
  },
  flashcards: {
    sources: [
      { name: "第 10 章 · β 受体阻滞剂.pdf", meta: "32 页" },
      { name: "第 12 讲课程课件", meta: "48 页幻灯片" },
    ],
  },
  quiz: {
    sources: [
      { name: "第 4 单元笔记", meta: "12 页" },
      { name: "教材 § 10.3", meta: "药理学" },
    ],
  },
  audio: {
    sources: [
      { name: "睡眠与记忆巩固", meta: "网页文章" },
      { name: "间隔练习研究", meta: "网页文章" },
      { name: "课堂笔记", meta: "6 页" },
    ],
    output: {
      title: "语音概览",
      meta: "8 分钟 · 双人播客",
      rows: ["为什么睡眠有助于稳固记忆"],
    },
  },
  mindmap: {
    sources: [{ name: "第 6 章 · 细胞信号传导.pdf", meta: "40 页" }],
    output: {
      title: "细胞信号传导",
      meta: "思维导图 · 18 个概念",
      rows: ["膜受体与配体", "第二信使通路", "激酶级联放大", "信号终止与负反馈"],
    },
  },
  reports: {
    sources: [
      { name: "阅读 1 · 供给冲击.pdf", meta: "14 页" },
      { name: "阅读 2 · 货币政策.pdf", meta: "22 页" },
    ],
    output: {
      title: "学习指南 · 第 3 单元",
      meta: "报告 · 6 个章节",
      rows: [
        "1. 核心术语梳理",
        "2. 供给冲击的传导机制",
        "3. 央行的应对政策工具",
        "4. 高频考点与模拟问题",
      ],
    },
  },
  infographic: {
    sources: [
      { name: "第 5 讲 · 光合作用.pdf", meta: "20 页" },
      { name: "第 6 讲 · 卡尔文循环.pdf", meta: "16 页" },
    ],
    output: {
      title: "光合作用四步核心流程",
      meta: "信息图 · 单页",
      rows: ["吸收光能", "光解水释放氧气", "合成 ATP 与 NADPH", "固定二氧化碳"],
    },
  },
  writtenQuestions: {
    sources: [
      { name: "《凡尔赛条约》选段", meta: "一手史料" },
      { name: "威尔逊《十四点原则》", meta: "一手史料" },
    ],
    output: {
      title: "论述题 · 第 2 / 5 题",
      meta: "书面问答题",
      rows: [
        "分析《凡尔赛条约》如何激化德国国内的不满情绪。",
        "批改反馈 · 4 / 5：赔款部分论述扎实，建议补充战争罪责条款。",
      ],
    },
  },
  spreadsheets: {
    sources: [
      { name: "零售企业案例.pdf", meta: "案例 A" },
      { name: "航空公司案例.pdf", meta: "案例 B" },
      { name: "电信运营商案例.pdf", meta: "案例 C" },
    ],
    output: {
      title: "多案例核心指标对比",
      meta: "数据表格 · 3 行",
      rows: [
        "案例 · 营收 · 利润率",
        "零售企业 · $4.2B · 6%",
        "航空公司 · $9.8B · 3%",
        "电信运营商 · $6.1B · 18%",
      ],
    },
  },
  academicDiscovery: {
    sources: [
      {
        name: "检索：Transformer 在生物学中的应用",
        meta: "OpenAlex · Semantic Scholar",
      },
    ],
    output: {
      title: "检索到的论文",
      meta: "按被引次数排序",
      rows: [
        "蛋白质结构预测中的 Transformer 模型 · 2023",
        "基于注意力机制的基因表达预测 · 2024",
        "面向单细胞数据的语言模型进展 · 2025",
      ],
    },
  },
  paperImport: {
    sources: [{ name: "thesis-project.bib", meta: "Zotero 导出 · 24 条题录" }],
    output: {
      title: "已导入论文",
      meta: "24 篇论文 · 附完整元数据",
      rows: ["自动补齐 DOI、作者与年份", "关联论文摘要", "随时可阅读、问答与引用"],
    },
  },
  citationStyles: {
    sources: [{ name: "12 篇已导入期刊论文", meta: "笔记本论文来源" }],
    output: {
      title: "参考文献 · APA 7",
      meta: "规范引文列表",
      rows: [
        "Nguyen, L. (2024). Sleep and memory consolidation. Journal of Cognitive Science, 12(3), 45–61.",
        "Okafor, C., & Lind, M. (2023). Spaced practice in undergraduate biology. Learning Research, 8(1), 3–19.",
      ],
    },
  },
  literatureReview: {
    sources: [
      { name: "气道高反应性疾病中的 β 受体阻滞剂.pdf", meta: "荟萃分析" },
      { name: "比索洛尔用于轻度哮喘患者.pdf", meta: "随机对照试验" },
      { name: "+ 其余 22 篇论文", meta: "哮喘与 β 受体阻滞剂" },
    ],
  },
  chat: {
    sources: [
      { name: "第 10 章 · β 受体阻滞剂.pdf", meta: "32 页" },
      { name: "第 12 讲课程课件", meta: "48 页幻灯片" },
      { name: "哮喘诊疗指南.pdf", meta: "60 页" },
    ],
  },
  deepResearch: {
    sources: [
      {
        name: "研究问题：β 受体阻滞剂在哮喘患者中是否安全？",
        meta: "10 篇笔记本论文",
      },
    ],
    output: {
      title: "深度研究报告",
      meta: "网页检索 + 笔记本来源",
      rows: [
        "1. 研究背景",
        "2. 临床试验核心证据",
        "3. 不同文献的分歧点",
        "来源 · 10 篇笔记本论文 · 14 条网页来源",
      ],
    },
  },
};

export function getIntentScene(
  intentKey: string,
  locale: UiLocale = "en"
): IntentScene | undefined {
  const base = INTENT_SCENES[intentKey];
  if (!base || locale !== "zh-CN") {
    return base;
  }
  const zh = INTENT_SCENES_ZH[intentKey];
  if (!zh) {
    return base;
  }
  return {
    sources: base.sources.map((source, index) => ({
      ...source,
      name: zh.sources[index]?.name ?? source.name,
      meta: zh.sources[index]?.meta ?? source.meta,
    })),
    output:
      base.output.kind === "card" && zh.output
        ? {
            ...base.output,
            title: zh.output.title,
            meta: zh.output.meta,
            rows: zh.output.rows,
          }
        : base.output,
  };
}
