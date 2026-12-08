import type { FAQItem } from "@/features/landing/constants";
import type { UiLocale } from "@/shared/i18n/locales";
import type { ToolPageConfig } from "./toolPages";
import { FREE_TOOL_PAGES } from "./toolPages";
import { TOOLS_HUB_PAGE } from "./toolsHubPage";

type ToolPageTranslation = Omit<ToolPageConfig, "path" | "keywords">;

const TOOL_PAGES_ZH: Record<string, ToolPageTranslation> = {
  "/tools/pdf-to-flashcards": {
    navLabel: "PDF 转闪卡",
    title: "免费 PDF 转闪卡生成器 — 无需注册，支持 Anki 与 Quizlet 导出 | Better Memory",
    description:
      "免费将 PDF 或课堂笔记一键转为学习闪卡，无需注册账号。支持导出 Anki、Quizlet 或 CSV，也可保存到笔记本进行间隔重复复习。",
    h1: "免费 PDF 转闪卡生成器",
    intro:
      "拖入 PDF 或粘贴笔记，不到一分钟即可生成可直接复习的闪卡组。无需账号、无水印，支持导出 Anki、Quizlet 或 CSV。",
    steps: [
      {
        name: "添加学习资料",
        text: "上传含可选中文字的 PDF（最多 40 页），或直接粘贴课堂笔记、教材章节或文章内容。",
      },
      {
        name: "选择卡片数量",
        text: "可选择生成 10、20 或 30 张闪卡，系统会混合生成问答、填空、判断、概念定义和情境应用题型。",
      },
      {
        name: "生成并逐张核对",
        text: "在线翻阅每张卡片并对照原文检查准确性，确认无误后再开始记忆。",
      },
      {
        name: "导出或继续复习",
        text: "可下载 Anki 导入文件、一键复制到 Quizlet、导出 CSV，或注册免费账号使用间隔重复功能持续复习。",
      },
    ],
    sections: [
      {
        heading: "为什么基于自有资料生成的闪卡更有效",
        paragraphs: [
          "提取练习（在看答案之前主动回忆）是巩固阅读记忆最可靠的方法之一。直接基于你自己的 PDF 生成的卡片，会精准覆盖课程真正考察的事实、术语与推导逻辑。",
          "间隔重复则会在你即将遗忘的时间点再次推送卡片。Anki 与 Better Memory 都采用这种方式排期复习，每天只需几分钟即可让整套知识保持清晰。",
        ],
      },
      {
        heading: "如何将闪卡导入 Anki",
        paragraphs: [
          "点击“下载 Anki 文件”保存 .txt 文件。在 Anki 中选择“文件 → 导入”，选中该文件并确认字段对应“正面（Front）”和“背面（Back）”。文件已预设为制表符分隔的纯文本格式，Anki 会自动识别。",
        ],
      },
      {
        heading: "如何将闪卡导入 Quizlet",
        paragraphs: [
          "点击“复制到 Quizlet”。在 Quizlet 中新建学习集，选择“导入”并粘贴内容，将“词语与定义之间”设为制表符（Tab），将“卡片之间”设为换行符（New line）即可。",
        ],
      },
      {
        heading: "免费版工具支持与不支持的内容",
        paragraphs: [
          "免费工具直接在你的浏览器本地提取 PDF 文本层，原文件不会上传。若 PDF 为纯图片扫描件（不含文字层），则无法直接读取。注册 Better Memory 免费账号后即可使用扫描件 OCR 识别，并支持课件、YouTube 视频与网页来源。",
        ],
      },
    ],
    faqs: [
      {
        question: "这款闪卡生成器真的免费吗？",
        answer:
          "是的。无需账号每天即可免费生成最多 3 组闪卡并全部导出。注册免费账号后可获得更多每日额度、扫描版 PDF 的 OCR 识别以及间隔重复复习功能。",
      },
      {
        question: "使用前需要注册账号吗？",
        answer:
          "不需要。你可以直接免登录生成并导出。只有当你想把闪卡保存到笔记本中按计划复习时，才需要注册账号。",
      },
      {
        question: "我的 PDF 文件会被上传到服务器吗？",
        answer:
          "不会。PDF 文本会在你的浏览器本地提取，仅将提取后的纯文本发送用于生成卡片；除非你主动保存到账号，否则不会留存任何内容。",
      },
      {
        question: "支持导出到 Anki 或 Quizlet 吗？",
        answer:
          "支持。你可以下载可直接导入 Anki 的文本文件、一键复制 Quizlet 格式，或导出 CSV 用 Excel、Google Sheets、RemNote 及大多数闪卡软件打开。",
      },
      {
        question: "为什么我的 PDF 提示没有可提取的文字？",
        answer:
          "该 PDF 很可能是扫描件，页面内容为图片而没有文本层。你可以改为直接粘贴文字，或免费注册 Better Memory 账号将 PDF 上传到笔记本中自动进行 OCR 识别。",
      },
      {
        question: "生成的闪卡准确吗？",
        answer:
          "卡片严格基于你提供的资料生成，并会自动过滤空白面、重复项以及题面泄露答案的情况；但 AI 仍可能存在误差，正式复习前建议快速核对一遍。",
      },
    ],
    related: [
      { path: "/students/ai-flashcards", label: "笔记本中的 AI 闪卡" },
      { path: "/students/ai-quizzes", label: "AI 测验生成器" },
      { path: "/students", label: "全部学生学习工具" },
    ],
  },
  "/tools/prisma-flow-diagram": {
    navLabel: "PRISMA 流程图",
    title: "免费 PRISMA 2020 流程图生成器 — 无需注册，导出 SVG 与 PNG | Better Memory",
    description:
      "在浏览器中在线绘制符合 PRISMA 2020 规范的系统综述流程图。输入筛选数量、自动校验加减逻辑，并免费导出无水印 SVG 或 PNG。",
    h1: "免费 PRISMA 2020 流程图生成器",
    intro:
      "输入文献检索与筛选各阶段数量，即可实时生成符合 PRISMA 2020 标准的流程图。支持导出 SVG 或 PNG 用于论文投稿，免费、无需账号、不上传数据。",
    steps: [
      {
        name: "填写检索识别数据",
        text: "输入数据库与临床试验注册库检出的记录数，以及初筛前剔除的重复记录和其他记录数。",
      },
      {
        name: "补充初筛与全文评估结果",
        text: "填写初筛记录数与排除数、拟获取全文数、未获取数、全文资格评估数，并逐条注明全文排除原因。",
      },
      {
        name: "核对数量一致性提示",
        text: "若上下框数量加减不平，输入框下方会给出算术提示；同时流程图仍会严格按你输入的数字绘制，不强制拦截。",
      },
      {
        name: "导出图片或复制链接",
        text: "可下载高清矢量 SVG 用于期刊排版，或下载 2 倍分辨率 PNG 用于演示汇报，也可复制链接随时重新打开编辑。",
      },
    ],
    sections: [
      {
        heading: "每个阶段框应填写什么内容",
        paragraphs: [
          "识别阶段（Identification）统计检索返回的全部记录，以及初筛前移除的记录：重复文献、自动化工具标记的不合格文献，以及因其他原因剔除的记录。",
          "筛选阶段（Screening）依次追踪标题/摘要初筛、全文获取与全文资格评估过程，每项全文排除都需要写明原因。纳入阶段（Included）则汇总最终纳入综述的研究数量及其对应的文献报告数。",
        ],
      },
      {
        heading: "仅数据库/注册库，或同时包含其他途径",
        paragraphs: [
          "如果你的文献还来自网站、机构报告或引文追溯，可开启“其他识别途径”开关。流程图会自动增加右侧分栏，并将两列结果共同汇入最终的纳入框。",
        ],
      },
      {
        heading: "PRISMA 2020 与 PRISMA 2009 的主要区别",
        paragraphs: [
          "PRISMA 2020 区分了“记录（records，即题录与摘要）”和“报告（reports，即全文文献）”，新增了研究注册库、可选的“其他识别途径”分栏，并要求细分初筛前的移除原因。若目标期刊仍要求 2009 版格式，请以投稿指南为准。",
        ],
      },
      {
        heading: "在论文手稿中使用该流程图",
        paragraphs: [
          "SVG 矢量图在任意缩放下都保持锐利，可直接插入 Word、PowerPoint 或用 Inkscape、Illustrator 二次编辑；PNG 以两倍屏幕清晰度导出。模板引用格式：Page MJ, McKenzie JE, Bossuyt PM, et al. The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. BMJ 2021;372:n71。",
          "流程图属于报告辅助工具：绘制流程图本身并不等同于研究已遵循 PRISMA 声明，投稿时请一并核对完整的 PRISMA 清单。",
        ],
      },
    ],
    faqs: [
      {
        question: "这款 PRISMA 流程图生成器免费吗？",
        answer: "完全免费。你可以不限次数制作并下载流程图，无需注册账号，也没有水印。",
      },
      {
        question: "我输入的数据会被上传吗？",
        answer:
          "不会。流程图完全在浏览器本地绘制。分享链接中的数据仅保存在 URL 的 # 片段之后，浏览器不会将其发送到服务器。",
      },
      {
        question: "它使用的是哪个版本的 PRISMA 模板？",
        answer:
          "采用新版系统综述的 PRISMA 2020 流程图模板，支持“仅数据库与注册库”以及“含其他识别途径”两种布局。暂不支持更新版综述模板。",
      },
      {
        question: "下载后还能继续编辑流程图吗？",
        answer:
          "可以。导出的 SVG 保留了每个方框与连线的独立矢量元素，可在 Inkscape、Illustrator 或 PowerPoint 中直接编辑。若仅修改数字，重新打开分享链接再导出会更快捷。",
      },
      {
        question: "论文中应该如何引用 PRISMA 2020 模板？",
        answer:
          "Page MJ, McKenzie JE, Bossuyt PM, et al. The PRISMA 2020 statement: an updated guideline for reporting systematic reviews. BMJ 2021;372:n71。该模板遵循 CC BY 4.0 许可协议。",
      },
      {
        question: "为什么某些输入框下方会出现警告提示？",
        answer:
          "这表示该项数值与上方各框的算术关系不一致（例如初筛记录数通常应等于识别总数减去初筛前移除数）。该提示仅作校验参考，不会阻止生成或导出。",
      },
    ],
    related: [
      { path: "/research/ai-literature-review", label: "带筛选流程的 AI 文献综述" },
      { path: "/research/academic-paper-discovery", label: "为综述检索学术论文" },
      { path: "/compare", label: "对比主流科研工具" },
    ],
  },
};

const TOOLS_HUB_FAQS_ZH: FAQItem[] = [
  {
    question: "这些工具真的免费吗？",
    answer:
      "是的。本页所有工具均可免登录直接使用，导出结果不带任何水印。涉及 AI 生成的工具对未登录访客设有每日次数上限，注册免费账号后可提升额度。",
  },
  {
    question: "使用前需要注册账号吗？",
    answer:
      "不需要。你可以直接打开工具并下载结果。只有当你想把资料长期保存在笔记本中、持续提问和生成更多学习材料时，才需要免费注册。",
  },
  {
    question: "免费工具和 Better Memory 账号有什么区别？",
    answer:
      "免费工具面向单次快捷任务：提交一份输入即可拿到结果。Better Memory 笔记本则能把你的 PDF、课件、视频与论文集中管理，支持带引用的跨来源问答，并一键生成闪卡、测验、思维导图、报告和音频概览。",
  },
];

export function localizeToolPage(page: ToolPageConfig, locale: UiLocale): ToolPageConfig {
  if (locale !== "zh-CN") return page;
  const zh = TOOL_PAGES_ZH[page.path];
  if (!zh) return page;
  return { ...page, ...zh };
}

export function getLocalizedToolPages(locale: UiLocale): ToolPageConfig[] {
  return FREE_TOOL_PAGES.map((page) => localizeToolPage(page, locale));
}

export function getLocalizedToolsHub(locale: UiLocale) {
  if (locale !== "zh-CN") {
    return {
      title: TOOLS_HUB_PAGE.title,
      description: TOOLS_HUB_PAGE.description,
      navLabel: TOOLS_HUB_PAGE.navLabel,
      faqs: TOOLS_HUB_PAGE.faqs,
    };
  }
  return {
    title: "免费 AI 学习与科研工具 — 无需注册 | Better Memory",
    description: "面向学生与科研人员的免费在线工具，在浏览器中免登录直接使用、导出无水印。",
    navLabel: "免费工具",
    faqs: TOOLS_HUB_FAQS_ZH,
  };
}
