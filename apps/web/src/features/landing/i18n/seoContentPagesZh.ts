import type { SeoContentPageTranslation } from "./localizeLandingPages";

export const SEO_CONTENT_PAGES_ZH: Record<string, SeoContentPageTranslation> = {
  "/guides/how-to-study-from-pdfs-with-ai": {
    title: "如何用 AI 高效学习 PDF 资料",
    description:
      "了解如何使用 Better Memory 将 PDF、课堂笔记与课程阅读转化为闪卡、测验、思维导图、音频概览与学习指南。",
    h1: "如何用 AI 高效学习 PDF 资料",
    h1Accent: "用 AI",
    intro:
      "最好的 AI 学习流程始终从你自己的资料出发：教材章节、课程课件、阅读材料包与课堂笔记。Better Memory 正是为此而打造——将资料上传到笔记本，先与文档对话理解难点，再一键生成闪卡、测验、带反馈的书面问答题、思维导图、报告与音频概览，全部严格立足你提供的原始文档。",
    sections: [
      {
        h2: "第 1 步 — 添加你的原始学习资料",
        paragraphs: [
          "创建一个笔记本，上传教材 PDF、课程幻灯片、课堂笔记或其他学习文档。需要补充背景时，也可以在课程资料旁边添加通过检索发现的网页文章。",
        ],
        bullets: [
          "上传 PDF、Word 文档、PowerPoint 课件、图片或音频",
          "直接粘贴文本，或从支持的视频平台导入字幕",
          "发现并导入网页文章作为阅读补充",
        ],
      },
      {
        h2: "第 2 步 — 先围绕资料提出溯源问题",
        paragraphs: [
          "在生成学习素材之前，先让笔记本解释难懂的段落、界定关键术语、对比核心观点或总结章节脉络。这既能检验你的来源是否完整，也能帮你先真正理解内容，而不是死记硬背。",
        ],
      },
      {
        h2: "第 3 步 — 按复习任务选择合适的产出形式",
        paragraphs: [
          "勾选需要的来源，再打开贴合你复习方式的工作室工具。每份产出都基于你的资料起草，正式背诵前记得亲自审阅和编辑。",
        ],
        bullets: [
          "闪卡：适合概念定义和记忆量大的学科",
          "测验：适合考前用单选题快速自测",
          "书面问答题：适合简答与论述题实战，并获得作答反馈",
          "思维导图：适合梳理概念密集的理论章节",
          "报告或学习指南：适合整章系统复盘",
          "音频概览：适合通勤或碎片时间听觉回顾",
        ],
      },
      {
        h2: "第 4 步 — 先校对编辑，再开始记忆",
        paragraphs: [
          "用于考试或作业前，务必将生成的学习内容与原始教材对照校对。把 AI 产出当成立足你资料的初稿，而不是跳过核验原文的捷径。",
        ],
      },
      {
        h2: "按课程考核方式匹配最佳流程",
        paragraphs: ["根据课程的考核形式选择对应产出。同一个笔记本每周都可以灵活切换不同组合。"],
        bullets: [
          "偏重记忆的课程：PDF → 闪卡 → 单选测验",
          "简答或论述题考试：PDF → 书面问答题 → 对照来源复盘反馈",
          "偏重理论的课程：PDF + 课件 → 思维导图 → 学习指南",
          "考前快速过一遍：阅读材料 → 音频概览 → 小型测验",
        ],
      },
      {
        h2: "为什么这比手动抄录更高效",
        paragraphs: [
          "Better Memory 直接从你的真实课程资料起步，不必从零开始一张一张手敲卡片。相比空白闪卡软件，它更贴近基于来源的完整学习闭环——只需上传一次，就能按不同考试需要派生出多种复习形式。",
        ],
      },
    ],
    faqs: [
      {
        question: "AI 可以直接从 PDF 生成闪卡吗？",
        answer:
          "可以。将 PDF 上传或粘贴到 Better Memory 笔记本中，勾选来源即可生成闪卡卡组。正式背诵前建议对照原文逐张校对和微调。",
      },
      {
        question: "可以把课程课件（PPT/PDF）变成测验题吗？",
        answer:
          "可以。将课件加入笔记本，在工作室中勾选来源即可生成单选题测验。你也可以先通过对话弄懂难理解的页面，再基于同一批来源出题。",
      },
      {
        question: "AI 生成的学习材料可以直接完全信赖吗？",
        answer:
          "请将它们当作草稿使用。虽然 Better Memory 立足你上传的资料生成，但用于考试或计分作业前仍应核对定义、表述和边界细节。",
      },
      {
        question: "使用前必须先上传来源吗？",
        answer:
          "是的。工作室工具均基于笔记本内的来源运行。请先添加 PDF、课件或其他资料，再按需勾选来源生成闪卡、测验、思维导图等素材。",
      },
      {
        question: "除了单选题，还能练习论述题作答吗？",
        answer:
          "可以。在工作室中使用「书面问答题」，即可基于 PDF 生成简答与论述题并获得批改反馈；若只想练单选题，则选择「测验」。",
      },
    ],
    ctaLabel: "免费创建账号",
    conversionPromise: "上传你的首批 PDF，几分钟内生成学习素材——无需绑定信用卡。",
    navLabel: "用 AI 学习 PDF 指南",
    relatedLinks: [
      {
        label: "带反馈的书面问答题",
        description: "基于你的 PDF 生成简答与论述题，并对你的作答给出批改反馈。",
      },
      {
        label: "AI 闪卡",
        description: "基于笔记本来源生成并编辑间隔重复闪卡。",
      },
      {
        label: "AI 测验",
        description: "基于课程讲义与阅读材料快速生成单选题自测。",
      },
      {
        label: "Better Memory 对比 NotebookLM",
        description: "了解带反馈的书面问答题与 NotebookLM 学习工具的差异。",
      },
    ],
  },
  "/guides/how-to-do-an-ai-literature-review": {
    title: "如何用 AI 完成文献综述 | Better Memory",
    description:
      "学习基于自有文献集合的完整工作流：使用 Better Memory 构建论文集、筛选研究、提炼主题并按规范格式化引文。",
    h1: "如何围绕你的论文集用 AI 做文献综述",
    h1Accent: "你的论文集",
    intro:
      "用 AI 做文献综述，效果最好的前提是从真实论文集出发，而不是对着空白框发问。本指南将带你走通一套务实流程——发现并导入论文、跨文献对话、运行文献综述模式并格式化引文——同时由你对学术严谨性、纳入标准与最终结论负全责。如需了解产品功能详情，请参阅 AI 文献综述工具页。",
    sections: [
      {
        h2: "第 1 步 — 构建边界清晰的论文集",
        paragraphs: [
          "先通过检索或导入将相关论文集中到同一个科研笔记本中。尽早界定研究范围，确保后续对话和文献综述跑在一份逻辑一致的文献清单上，而不是杂乱无章的 PDF 堆砌。",
        ],
        bullets: [
          "在 Better Memory 内通过学术检索发现论文",
          "通过 DOI、BibTeX、Zotero 或 Mendeley 批量导入",
          "已有全文文件时直接上传 PDF",
        ],
      },
      {
        h2: "第 2 步 — 综述前先通过对话通读摸底",
        paragraphs: [
          "在运行完整文献综述之前，先用笔记本对话摸清脉络。向所选论文提问核心主题、学者分歧、研究方法、高频局限性以及尚未覆盖的视角。",
        ],
        bullets: [
          "这些论文中反复出现的核心主题是什么？",
          "作者们在研究方法或结论上有哪些主要分歧？",
          "哪些研究局限性被多次提及？",
          "还有哪些子方向目前覆盖不足？",
        ],
      },
      {
        h2: "第 3 步 — 运行文献综述模式",
        paragraphs: [
          "当文献集边界清晰、无关文件已剔除后，启动 AI 文献综述功能，对笔记本内的论文进行筛选、排序并提炼主题与研究空白。先确认清单紧扣研究问题，这一步的效果会显著更好。",
        ],
      },
      {
        h2: "第 4 步 — 格式化引文并输出成稿",
        paragraphs: [
          "按目标规范格式化参考文献；如需更长篇幅的交付文档，可进一步结合报告或深度研究功能整理成稿。正式提交前请对照原始论文和格式手册逐条核验引文。",
        ],
      },
      {
        h2: "AI 文献综述擅长什么",
        paragraphs: [
          "AI 辅助文献综述能让你在结构化梳理和快速入门阶段事半功倍，但不会取代研究者的学术判断。",
        ],
        bullets: [
          "跨多篇论文进行主题综合与脉络梳理",
          "帮助快速熟悉一个新研究领域",
          "起草结构化的文献阅读与综述笔记",
          "识别研究空白与讨论不足的子主题",
        ],
      },
      {
        h2: "它不能替代什么",
        paragraphs: [
          "Better Memory 不能替代预注册或严格意义上的正式系统综述方案，也不能替代研究者对论文质量、纳入排除标准和论断可靠性的专业判断。请用它加速阅读与起草，同时牢牢把握方法学与最终结论。",
        ],
      },
      {
        h2: "如何在文献综述中避免过度依赖 AI",
        paragraphs: [
          "将每一份 AI 综述都视作初稿：对照原始 PDF 抽查引文与核心论断，手动记录纳入与排除依据，并用对话功能反向质疑现有清单，而不是只寻找印证预设观点的材料。AI 文献综述工具能加速摸底与笔记整理，但不能免除你对研究方法和结论的责任。",
        ],
      },
    ],
    faqs: [
      {
        question: "如何负责任地使用 AI 做文献综述？",
        answer:
          "从界定清晰的论文集出发，对照原文核实 AI 摘要，记录每篇论文的纳入或排除依据，并在提交前认真修改综述草稿。把 AI 用作梳理和起草助手，而非替代精读与方法判断。",
      },
      {
        question: "AI 可以同时总结多篇论文吗？",
        answer:
          "可以。将论文加入笔记本后，即可通过对话或文献综述模式提炼整个文献集的主题、方法与空白。所有摘要都应与原始 PDF 核对。",
      },
      {
        question: "Better Memory 是正式的系统综述工具吗？",
        answer:
          "不是。它支持 AI 辅助文献综述与主题综合，但不支持预注册系统综述协议、双盲筛选流程或 Meta 分析。适合用于前期梳理和起草，而非替代正式系统综述方法。",
      },
      {
        question: "支持从 Zotero 或 DOI 导入论文吗？",
        answer:
          "支持。除直接上传 PDF 外，Better Memory 还支持通过 DOI、BibTeX、Zotero 和 Mendeley 将论文导入科研笔记本。",
      },
      {
        question: "可以和我的整份文献清单对话吗？",
        answer:
          "可以。笔记本对话会基于你添加的论文作答，非常适合在正式综述前比较方法、查找观点分歧并检查文献集是否齐全。",
      },
    ],
    ctaLabel: "创建科研笔记本",
    conversionPromise: "导入你的文献清单，几分钟内运行首次文献综述综合。",
    navLabel: "AI 文献综述指南",
    relatedLinks: [
      {
        label: "AI 文献综述",
        description: "了解跨论文提炼主题与研究空白的产品功能。",
      },
      {
        label: "导入论文",
        description: "从 DOI、BibTeX、Zotero 和 Mendeley 快速导入文献库。",
      },
      {
        label: "科研工具汇总",
        description: "浏览完整的科研工作流工具中心。",
      },
    ],
  },
  "/compare": {
    title: "Better Memory 与主流 AI 科研和学习工具全面对比",
    description:
      "横向对比 Better Memory 与 NotebookLM（Gemini Notebook）、Elicit、Consensus、SciSpace、ChatPDF、Humata、STORM、Quizlet 及 Perplexity。",
    h1: "Better Memory 与其他 AI 科研和学习工具如何对比",
    h1Accent: "其他 AI 科研和学习工具",
    intro:
      "下面每一篇对比都将 Better Memory 与一款同类工具并排拆解，包含功能对照表、适合选择对方工具的场景，以及我们核查过的公开参考页面链接。你可以直接按实际任务对号入座：学习自有课程资料、撰写学术文献综述、与几份 PDF 对话，或是从全网检索答案。",
    sections: [
      {
        h2: "不同任务适合哪类工具？",
        paragraphs: [
          "这些工具的真实重合度其实远没有宣传中那么高。先明确你的核心任务，再点开对应工具的详细对比。",
        ],
        bullets: [
          "基于自己的 PDF、课件和笔记学习：Better Memory、Gemini Notebook（原 NotebookLM）、Quizlet",
          "检索与筛选学术论文：Better Memory、Elicit、Consensus、SciSpace",
          "针对少数几份文档快速问答：ChatPDF、Humata、Better Memory",
          "从开放互联网获取带引用的即时答案：Perplexity",
          "基于网页来源起草维基百科风格主题综述：STORM",
        ],
      },
      {
        h2: "Better Memory 专为哪些场景而建",
        paragraphs: [
          "Better Memory 将你的资料留在笔记本中，并基于它们给出带引用的回答。在同一个笔记本里，你还可以检索学术数据库、通过 DOI 或 BibTeX 导入论文、运行带有清晰筛选计数的文献综述，并将同一批资料转化为闪卡、测验、带反馈的书面问答题、思维导图、报告和音频概览。",
          "它不是专业文献管理软件、大型系统综述平台或通用网页搜索引擎。在每篇对比中，我们都会坦诚说明哪些场景下选择其他工具更合适。",
        ],
      },
    ],
    faqs: [
      {
        question: "哪些 AI 工具只基于我自己的资料作答？",
        answer:
          "笔记本类工具（如 Better Memory 与原 NotebookLM 现 Gemini Notebook）以及文档对话工具（如 ChatPDF、Humata）都基于你上传的文件作答并给出引用。Perplexity 和 STORM 主要基于全网网页作答，而 Elicit、Consensus 和 SciSpace 主要依托各自的学术论文索引。",
      },
      {
        question: "哪款 AI 工具最适合做文献综述？",
        answer:
          "如果是大规模筛选的正式系统综述，Elicit 功能最完整；如果只想快速查证学术共识，Consensus 速度最快；而如果你是学生或研究者，希望在同一个笔记本里兼顾自有 PDF、论文检索、筛选计数、证据表、规范引文综述以及更亲民的价格，Better Memory 更合适。",
      },
      {
        question: "这些对比如何保证准确与客观？",
        answer:
          "每篇对比页面底部都列出了我们核查过的竞品公开页面链接及核查日期。我们只陈述公开页面明确说明的内容；未能核实的特性或价格会如实注明或留白。各家方案经常调整，购买前请以对方官网为准。",
      },
      {
        question: "Better Memory 可以免费试用吗？",
        answer:
          "可以。免费版包含笔记本、单笔记本来源额度以及每日生成配额，无需信用卡；Pro 方案可进一步提高限额。",
      },
    ],
    ctaLabel: "免费试用 Better Memory",
    conversionPromise: "用你自己的 PDF、论文和课堂笔记免费体验 Better Memory。",
    navLabel: "产品对比",
    relatedLinks: [
      {
        label: "Better Memory 对比 NotebookLM",
        description:
          "对比 Better Memory 与 Google 的 Gemini Notebook（原 NotebookLM）：来源、学习工具、科研与定价。",
      },
      {
        label: "Better Memory 对比 Elicit",
        description: "对比论文检索、筛选、数据提取、引文格式及自有 PDF 学习体验。",
      },
      {
        label: "Better Memory 对比 Consensus",
        description: "对比证据问答、文献综述、自有 PDF、引文与学习工具。",
      },
      {
        label: "Better Memory 对比 ChatPDF",
        description: "对比 PDF 对话、引用、闪卡、论文检索与文献综述能力。",
      },
      {
        label: "Better Memory 对比 SciSpace",
        description: "对比论文检索、文献综述、PDF 对话、引文、积分制与定价。",
      },
      {
        label: "Better Memory 对比 Humata",
        description: "对比文档对话、引用、团队权限、学习工具与按页计费模式。",
      },
      {
        label: "Better Memory 对比 STORM",
        description: "对比 AI 研究报告生成、来源范围、引文控制与学习延伸。",
      },
      {
        label: "Better Memory 对比 Quizlet",
        description: "对比 AI 闪卡、模拟测验、间隔重复、免费限额与自有 PDF 学习。",
      },
      {
        label: "Better Memory 对比 Perplexity",
        description: "对比带引用的全网问答、深度研究、自有文件、学术论文与学习工具。",
      },
    ],
  },
};
