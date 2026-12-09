import { FREE_FEATURE_LIMITS, PRO_FEATURE_LIMITS } from "@convex/_lib/errors";
import { formatUsd, PRO_PRICE_USD, PRO_YEARLY_PER_MONTH_USD } from "@/features/billing/planPricing";
import type { SeoContentPageTranslation } from "./localizeLandingPages";

const FREE = FREE_FEATURE_LIMITS;
const PRO = PRO_FEATURE_LIMITS;
const FREE_STUDIO_PER_DAY = FREE.flashcard?.rate ?? 0;
const PRO_YEARLY = formatUsd(PRO_YEARLY_PER_MONTH_USD);
const PRO_MONTHLY = formatUsd(PRO_PRICE_USD.monthly);

const SOLOMINDLM_PRICING_ZH = `免费版：5 个笔记本、每个笔记本 20 个来源，每日 ${FREE.chat?.rate} 条对话消息、每项工作室工具每日 ${FREE_STUDIO_PER_DAY} 次生成，每周 ${FREE.audio?.rate} 次音频概览，每 30 天 ${FREE.literatureReview?.rate} 次文献综述；深度研究和信息图仅限 Pro。Pro 版：年付 ${PRO_YEARLY}/月或月付 ${PRO_MONTHLY}/月，含 200 个笔记本、每个 200 个来源，每日每项工作室工具 ${PRO.flashcard.rate} 次生成、${PRO.audio.rate} 次音频概览、${PRO.infographic.rate} 次信息图、${PRO.literatureReview.rate} 次文献综述和 ${PRO.deepResearch.rate} 次深度研究。`;

export const COMPETITOR_COMPARE_PAGES_ZH: Record<string, SeoContentPageTranslation> = {
  "/compare/better-memory-vs-notebooklm": {
    title: "Better Memory 对比 NotebookLM（现 Gemini Notebook）",
    description:
      "对比 Better Memory 与 Google 于 2026 年 7 月更名的 Gemini Notebook（原 NotebookLM）：来源类型、学习工具、学术科研、引文格式、限额与定价。",
    h1: "Better Memory 对比 NotebookLM（现已更名为 Gemini Notebook）",
    h1Accent: "现已更名为 Gemini Notebook",
    intro:
      "Google 于 2026 年 7 月 16 日将 NotebookLM 更名为 Gemini Notebook。它依然是最广为人知的自有资料对话工具，免费额度非常慷慨，工作室产出形式也最丰富，涵盖音频与视频概览、演示文稿和数据表。Better Memory 同样立足自有来源，并在学术科研方向走得更深：内置学术论文检索、DOI 与 BibTeX 导入、带筛选依据的文献综述和 12 种规范引文格式，同时提供文件夹管理与间隔重复闪卡。",
    quickAnswer: {
      chooseCompetitor:
        "如果你看重超大的免费额度（100 个笔记本、每个 50 个来源）、视频概览、幻灯片、数据表、80 多种音频语言，以及与 Google Drive 和 Gemini 应用的深度整合，选 Gemini Notebook 更合适。",
      chooseSolomindlm:
        "如果你的重心在学术科研与系统学习：需要检索四大主流学术数据库、通过 DOI 或 BibTeX 导入论文、运行带筛选理由和证据表的文献综述、输出 12 种规范引文、用文件夹管理笔记本，或使用间隔重复闪卡和批改式书面问答题，选 Better Memory 更合适。",
    },
    comparisonTable: [
      {
        topic: "溯源对话",
        solomindlm:
          "基于笔记本来源作答并附引用与溯源核查；支持在六款开源模型间切换；支持语音输入。",
        competitor: "基于笔记本来源作答并附引用；由 Google Gemini 模型驱动。",
      },
      {
        topic: "查找与导入来源",
        solomindlm:
          "支持网页搜索及 OpenAlex、Semantic Scholar、arXiv、PubMed Central 检索并显示引用数；支持 DOI、arXiv ID、BibTeX 与 RIS 导入。",
        competitor:
          "支持针对网页或 Google Drive 的快速/深度研究；文档未提及学术数据库检索或题录导入。",
      },
      {
        topic: "文献综述",
        solomindlm:
          "提供纳入/排除理由、PRISMA 风格计数、由你审批的提取列、证据表及 12 种引文格式的综述成稿。",
        competitor: "支持 Deep Research 报告与数据表；未见引文格式排版说明。",
      },
      {
        topic: "学习工具",
        solomindlm:
          "支持间隔重复的闪卡、测验、带批改反馈的书面问答题、思维导图、报告、信息图和表格。",
        competitor: "支持闪卡、测验、思维导图、报告、信息图、数据表和幻灯片；未见间隔重复说明。",
      },
      {
        topic: "音频与视频",
        solomindlm: "支持深度探讨、简报、批判点评、辩论四种音频概览格式，支持 16 种输出语言。",
        competitor:
          "支持同样四种格式的音频概览（80+ 种语言），并支持讲解、短视频与电影级视频概览。",
      },
      {
        topic: "组织与协作",
        solomindlm: "支持用文件夹整理笔记本；可邀请协作者编辑，或分享供他人复制的分支链接。",
        competitor: "未见文件夹功能说明；支持来源自动打标；最多可与 50 人以查看或编辑权限共享。",
      },
      {
        topic: "使用限额",
        solomindlm:
          "免费版：5 个笔记本、每个 20 个来源。Pro 版：200 个笔记本、每个 200 个来源。各工具额度明确固定，大多每日重置。",
        competitor:
          "免费版：100 个笔记本、每个 50 个来源。高阶方案最高 500 个笔记本、每个 300 至 600 个来源。用量限额每 5 小时按算力刷新。",
      },
      {
        topic: "定价",
        solomindlm: `提供免费版；Pro 年付 ${PRO_YEARLY}/月或月付 ${PRO_MONTHLY}/月。`,
        competitor: "提供免费版，或通过 Google AI 方案订阅：Plus $4.99/月、Pro $19.99/月及 Ultra。",
      },
    ],
    sources: [
      { label: "Google 公告：NotebookLM 现已更名为 Gemini Notebook" },
      { label: "Gemini Notebook 方案与限额" },
      { label: "Gemini Notebook 工作室与共享说明" },
      { label: "Gemini Notebook 支持的来源类型" },
      { label: "Gemini Notebook 弹性用量限额说明" },
      { label: "Gemini Notebook 学习工具更新（2026 年 9 月）" },
    ],
    sections: [
      {
        h2: "NotebookLM 现在改名叫 Gemini Notebook 了吗？",
        paragraphs: [
          "是的。Google 于 2026 年 7 月 16 日将 NotebookLM 更名为 Gemini Notebook，旧域名 notebooklm.google 现已自动跳转到 notebook.google。它仍是独立产品，同时其笔记本可与 Gemini 应用同步。本页内容均基于更名后的版本进行对比。",
        ],
      },
      {
        h2: "什么时候选 Gemini Notebook 更好？",
        paragraphs: [
          "在功能广度和免费容量方面，Gemini Notebook 很难被超越：免费版即给到 100 个笔记本（每个 50 个来源），支持 Better Memory 没有的视频概览和幻灯片生成，音频概览更是覆盖 80 多种语言。如果你本来就深度使用 Google Drive 和 Gemini，接入几乎零成本。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "当你的笔记本围绕学术论文与科研写作展开时，Better Memory 会更顺手。它原生集成了论文检索、文献题录导入、结构化文献综述与规范引文排版，这些都是 Gemini Notebook 官方文档中尚未覆盖的环节。",
        ],
        bullets: [
          "需要直接检索 OpenAlex、Semantic Scholar、arXiv 或 PubMed Central 并一键加入论文",
          "希望通过 DOI 或 Zotero / Mendeley 导出的 BibTeX 快速导入文献",
          "需要包含筛选依据、PRISMA 风格计数和证据表的文献综述流程",
          "需要按 APA、MLA、Chicago、AMA、IEEE、Vancouver、Harvard 等规范排版参考文献",
          "习惯用文件夹对笔记本进行分层归类",
          "需要间隔重复闪卡或依据原文批改的论述题练习",
          "更偏好透明固定的每日工具配额，而不是每 5 小时按算力动态刷新的限额",
        ],
      },
      {
        h2: "从 PDF 学习的体验哪款更好？",
        paragraphs: [
          "两者都能基于你上传的 PDF 生成闪卡、测验、思维导图和音频概览。Gemini Notebook 多出视频概览和幻灯片；Better Memory 则多了闪卡间隔重复调度、带批改反馈的书面问答题以及可编辑报告。根据你的课程考核方式来选即可。",
        ],
      },
    ],
    faqs: [
      {
        question: "最好的 NotebookLM 替代品是什么？",
        answer:
          "取决于你的使用场景。如果侧重学术研究，Better Memory 在自有资料笔记本的基础上补齐了论文检索、文献导入、文献综述和 12 种引文格式；如果追求最大免费额度以及视频/幻灯片产出，Gemini Notebook 本身依然最出色。",
      },
      {
        question: "有免费的 NotebookLM 替代工具吗？",
        answer:
          "有。Better Memory 免费版包含 5 个笔记本（每个 20 个来源）以及每项学习工具的每日额度。不过 Gemini Notebook 自身的免费容量更大（100 个笔记本、每个 50 个来源）。",
      },
      {
        question: "NotebookLM 怎么不见了？",
        answer:
          "Google 在 2026 年 7 月 16 日将其更名为 Gemini Notebook，原有笔记本和功能均完整保留，访问旧网址 notebooklm.google 会自动跳转至 notebook.google。",
      },
      {
        question: "NotebookLM 支持 APA 或 MLA 引文格式吗？",
        answer:
          "Gemini Notebook 帮助中心未提及引文格式排版功能。Better Memory 内置 APA 7、MLA 9、Chicago、AMA、IEEE、Vancouver、Harvard 等 12 种引文格式。",
      },
      {
        question: "NotebookLM 有文件夹功能吗？",
        answer:
          "Gemini Notebook 帮助中心未介绍文件夹功能，仅提供来源自动标签。Better Memory 支持创建文件夹归类笔记本，并可在文件夹间自由移动。",
      },
      {
        question: "可以把 Zotero 或 DOI 文献导入 NotebookLM 吗？",
        answer:
          "Google 官方文档未提及 DOI、BibTeX 或 Zotero 导入。Better Memory 支持通过 DOI、arXiv ID，以及从 Zotero 或 Mendeley 导出的 BibTeX / RIS 文件导入论文。",
      },
      {
        question: "Better Memory 能像 NotebookLM 一样生成视频概览吗？",
        answer:
          "不能。Better Memory 支持音频概览，但不生成视频概览或演示文稿；这两项是 Gemini Notebook 的特色功能。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "用你自己的 PDF、论文和课堂笔记免费体验 Better Memory。",
    navLabel: "Better Memory 对比 NotebookLM",
    relatedLinks: [
      {
        label: "AI 文献综述",
        description: "包含筛选、证据表以及 12 种引文格式的综述成稿。",
      },
      {
        label: "导入论文",
        description: "通过 DOI、arXiv ID 或 BibTeX / RIS 文件一键导入文献。",
      },
      {
        label: "带反馈的书面问答题",
        description: "依据你的原始资料批改简答与论述题作答。",
      },
      {
        label: "如何用 AI 学习 PDF 资料",
        description: "从课程阅读到考前实战的完整步骤指南。",
      },
    ],
  },
  "/compare/better-memory-vs-elicit": {
    title: "Better Memory 对比 Elicit：AI 文献综述全面评测",
    description:
      "从论文检索、文献筛选、数据提取、引文排版和自有 PDF 学习等维度对比 Better Memory 与 Elicit，价格核查于 2026 年 10 月。",
    h1: "Better Memory 对比 Elicit：哪款更适合你的文献综述？",
    h1Accent: "哪款更适合你的文献综述？",
    intro:
      "Elicit 专为大规模证据综合而建：适合筛选数千篇论文并将数据提取到大体量表格中的正式系统综述。Better Memory 则是围绕你自有来源构建的笔记本，同时内置可见筛选计数的文献综述、证据表、12 种引文格式的综述撰稿以及配套学习工具。本页帮你按综述规模与预算做出选择。",
    quickAnswer: {
      chooseCompetitor:
        "如果你要做正式的大规模系统综述——付费版可筛选数千篇文献、提取超宽数据表、遵循 PRISMA 2020 并支持团队协作空间和 API，选 Elicit。",
      chooseSolomindlm:
        "如果你在做课程论文或学位论文文献综述且看重学生友好的价格——希望在一个笔记本里同时拥有论文检索、带理由的筛选、可编辑提取列、证据表、规范引文综述，以及自有 PDF、闪卡和测验，选 Better Memory。",
    },
    comparisonTable: [
      {
        topic: "论文检索",
        solomindlm:
          "在笔记本内直连 OpenAlex、Semantic Scholar、arXiv 与 PubMed Central，展示引用数并支持一键加入。",
        competitor:
          "覆盖约 1.38 亿篇论文，来自 Semantic Scholar、OpenAlex、PubMed 和 ClinicalTrials.gov，每周更新。",
      },
      {
        topic: "文献筛选",
        solomindlm: "提供纳入/排除决策与理由、PRISMA 风格计数及流程图；筛选日志支持导出为 CSV。",
        competitor:
          "遵循 PRISMA 2020 的自动化筛选；Pro 版最高支持 5,000 篇论文，Enterprise 版最高 40,000 篇。",
      },
      {
        topic: "数据提取",
        solomindlm: "运行前可审阅并修改建议的提取列；证据表支持导出为 CSV。",
        competitor:
          "支持自定义提取列（Pro 20 列、Scale 30 列、Enterprise 40 列）；表格支持导出 CSV 或 Excel。",
      },
      {
        topic: "引文格式",
        solomindlm:
          "内置 12 种引文格式（含 APA 7、MLA 9、Chicago、AMA、IEEE、Vancouver、Harvard）；论文可导出 BibTeX。",
        competitor: "不内置引文样式排版；需导出 RIS 或 BibTeX 后在文献管理软件中格式化。",
      },
      {
        topic: "自有 PDF",
        solomindlm: "笔记本支持 PDF、幻灯片、Word、音频、网页与视频字幕，对话可溯源引用。",
        competitor: "提供 Private Library 上传个人 PDF，Research Agent 会优先检索。",
      },
      {
        topic: "学习工具",
        solomindlm: "间隔重复闪卡、测验、带评分反馈的书面问答题、思维导图、音频概览。",
        competitor: "功能页、帮助中心与更新日志均未列出学习工具。",
      },
      {
        topic: "团队协作与 API",
        solomindlm: "支持邀请协作者编辑或分享可复制的分支链接；暂无公开 API。",
        competitor: "Scale 版支持共享项目与实时协作；Pro 版提供 API 与 MCP 服务器。",
      },
      {
        topic: "定价",
        solomindlm: SOLOMINDLM_PRICING_ZH,
        competitor:
          "Basic 免费版提供有限的 Agent 与报告额度；Pro 年付 $49/月、Scale 年付 $169/月；Enterprise 定制报价。",
      },
    ],
    sources: [
      { label: "Elicit 定价页" },
      { label: "Elicit 检索覆盖范围说明" },
      { label: "Elicit 导出指南" },
      { label: "Elicit 更新日志" },
    ],
    sections: [
      {
        h2: "什么时候选 Elicit 更好？",
        paragraphs: [
          "当文献综述本身就是核心交付成果时——例如正式系统综述、临床指南或监管申报材料，需要筛选数千条记录并为每篇论文提取数十个字段——Elicit 更胜一筹。其付费方案的筛选和提取规模远超单个笔记本，还支持团队项目和 API 调用。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "如果你是学生或青年研究者，文献综述只是课程或研究项目的一部分，Better Memory 会更契合。综述运行在同时存放你自有 PDF 和课堂笔记的笔记本里，既能跨资料提问，也能直接转成闪卡或练习题。",
        ],
        bullets: [
          "希望综述成稿自动按 APA、MLA、Chicago、AMA、IEEE、Vancouver 或 Harvard 排版参考文献",
          "希望在开始提取前先审核并自定义数据提取列",
          "不需要为 $49/月的高价方案买单，就能获得 PRISMA 风格计数和筛选理由",
          "同时还需要围绕同一批论文做闪卡、测验或书面问答复习",
        ],
      },
      {
        h2: "两者的文献综述流程有何不同？",
        paragraphs: [
          "在 Better Memory 中，你描述研究主题后，系统会规划检索词、执行检索、自动去重、相关性排序并给出每篇文献的筛选理由；随后它会拟定提取列并等待你确认或修改，再填充证据表并撰写综述。",
          "Elicit 通过 Research Agent 和系统综述流程运行类似的检索、筛选与提取管线，但面向更大规模文献集；而在参考文献排版上，它侧重导出到文献管理软件而非直接按指定样式成稿。",
        ],
      },
      {
        h2: "两款工具都不能替代什么",
        paragraphs: [
          "两者都能大幅加快检索和精读速度，但都不能替代你对纳入标准和研究质量的学术判断。正式采信前，务必对照原论文核实筛选结果与提取数值。",
        ],
      },
    ],
    faqs: [
      {
        question: "有免费的 Elicit 替代品吗？",
        answer:
          "有。Better Memory 免费版包含学术检索、自有论文对话，以及每 30 天 1 次文献综述。Elicit 也提供免费的 Basic 版用于检索、摘要和论文对话，但系统综述流程需要升级 Pro。",
      },
      {
        question: "Better Memory 能像 Elicit 一样做系统综述吗？",
        answer:
          "Better Memory 提供带筛选理由、计数和证据表的 PRISMA 风格流程，非常适合课程论文和学位论文综述。但若要做筛选数千条文献、包含双人背靠背审核的正式系统综述，Elicit 或专业系统综述平台更合适。",
      },
      {
        question: "Elicit 支持 APA 或 MLA 引文格式化吗？",
        answer:
          "根据 Elicit 帮助中心说明，需先导出 RIS 或 BibTeX 文件，再导入 Zotero 等文献管理软件排版。Better Memory 则可在文献综述和引用弹窗内直接输出 12 种规范格式。",
      },
      {
        question: "Elicit 和 Better Memory 哪款更便宜？",
        answer: `Better Memory Pro 年付 ${PRO_YEARLY}/月（月付 ${PRO_MONTHLY}/月）；截至 2026 年 10 月官网定价，Elicit Pro 为年付 $49/月。`,
      },
      {
        question: "可以把 Zotero 文献库导入 Better Memory 吗？",
        answer:
          "可以。将 Zotero 导出为 BibTeX 或 RIS 文件后上传或粘贴即可导入，也支持按 DOI 或 arXiv ID 添加论文；目前暂不支持 Zotero 实时同步。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "在 Better Memory 免费运行你的首次文献综述，同时保留自有论文资料。",
    navLabel: "Better Memory 对比 Elicit",
    relatedLinks: [
      {
        label: "AI 文献综述",
        description: "在同一个笔记本内完成检索、筛选、提取与综述撰稿。",
      },
      {
        label: "12 种引文格式",
        description: "支持 APA、MLA、Chicago、AMA、IEEE、Vancouver、Harvard 等。",
      },
      {
        label: "Better Memory 对比 Consensus",
        description: "对比学术证据问答引擎与笔记本式文献综述。",
      },
    ],
  },
  "/compare/better-memory-vs-consensus": {
    title: "Better Memory 对比 Consensus：AI 科研工具横评",
    description:
      "从学术证据问答、文献综述、自有 PDF、引文格式与学习工具等维度对比 Better Memory 与 Consensus，方案核查于 2026 年 10 月。",
    h1: "Better Memory 对比 Consensus：证据搜索引擎还是科研笔记本？",
    h1Accent: "证据搜索引擎还是科研笔记本？",
    intro:
      "Consensus 是覆盖超过 4 亿篇文献的 AI 学术搜索引擎：提出一个研究问题即可获得带引用的答案，针对是非类问题还会给出显示学界共识比例的 Consensus Meter。Better Memory 则从你自有资料的笔记本出发，在此之上叠加学术检索、文献综述和学习工具。如果只需快速查证学术结论，Consensus 很快；如果你要围绕固定文献清单持续研读数周，请继续往下看。",
    quickAnswer: {
      chooseCompetitor:
        "如果你想在超大论文索引中快速获得带引用的证据回答、查看是非题的 Consensus Meter、生成 Deep Search 报告，或借助其出版商合作覆盖部分付费全文，选 Consensus。",
      chooseSolomindlm:
        "如果你的研究起点是明确的一批资料——课程 PDF、导师给的阅读清单或自己整理的论文集——并希望在同一个笔记本内完成对话、文献综述、规范引文和闪卡测验，选 Better Memory。",
    },
    comparisonTable: [
      {
        topic: "工作起点",
        solomindlm: "以你自有来源的笔记本为核心；学术与网页检索结果直接补充进笔记本。",
        competitor: "面向 4 亿+ 篇论文、预印本、会议录和图书的统一搜索框。",
      },
      {
        topic: "问答形式",
        solomindlm: "对话回答引用笔记本内来源；支持按需在对话中开启网页与学术检索。",
        competitor: "提供带引用的回答、是非题 Consensus Meter 指标与 Deep Search 报告。",
      },
      {
        topic: "文献综述",
        solomindlm: "支持带理由的筛选、PRISMA 风格计数、可编辑提取列、证据表与综述撰稿。",
        competitor: "提供 Deep Search 报告、Research Agent、研究空白矩阵及文献综述技能。",
      },
      {
        topic: "自有文档",
        solomindlm: "支持 PDF、Word、幻灯片、音频、网页和视频字幕，均可带引用对话。",
        competitor: "提供个人文献库，支持上传 PDF、按 DOI 添加和 Zotero 导入。",
      },
      {
        topic: "引文与导出",
        solomindlm: "内置 12 种引文格式；支持 BibTeX 与 CSV 导出。",
        competitor: "支持导出 CSV 与 RIS，便于导入 Zotero、Mendeley 和 EndNote。",
      },
      {
        topic: "学习工具",
        solomindlm: "间隔重复闪卡、测验、带反馈书面问答题、思维导图、音频概览。",
        competitor: "产品页与博客均未发现学习工具。",
      },
      {
        topic: "定价",
        solomindlm: SOLOMINDLM_PRICING_ZH,
        competitor:
          "免费版含每月 10 条 Pro 消息与最多 3 次深度综述；Pro 年付 $12/月；Deep 年付 $45/月（含 200 次深度综述）。",
      },
    ],
    sources: [
      { label: "Consensus 定价页" },
      { label: "Consensus 发布周功能介绍" },
      { label: "Consensus Skills 介绍" },
      { label: "Consensus 导出功能更新" },
    ],
    sections: [
      {
        h2: "什么时候选 Consensus 更好？",
        paragraphs: [
          "当你脑中只有一个研究问题、手里还没有文献清单时，Consensus 上手更快。它能检索极其庞大的文献库、总结现有研究发现，并在是非题上直观展示学界共识倾向。此外，它与部分出版商的合作使其能够访问一些普通开放获取 PDF 无法触及的付费全文。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "Better Memory 专为长期精读并围绕固定来源持续产出而设计。笔记本将论文、笔记与所有产出集中在一起，确保每次对话、综述和学习卡组都立足同一批核心资料。",
        ],
        bullets: [
          "课程或导师已经指定了必读文献清单",
          "需要直接按指定引文规范成稿，而不仅是导出题录",
          "希望在综述运行前先确认并编辑数据提取列",
          "除了写综述，还需要把这些文献做成闪卡、测验或论述题复习",
        ],
      },
      {
        h2: "两款工具可以搭配使用吗？",
        paragraphs: [
          "完全可以。很常见的高效做法是：先用 Consensus 这类学术搜索引擎探索问题、锁定关键文献，再通过 DOI 或 BibTeX 将筛选出的论文导入 Better Memory 笔记本，进行精读、综述和复习。",
        ],
      },
    ],
    faqs: [
      {
        question: "有免费的 Consensus 替代工具吗？",
        answer:
          "Better Memory 免费版提供学术检索、自有论文对话及每 30 天 1 次文献综述；Consensus 免费版则提供每月 10 条 Pro 消息和最多 3 次深度综述。",
      },
      {
        question: "Consensus 支持我上传自己的 PDF 吗？",
        answer:
          "支持，Consensus 设有个人文献库，可上传 PDF、添加 DOI 并从 Zotero 导入。Better Memory 则整体围绕你的自有资料组织，除论文外还支持课件、Word、音频和视频字幕。",
      },
      {
        question: "做文献综述选 Consensus 还是 Better Memory？",
        answer:
          "针对超大文献库快速回答宽泛问题时，Consensus 更快；而对于边界清晰的综述项目，Better Memory 提供更细致的控制力：筛选理由、PRISMA 风格计数、自定义提取列、证据表以及指定引文格式的成稿。",
      },
      {
        question: "Better Memory 有类似 Consensus Meter 的功能吗？",
        answer:
          "没有。Better Memory 不对是非问题计算学界共识百分比；其对话会精确引用每条结论背后的来源，文献综述则会清晰记录每篇论文的纳入与排除理由。",
      },
      {
        question: "Consensus 和 Better Memory 的价格相差多少？",
        answer: `2026 年 10 月核查时，Consensus Pro 为年付 $12/月、Deep 为年付 $45/月；Better Memory Pro 为年付 ${PRO_YEARLY}/月或月付 ${PRO_MONTHLY}/月。`,
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "基于你的文献清单免费搭建科研笔记本。",
    navLabel: "Better Memory 对比 Consensus",
    relatedLinks: [
      {
        label: "学术论文发现",
        description: "在笔记本内直接检索 OpenAlex、Semantic Scholar、arXiv 与 PubMed Central。",
      },
      {
        label: "导入论文",
        description: "通过 DOI、arXiv ID 或 BibTeX / RIS 文件导入文献。",
      },
      {
        label: "Better Memory 对比 Elicit",
        description: "对比大规模系统综述平台与笔记本式文献综述。",
      },
    ],
  },
  "/compare/better-memory-vs-chatpdf": {
    title: "Better Memory 对比 ChatPDF：PDF 对话与学习工具横评",
    description:
      "对比 Better Memory 与 ChatPDF 的 PDF 对话、引用定位、闪卡、论文检索与文献综述能力，核查于 2026 年 10 月。",
    h1: "Better Memory 对比 ChatPDF：聊完 PDF 之后，还能做什么",
    h1Accent: "之后，还能做什么",
    intro:
      "ChatPDF 把「和 PDF 对话」做到了极致简单：拖入文件即可提问，并附带可点击跳转到原页的引用；后来还扩展了闪卡、幻灯片、AI 写作和开放获取论文检索。Better Memory 覆盖同样的文档对话核心，并在科研与深度学习上走得更远：支持四大数据库学术检索、带筛选流程的文献综述以及 12 种规范引文格式。",
    quickAnswer: {
      chooseCompetitor:
        "如果你只想以最快速度针对一两份文档提问，喜欢左右分屏点击跳转原文、YouTube 对话、AI 幻灯片，以及可直接导出到 Anki 或 Quizlet 的闪卡，选 ChatPDF。",
      chooseSolomindlm:
        "如果这些 PDF 是更大项目的一部分——需要用笔记本和文件夹系统管理、检索学术论文、运行带筛选和证据表的文献综述、排版规范引文，以及使用带批改反馈的书面问答题等更多学习形式，选 Better Memory。",
    },
    comparisonTable: [
      {
        topic: "可添加的文件",
        solomindlm: "PDF、Word、PowerPoint、纯文本、图片、音频、网页以及视频字幕。",
        competitor: "PDF、Word、PowerPoint、Markdown、纯文本以及 YouTube 视频。",
      },
      {
        topic: "对话引用",
        solomindlm: "行内标注笔记本来源引用，并附带溯源核查。",
        competitor: "可点击引用，在左右分屏视图中直接滚动定位至原文段落。",
      },
      {
        topic: "闪卡",
        solomindlm: "内置间隔重复与待复习队列；支持 CSV 导出。",
        competitor: "支持间隔重复；可导出至 Anki、Quizlet、Brainscape 或 CSV。",
      },
      {
        topic: "其他学习工具",
        solomindlm: "单选题测验、带评分反馈的书面问答题、思维导图、报告、音频概览与信息图。",
        competitor: "摘要与 AI 生成幻灯片；页面未发现测验工具。",
      },
      {
        topic: "论文检索",
        solomindlm: "支持检索 OpenAlex、Semantic Scholar、arXiv 和 PubMed Central 并显示引用数。",
        competitor: "提供科研论文检索；支持与开放获取论文对话，回答主要基于摘要。",
      },
      {
        topic: "文献综述与引文",
        solomindlm: "提供带理由的筛选、证据表、综述成稿及 12 种引文格式。",
        competitor: "AI Writer 支持带引文管理的撰稿；未列出具体引文规范名称。",
      },
      {
        topic: "定价",
        solomindlm: SOLOMINDLM_PRICING_ZH,
        competitor:
          "免费版有每日限制；Plus 版支持不限数量 PDF 与提问、单文件 2,000 页、每文件夹 50 份 PDF；价格因地区而异。",
      },
    ],
    sources: [
      { label: "ChatPDF 官网首页" },
      { label: "ChatPDF AI 闪卡页面" },
      { label: "ChatPDF 学术论文检索" },
      { label: "ChatPDF API 限额文档" },
    ],
    sections: [
      {
        h2: "什么时候选 ChatPDF 更好？",
        paragraphs: [
          "当你不想搭建笔记本、只想立刻从手头一两份文件里查答案时，ChatPDF 非常顺手。它的分屏界面点一下引用就能定位原文段落；如果你本来就在用 Anki 或 Quizlet，它的直接导出也很省事。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "当你的资料不再只是零散的几份文件，而是一整学期的课程阅读、毕业论文或文献综述时，Better Memory 更合适。笔记本和文件夹让来源井井有条，所有产出也都与原资料保持关联。",
        ],
        bullets: [
          "不仅要读手头已有的 PDF，还需要主动检索并发现新论文",
          "需要带筛选决策和证据表的结构化文献综述",
          "需要按 APA、MLA、Chicago、IEEE、Vancouver 等指定格式排版引文",
          "除了闪卡，还需要依据原资料批改的书面问答题练习",
          "想把同一批文件进一步转成音频概览或思维导图",
        ],
      },
      {
        h2: "ChatPDF 适合读科研论文吗？",
        paragraphs: [
          "用来精读你手上已有的单篇论文很不错；但若要检索论文，ChatPDF 的学术搜索主要基于开放获取论文摘要进行对话。Better Memory 则可直连四大主流学术数据库，在有全文时直接加入笔记本，并围绕整组文献运行结构化综述。",
        ],
      },
    ],
    faqs: [
      {
        question: "最适合学生的 ChatPDF 替代品是什么？",
        answer:
          "如果你要围绕 PDF 和课件备考，Better Memory 在带引用对话之外还提供测验、带批改反馈的书面问答题、思维导图和音频概览；如果只想快速查一份文件的答案，ChatPDF 依然轻快好用。",
      },
      {
        question: "Better Memory 可以把闪卡导出到 Anki 吗？",
        answer:
          "Better Memory 可将闪卡导出为包含正反面两列的 CSV 文件，Anki 可以直接导入，但不直接生成 .apkg 安装包；ChatPDF 支持直接导出 Anki 格式。",
      },
      {
        question: "可以同时和多份 PDF 对话吗？",
        answer:
          "两款都支持。ChatPDF 支持跨文件夹内文件对话；Better Memory 每次笔记本对话都会基于你勾选的全部来源作答（免费版单笔记本 20 个来源，Pro 版 200 个）。",
      },
      {
        question: "ChatPDF 支持按 APA 格式排版引文吗？",
        answer:
          "ChatPDF 的 AI Writer 可管理引用并附参考文献列表，但其页面未列出具体的引文格式名称。Better Memory 支持 APA 7、MLA 9 等 12 种规范格式。",
      },
      {
        question: "哪些 AI 工具可以免费和 PDF 对话？",
        answer:
          "ChatPDF 和 Better Memory 均提供带每日额度的免费方案。Better Memory 免费版包含 5 个笔记本（每个 20 个来源）及每天 10 条对话消息。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "免费上传你的 PDF 并开始对话，再一键转化为全套学习素材。",
    navLabel: "Better Memory 对比 ChatPDF",
    relatedLinks: [
      {
        label: "论文对话",
        description: "跨整份文献清单提问，每条回答均附带引用。",
      },
      {
        label: "AI 闪卡",
        description: "基于你的 PDF 生成间隔重复闪卡。",
      },
      {
        label: "Better Memory 对比 Humata",
        description: "另一款文档对话工具在学习与科研场景下的对比。",
      },
    ],
  },
  "/compare/better-memory-vs-scispace": {
    title: "Better Memory 对比 SciSpace：AI 科研助手深度横评",
    description:
      "对比 Better Memory 与 SciSpace 的论文检索、文献综述、PDF 对话、引文、积分制与定价，依据 SciSpace 公开页面核查于 2026 年 10 月。",
    h1: "Better Memory 对比 SciSpace：综合科研平台还是专注科研笔记本？",
    h1Accent: "综合科研平台还是专注科研笔记本？",
    intro:
      "SciSpace 是一站式综合科研平台：拥有超过 2.8 亿篇文献索引、文献综述与系统研究智能体、PDF 对话、AI 写作器、改写润色、AI 检测器和引文生成器，入门付费版采用月度积分制。Better Memory 则更聚焦、价格也更亲民：以自有资料笔记本为核心，整合学术检索、文献综述、规范引文与全套学习工具。",
    quickAnswer: {
      chooseCompetitor:
        "如果你想用一份订阅囊括最全的工具链——包含写作、改写、AI 检测、生物医学专向智能体、系统研究以及文献管理软件集成——选 SciSpace。",
      chooseSolomindlm:
        "如果你想要更低的固定价格、透明的每日限额（而非消耗积分）、允许先审批提取列的文献综述，以及基于同一批文献生成的闪卡、测验和带批改书面问答题，选 Better Memory。",
    },
    comparisonTable: [
      {
        topic: "论文索引",
        solomindlm: "实时检索 OpenAlex、Semantic Scholar、arXiv 与 PubMed Central。",
        competitor: "2.8 亿+ 学术文献；付费方案扩展覆盖 Google Scholar、PubMed 和 arXiv 更多文献。",
      },
      {
        topic: "文献综述",
        solomindlm: "带理由的筛选、PRISMA 风格计数、由你审批的提取列、证据表与综述成稿。",
        competitor: "提供文献综述、深度研究及系统文献综述（SLR）工具。",
      },
      {
        topic: "PDF 对话",
        solomindlm: "在笔记本内跨所有所选来源对话，回答附带引用。",
        competitor: "Premium 方案提供不限次 PDF 对话。",
      },
      {
        topic: "写作辅助",
        solomindlm: "可编辑报告与文献综述成稿；不提供改写器或 AI 检测器。",
        competitor: "内置 AI 写作器、改写润色工具、AI 检测器和引文生成器。",
      },
      {
        topic: "学习工具",
        solomindlm: "间隔重复闪卡、测验、带反馈书面问答题、思维导图、音频概览。",
        competitor: "定价页与开发者文档未列出学习工具。",
      },
      {
        topic: "计费与用量模式",
        solomindlm: "每项工具配额清晰固定，大多每日自动重置。",
        competitor: "Premium 含每月 1,200 积分；Advanced 与 Max 标注月度不限用量。",
      },
      {
        topic: "定价",
        solomindlm: SOLOMINDLM_PRICING_ZH,
        competitor:
          "Premium 年付 $12/月或月付 $20；Advanced $70 或 $90；Max $160 或 $200；Enterprise 定制。",
      },
    ],
    sources: [{ label: "SciSpace 定价页" }, { label: "SciSpace 开发者文档" }],
    sections: [
      {
        h2: "什么时候选 SciSpace 更好？",
        paragraphs: [
          "如果你希望一份订阅覆盖论文全生命周期——检索、综述、撰写、润色改写、AI 检测查重和排版——SciSpace 更合适。其高阶方案支持多智能体并行，且专门为生命科学领域打造了生物医学智能体。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "如果你的核心需求是吃透、综述并学习一组特定文献，Better Memory 更简洁、性价比也更高。没有让人焦虑的积分消耗，每项工具都有清晰且自动重置的配额。",
        ],
        bullets: [
          "希望在运行文献综述前先审批并自定义提取列",
          "希望把论文同时转成闪卡、测验或书面问答练习",
          "相比月度积分余额，更喜欢透明的每日固定限额",
          "需要把课程幻灯片、音频和视频字幕与论文放在同一个笔记本中",
        ],
      },
      {
        h2: "两者的价格如何对比？",
        paragraphs: [
          `截至 2026 年 10 月公开定价，SciSpace Premium 为年付 $12/月（月付 $20/月），每月含 1,200 积分；Better Memory Pro 为年付 ${PRO_YEARLY}/月（月付 ${PRO_MONTHLY}/月）。两者针对重度用户均有更高档位或配额，购买前请查阅各自官网最新定价。`,
        ],
      },
    ],
    faqs: [
      {
        question: "有更便宜的 SciSpace 替代品吗？",
        answer: `Better Memory Pro 年付 ${PRO_YEARLY}/月（月付 ${PRO_MONTHLY}/月），低于 SciSpace Premium 的 $12/月（月付 $20/月）。Better Memory 写作改写类工具较少，但增加了完整的学习工具和免费方案。`,
      },
      {
        question: "SciSpace 是按积分扣费的吗？",
        answer:
          "是的，根据其定价页，Premium 每月包含 1,200 积分，Advanced 与 Max 则标注月度不限用量。Better Memory 采用分工具每日限额，不设积分体系。",
      },
      {
        question: "Better Memory 支持论文改写或 AI 检测吗？",
        answer:
          "不支持。Better Memory 不提供改写器或 AI 检测器，专注于围绕你自有来源的阅读、综述与学习；这两项工具是 SciSpace 的特色。",
      },
      {
        question: "学生写文献综述选哪款更好？",
        answer:
          "两者都能做文献综述。Better Memory 展示筛选理由与计数、允许先编辑提取列并按指定引文规范成稿；SciSpace 在更高价位上提供更多智能体和写作工具。",
      },
      {
        question: "Better Memory 有 Chrome 插件或手机 App 吗？",
        answer:
          "Better Memory 暂无浏览器插件，但支持网页端以及基于 Web 应用打造的 iOS 与 Android 客户端；SciSpace 同时提供 Chrome 插件和手机 App。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "免费创建科研笔记本，告别繁琐的积分计算。",
    navLabel: "Better Memory 对比 SciSpace",
    relatedLinks: [
      {
        label: "AI 文献综述",
        description: "在一个笔记本内完成筛选、证据表与综述撰稿。",
      },
      {
        label: "深度研究",
        description: "先审批研究计划，再生成带引用的深度报告。",
      },
      {
        label: "Better Memory 对比 Elicit",
        description: "看看 Better Memory 与系统综述专精工具的对比。",
      },
    ],
  },
  "/compare/better-memory-vs-humata": {
    title: "Better Memory 对比 Humata：AI 文档对话工具评测",
    description:
      "对比 Better Memory 与 Humata 的文档问答、引用、团队权限、学习工具以及按页计费模式，核查于 2026 年 10 月。",
    h1: "Better Memory 对比 Humata：面向团队的文档问答，还是面向学习科研？",
    h1Accent: "面向团队的文档问答，还是面向学习科研？",
    intro:
      "Humata 面向职场专业人士与企业团队，主打跨文件库的带引用问答，并按每月处理的页数计费。Better Memory 同样基于你的自有来源作答，但专为学生和科研人员打造：在文档对话旁直接集成学术检索、文献综述、规范引文与全套学习工具。",
    quickAnswer: {
      chooseCompetitor:
        "如果你面向企业或团队做文档问答——需要文件夹级权限管控、扫描件 OCR、找不到依据即拒答的严格溯源模式、团队版 SOC 2 合规以及 API——选 Humata。",
      chooseSolomindlm:
        "如果你的场景是学习与科研——需要论文检索、文献综述、12 种引文格式，以及基于文档生成的闪卡、测验、书面问答题、思维导图和音频概览——选 Better Memory。",
    },
    comparisonTable: [
      {
        topic: "目标人群",
        solomindlm: "学生与科研人员。",
        competitor: "需要跨大规模文件库检索问答的职场人士与企业团队。",
      },
      {
        topic: "问答与引用",
        solomindlm: "基于笔记本来源作答并附引用与溯源核查。",
        competitor: "附带跳转至文档原处的引用链接；提供严格溯源、平衡与创意三种回答模式。",
      },
      {
        topic: "学习工具",
        solomindlm: "间隔重复闪卡、测验、带反馈书面问答题、思维导图、音频概览。",
        competitor: "官网与文档均未列出学习工具。",
      },
      {
        topic: "科研工具",
        solomindlm: "学术检索、DOI 与 BibTeX 导入、文献综述、12 种引文格式。",
        competitor: "未列出科研工具，专注用户自行上传的文件。",
      },
      {
        topic: "团队能力",
        solomindlm: "支持邀请协作者编辑或分享可复制的分支链接。",
        competitor: "支持角色、团队与文件夹级权限；Team 版提供 OCR 与 SOC 2 合规。",
      },
      {
        topic: "定价",
        solomindlm: SOLOMINDLM_PRICING_ZH,
        competitor:
          "免费版：每月 60 页。Expert：$9.99/月含 500 页。Team：每人 $49/月含 5,000 页。超出部分按页计费。",
      },
    ],
    sources: [
      { label: "Humata 定价页" },
      { label: "Humata 官网首页" },
      { label: "Humata 回答模式文档" },
    ],
    sections: [
      {
        h2: "什么时候选 Humata 更好？",
        paragraphs: [
          "Humata 针对企业组织做了充分打磨：按文件夹和部门划分权限、扫描件 OCR 识别、团队版 SOC 2 认证以及可供外部系统集成的 API。它的严格溯源（Grounded）模式在文档中找不到依据时会明确拒答，非常契合合规审核和合同审阅场景。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "如果你的目标不是查合同条款，而是真正学透资料或推进科研，Better Memory 会更契合。同样一批文件，它能帮你生成学习素材、查找相关论文并撰写文献综述。",
        ],
        bullets: [
          "需要围绕课程 PDF 生成闪卡、测验或论述题练习",
          "需要检索并筛选学术论文",
          "需要按规范引文格式排版参考文献",
          "文件页数很长：Better Memory 按笔记本来源个数而非每月页数计量",
        ],
      },
    ],
    faqs: [
      {
        question: "有适合学生的免费 Humata 替代品吗？",
        answer:
          "Better Memory 免费版包含 5 个笔记本（每个 20 个来源）、带引用的对话以及每日学习工具额度；Humata 免费版每月限额为 60 页。",
      },
      {
        question: "Humata 是怎么计费的？",
        answer:
          "Humata 按每月处理的页数收费：免费版 60 页、Expert 版 $9.99/月含 500 页、Team 版每人 $49/月含 5,000 页，超出部分按页加收。Better Memory 则按笔记本与来源数量计量，不按页数收费。",
      },
      {
        question: "Humata 能生成闪卡或测验吗？",
        answer:
          "Humata 官网与文档未列出学习工具。Better Memory 支持生成间隔重复闪卡、测验、带批改反馈的书面问答题、思维导图和音频概览。",
      },
      {
        question: "Better Memory 可以只基于我上传的文档回答吗？",
        answer:
          "可以。对话默认只引用你笔记本内的来源并执行溯源核查；需要补充外部信息时，你也可以手动开启网页或学术检索，回答同样会标明外部引用。",
      },
      {
        question: "Better Memory 像 Humata 一样提供 API 吗？",
        answer: "目前没有。Better Memory 暂不提供公开 API，而 Humata 提供公开 API 文档。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "上传你的文档，免费体验 Better Memory。",
    navLabel: "Better Memory 对比 Humata",
    relatedLinks: [
      {
        label: "上传学习资料",
        description: "支持 PDF、课件、Word、音频与视频字幕。",
      },
      {
        label: "带反馈的书面问答题",
        description: "依据你的原始资料批改简答与论述题练习。",
      },
      {
        label: "Better Memory 对比 ChatPDF",
        description: "对比另一款热门 PDF 对话工具。",
      },
    ],
  },
  "/compare/better-memory-vs-storm": {
    title: "Better Memory 对比 Stanford STORM：AI 研究报告对比",
    description:
      "对比 Better Memory 与斯坦福 STORM 在 AI 研究报告撰写、来源范围、引用控制与学习工具方面的差异，核查于 2026 年 10 月。",
    h1: "Better Memory 对比 Stanford STORM：谁更适合写研究报告？",
    h1Accent: "谁更适合写研究报告？",
    intro:
      "STORM 是斯坦福大学推出的开源研究项目，通过搜索网页、从多个视角模拟发问并先搭建大纲，撰写带有引用的维基百科风格长文；斯坦福提供了在线研究预览版，代码也以开源形式发布。Better Memory 的深度研究同样「先规划、再写作」，但研究计划由你亲自审批和修改，且不仅搜索网页，还能同时调用你的笔记本资料与四大主流学术数据库。",
    quickAnswer: {
      chooseCompetitor:
        "如果你想基于全网公开网页快速得到一篇宽泛主题的综述文章，或者希望拿 MIT 协议的开源代码搭配自己的 API Key 自行部署和改造，选 STORM。",
      chooseSolomindlm:
        "如果你的报告必须立足自有资料或同行评审学术论文、希望开跑前先审核修改研究计划，或者写完后还想把这些材料转成学习素材，选 Better Memory。",
    },
    comparisonTable: [
      {
        topic: "产出内容",
        solomindlm: "带引用的深度研究报告、文献综述、溯源对话以及全套学习素材。",
        competitor: "文章大纲与一篇带引用的维基百科风格长文。",
      },
      {
        topic: "信息来源",
        solomindlm: "你的笔记本来源，以及每次运行可按需开启的网页与学术检索。",
        competitor: "通用网页搜索引擎；仅在自行部署开源代码时才可接入本地文档。",
      },
      {
        topic: "过程可控性",
        solomindlm: "运行前由你审批或编辑研究计划与子问题清单。",
        competitor: "Co-STORM 允许你加入多位 AI 专家的讨论引导方向，并用思维导图整理发现。",
      },
      {
        topic: "学术论文支持",
        solomindlm: "直连 OpenAlex、Semantic Scholar、arXiv 与 PubMed Central。",
        competitor: "未列出学术数据库；项目 README 主要列出通用网页搜索引擎。",
      },
      {
        topic: "学习工具",
        solomindlm: "闪卡、测验、带反馈书面问答题、思维导图、音频概览。",
        competitor: "无。",
      },
      {
        topic: "使用成本",
        solomindlm: SOLOMINDLM_PRICING_ZH,
        competitor:
          "斯坦福托管的研究预览版可免费试用；开源代码采用 MIT 协议，自建需自付模型与搜索 API 费用。",
      },
    ],
    sources: [
      { label: "STORM GitHub 仓库" },
      { label: "STORM 斯坦福项目主页" },
      { label: "STORM 在线研究预览版" },
    ],
    sections: [
      {
        h2: "什么时候选 STORM 更好？",
        paragraphs: [
          "当你对某个陌生领域几乎一无所知、想先拿到一份结构清晰且附带网页引用的全景概览时，STORM 是很好的起点；开发者和研究者也能直接基于其开源代码二次开发。需要注意的是，其作者也明确提醒，生成文章在正式发布前仍需大量人工编辑。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "当你的报告必须紧扣特定资料——一组核心论文、课程阅读或你自己的笔记——时，Better Memory 更合适。深度研究会先呈现包含子问题和检索策略的计划，经你确认或修改后再执行，并对所引用的每一处来源清晰标注。",
        ],
        bullets: [
          "报告必须引用同行评审的学术论文，而不仅仅是普通网页",
          "希望报告充分吸纳你已上传的 PDF 资料",
          "希望把原始来源、报告成稿和后续追问全部留在同一个笔记本里",
          "报告完成后还需要基于同一批材料进行复习和记忆",
        ],
      },
      {
        h2: "STORM 现在还在持续维护吗？",
        paragraphs: [
          "其 GitHub 仓库仍处于活跃状态但迭代较慢：最近一个正式版本 v1.1.0 发布于 2025 年 1 月，此后主要为小幅提交。在线体验站标明为研究预览版，可用性可能会随研究安排变动。",
        ],
      },
    ],
    faqs: [
      {
        question: "什么是 Stanford STORM？",
        answer:
          "STORM 是斯坦福大学 OVAL 实验室开发的 AI 研究系统，通过网页检索撰写带引用的维基百科风格长文；Co-STORM 进一步加入了人机协同讨论模式来引导文章走向。",
      },
      {
        question: "STORM 是免费的吗？",
        answer:
          "其代码采用 MIT 协议开源，自行部署只需支付自己的大模型与搜索 API 费用；斯坦福也托管了在线研究预览版，具体访问政策以官网为准。",
      },
      {
        question: "STORM 可以读取我自己的 PDF 吗？",
        answer:
          "如果你自行部署开源代码并配置向量检索模块，可以接入本地文档；但官方托管的在线预览版仅检索网页。Better Memory 默认就以你上传的资料为核心。",
      },
      {
        question: "做学术研究，有哪些好用的 STORM 替代品？",
        answer:
          "若报告需要引用正规学术论文，建议选择直连学术数据库的工具。Better Memory 检索 OpenAlex、Semantic Scholar、arXiv 和 PubMed Central，并围绕你选定的文献输出带引用的报告与综述。",
      },
      {
        question: "AI 生成的研究报告需要人工修改吗？",
        answer:
          "必须需要。STORM 作者明确指出其成稿需要大幅编辑，所有 AI 研究报告同理——使用前请务必对照原始引用来源逐项核实。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "基于你自己的资料免费生成带引用的研究报告。",
    navLabel: "Better Memory 对比 STORM",
    relatedLinks: [
      {
        label: "深度研究",
        description: "先审批研究计划，再获取引用网页、论文与笔记本来源的报告。",
      },
      {
        label: "学术论文发现",
        description: "按引用数筛选论文并一键加入笔记本。",
      },
      {
        label: "Better Memory 对比 Perplexity",
        description: "对比全网引用问答与笔记本深度研究。",
      },
    ],
  },
  "/compare/better-memory-vs-quizlet": {
    title: "Better Memory 对比 Quizlet：基于自有笔记的 AI 闪卡",
    description:
      "对比 Better Memory 与 Quizlet 的 AI 闪卡、模拟测试、间隔重复、免费限额及自有 PDF 学习能力，核查于 2026 年 10 月。",
    h1: "Better Memory 对比 Quizlet：基于你自己笔记的 Quizlet 替代品",
    h1Accent: "基于你自己笔记",
    intro:
      "Quizlet 是闪卡领域的老牌默认之选：拥有海量公开词卡库、Learn 与 Test 等经典学习模式、课堂小游戏，以及新推出的 AI 学习指南和模拟考。Better Memory 则从你自己的课程资料出发——上传课程 PDF 或课件，自动生成支持间隔重复的闪卡、测验和带批改反馈的书面问答题，并配以随时可溯源提问的文档对话。",
    quickAnswer: {
      chooseCompetitor:
        "如果你想直接借用数百万套现成的公开卡组、喜欢 Match 和 Blast 等互动小游戏、需要教师班级管理以及打磨成熟的移动端体验，选 Quizlet。",
      chooseSolomindlm:
        "如果你想基于自己的讲义和阅读材料自动生成学习集，拥有引用原资料的对话问答、带批改反馈的书面问答题、思维导图和音频概览，且免费版不锁任何学习模式，选 Better Memory。",
    },
    comparisonTable: [
      {
        topic: "卡片来源",
        solomindlm: "直接基于笔记本中的 PDF、课件、笔记、音频和视频生成。",
        competitor: "其他用户公开分享的卡组、自己手建的卡组，或粘贴/上传笔记生成的 AI 学习指南。",
      },
      {
        topic: "间隔重复",
        solomindlm: "网页端与应用内均采用 SM-2 算法自动排期复习队列。",
        competitor: "网页端闪卡模式提供间隔重复。",
      },
      {
        topic: "练习题型",
        solomindlm: "单选题测验，以及附带批改反馈的简答与论述题。",
        competitor: "Learn、Test、Match 等互动游戏，以及 AI 模拟测验。",
      },
      {
        topic: "免费版限制",
        solomindlm: `全部学习模式均开放；每项工作室工具每日 ${FREE_STUDIO_PER_DAY} 次生成。`,
        competitor: "每套卡组的 Learn 轮次受限，且仅提供 1 次模拟测试。",
      },
      {
        topic: "溯源答疑",
        solomindlm: "对话回答精准引用笔记本中的原始资料段落。",
        competitor: "Ask Quizlet 可解释正在学习的概念（面向美国 14 岁及以上用户开放）。",
      },
      {
        topic: "导出",
        solomindlm: "闪卡支持导出为 CSV。",
        competitor: "网页端可将自建卡组以纯文本形式复制导出。",
      },
      {
        topic: "定价",
        solomindlm: SOLOMINDLM_PRICING_ZH,
        competitor: "免费版含广告与模式限额；Plus 与 Plus Unlimited 按年订阅，价格随地区不同。",
      },
    ],
    sources: [
      { label: "Quizlet 订阅方案" },
      { label: "Quizlet 学习模式说明" },
      { label: "Ask Quizlet 帮助文档" },
      { label: "Quizlet 间隔重复说明" },
      { label: "Quizlet 导出指南" },
    ],
    sections: [
      {
        h2: "什么时候选 Quizlet 更好？",
        paragraphs: [
          "当你要备考的标准化课程已经有人做好了高质量公开卡组时，Quizlet 能直接帮你省下数小时；它的课堂游戏和 Live 模式也专为教学互动而设计，非常适合老师带班使用。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "如果你的考试内容紧扣任课老师自己的课件和指定阅读材料，而不是通用公开词库，Better Memory 会更贴合。卡片与题目全部源自你上传的文档，遇到做错或没懂的地方还能立刻让笔记本结合原文讲解。",
        ],
        bullets: [
          "课程内容偏专业或冷门，公开卡组覆盖不到",
          "考试包含简答或论述题，而不仅是单词/概念背诵",
          "希望借助音频概览听觉复习，或用思维导图梳理整章脉络",
          "不想在 Learn 或 Test 复习到一半时撞上付费墙",
        ],
      },
      {
        h2: "如何从 Quizlet 迁移到 Better Memory",
        paragraphs: [
          "按课程建好笔记本，上传讲义课件和阅读材料，一键生成闪卡卡组。对照原文校对编辑后，每天按待复习队列用间隔重复巩固；临考前再补充一套测验或书面问答题即可。",
        ],
      },
    ],
    faqs: [
      {
        question: "最好用的免费 Quizlet 替代品是什么？",
        answer:
          "如果想用自己的课程资料自动生成闪卡、测验和书面问答题，并免费使用间隔重复，Better Memory 免费版非常合适；如果想直接背别人做好的现成公开词卡，Quizlet 的公开库仍难以替代。",
      },
      {
        question: "Quizlet 的 Learn 模式免费吗？",
        answer:
          "根据 Quizlet 帮助中心说明，免费账号每套卡组仅限有限轮次的 Learn 学习和 1 次模拟测试，升级 Plus 才能放宽限制。",
      },
      {
        question: "Better Memory 可以直接从 PDF 生成闪卡吗？",
        answer:
          "可以。将 PDF 上传到笔记本并勾选即可生成卡组，每张卡片都源自原文档，复习前可自由编辑、新增或删减。",
      },
      {
        question: "可以把已有的 Quizlet 卡组导入 Better Memory 吗？",
        answer:
          "暂不支持直接导入。Better Memory 围绕源文档构建卡片，你可以将 Quizlet 文本复制到笔记本中作为文本来源，再基于它生成闪卡。",
      },
      {
        question: "Better Memory 有像 Quizlet 那样的配对小游戏吗？",
        answer:
          "没有 Match 或 Blast 这类游戏化模式。Better Memory 专注于间隔重复记忆、单选题测验以及带批改反馈的书面问答。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "把你的课程课件免费变成闪卡和模拟测验。",
    navLabel: "Better Memory 对比 Quizlet",
    relatedLinks: [
      {
        label: "AI 闪卡",
        description: "基于你的 PDF 和课件生成间隔重复闪卡。",
      },
      {
        label: "AI 测验",
        description: "基于课程资料生成单选题自测。",
      },
      {
        label: "如何用 AI 学习 PDF 资料",
        description: "从课程阅读到考前实战的完整步骤指南。",
      },
    ],
  },
  "/compare/better-memory-vs-perplexity": {
    title: "Better Memory 对比 Perplexity：科研与学习全面横评",
    description:
      "从带引用问答、深度研究、自有文件、学术论文与学习工具等维度对比 Better Memory 与 Perplexity，核查于 2026 年 10 月。",
    h1: "Better Memory 对比 Perplexity：全网即时答案，还是自有资料笔记本？",
    h1Accent: "全网即时答案，还是自有资料笔记本？",
    intro:
      "Perplexity 是一款出色的 AI 搜索引擎：从开放互联网给出带引用的即时回答、运行多步骤 Research 报告，并可在 Pro 版中自由选用多款主流商业大模型。Better Memory 则默认先立足你的自有资料笔记本作答，按需叠加网页与学术检索，并进一步提供文献综述、规范引文和全套学习工具。",
    quickAnswer: {
      chooseCompetitor:
        "如果你需要快速获取带引用的全网答案、生成多步骤网页 Research 报告、在 Pro 版中自由切换 GPT / Claude / Gemini 模型，或使用 Comet 浏览器和智能体任务，选 Perplexity。",
      chooseSolomindlm:
        "如果你的答案必须严格出自特定材料——自己的 PDF、课程课件或论文清单——并希望在同一处完成文献综述、12 种规范引文排版以及配套学习素材，选 Better Memory。",
    },
    comparisonTable: [
      {
        topic: "默认回答来源",
        solomindlm: "优先基于笔记本内的自有来源；可随时按需开启网页与学术检索。",
        competitor: "默认基于开放互联网并附引用；Pro 版包含部分优质数据源。",
      },
      {
        topic: "自有文件支持",
        solomindlm:
          "Pro 版每个笔记本最多支持 200 个来源；每份来源都会切片建立索引，供对话与工作室共同调用。",
        competitor: "Projects 可存放文件和指令；对话内上传有每周额度，超长文件仅做部分内容提取。",
      },
      {
        topic: "深度研究",
        solomindlm: "先由你审批子问题研究计划，再输出同时引用笔记本、网页和学术论文的报告。",
        competitor: "Research 模式在几分钟内执行数十次检索并自动撰写报告。",
      },
      {
        topic: "学术论文",
        solomindlm:
          "直连 OpenAlex、Semantic Scholar、arXiv 与 PubMed Central；支持带筛选的文献综述及 12 种引文格式。",
        competitor: "以网页结果为主；页面未发现文献管理软件导出或规范引文排版功能。",
      },
      {
        topic: "学习工具",
        solomindlm: "间隔重复闪卡、测验、带反馈书面问答题、思维导图、音频概览。",
        competitor: "Learn 模式可基于课程文件生成闪卡、测验和开放式练习题。",
      },
      {
        topic: "模型选择",
        solomindlm: "对话中可在六款开源模型间自由切换。",
        competitor: "Pro 与 Max 版提供 GPT、Claude、Gemini 与 Sonar 模型。",
      },
      {
        topic: "定价",
        solomindlm: SOLOMINDLM_PRICING_ZH,
        competitor:
          "免费版：每日 3 次 Pro 搜索、每月 1 次 Research。Pro $20/月；认证学生 Education Pro $10/月；Max $200/月。",
      },
    ],
    sources: [
      { label: "Perplexity 定价页" },
      { label: "Perplexity 订阅方案说明" },
      { label: "Perplexity 文件上传帮助" },
      { label: "Perplexity Learn 模式说明" },
      { label: "Perplexity Research 模式说明" },
    ],
    sections: [
      {
        h2: "什么时候选 Perplexity 更好？",
        paragraphs: [
          "当你的问题是面向整个互联网的——时事热点、产品调研、快速了解陌生背景——Perplexity 明显更强。它的 Research 模式能在极短时间内扫遍大量网页，Pro 版还能一站调用多家顶尖商业模型。",
        ],
      },
      {
        h2: "什么时候选 Better Memory 更好？",
        paragraphs: [
          "Better Memory 专为围绕你自己的资料展开深度思考而建。笔记本始终把你的课程文件或论文清单作为第一依据，确保问答、报告和学习卡组紧扣原资料，而不是被全网零散信息带偏。",
        ],
        bullets: [
          "需要处理长篇 PDF，并希望每条回答都能溯源到具体段落",
          "作业或论文必须按固定学术规范引用同行评审文献",
          "需要包含筛选理由和证据表的结构化文献综述",
          "希望基于阅读材料持续使用间隔重复闪卡和批改式书面问答",
        ],
      },
      {
        h2: "可以同时配合使用 Perplexity 和 Better Memory 吗？",
        paragraphs: [
          "完全可以。先用 Perplexity 扫一遍全网获取背景和线索，再把真正值得保留的资料与论文放进 Better Memory 笔记本，进行精读、综述和长期复习。",
        ],
      },
    ],
    faqs: [
      {
        question: "做学术研究，有哪些好用的 Perplexity 替代品？",
        answer:
          "如果研究必须立足正规学术论文，Better Memory 支持检索 OpenAlex、Semantic Scholar、arXiv 与 PubMed Central、运行带筛选的文献综述并排版 12 种引文格式；Perplexity 则主要基于网页作答。",
      },
      {
        question: "Perplexity 有学生优惠吗？",
        answer: `有。通过 SheerID 认证的学生可享受 $10/月的 Education Pro。Better Memory Pro 则面向所有用户提供年付 ${PRO_YEARLY}/月的定价。`,
      },
      {
        question: "Perplexity 能完整阅读我的长 PDF 吗？",
        answer:
          "根据 Perplexity 帮助中心说明，超长上传文件会被部分提取，且对话内上传存在每周限额。Better Memory 会将每份来源切分段落建立索引，按问题精准检索相关原文并标明引用。",
      },
      {
        question: "Perplexity 可以生成闪卡吗？",
        answer:
          "可以，Perplexity 的 Learn 模式能根据上传的课程资料生成闪卡、测验和开放式练习。Better Memory 在此基础上进一步提供间隔重复排期、带批改反馈的书面问答题、思维导图和音频概览。",
      },
      {
        question: "用来备考学习，Perplexity 和 Better Memory 哪款更好？",
        answer:
          "如果是围绕某门具体课程系统复习，Better Memory 把全部讲义与学习素材统一留在同一个笔记本里更省心；若是查资料、拓宽背景知识，Perplexity 更快更广。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "把你的阅读材料整理成笔记本，免费开始高效学习。",
    navLabel: "Better Memory 对比 Perplexity",
    relatedLinks: [
      {
        label: "深度研究",
        description: "先审批计划，再获取融合笔记本、网页与论文的引用报告。",
      },
      {
        label: "论文对话",
        description: "跨文献清单自由提问，每条回答均有出处。",
      },
      {
        label: "Better Memory 对比 STORM",
        description: "对比两款 AI 研究报告生成工具。",
      },
    ],
  },
};
