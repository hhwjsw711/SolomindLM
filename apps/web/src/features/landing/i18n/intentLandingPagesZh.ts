import { PRO_FEATURE_LIMITS } from "@convex/_lib/errors";
import type { IntentLandingPageTranslation } from "./localizeLandingPages";

export const INTENT_LANDING_PAGES_ZH: Record<string, IntentLandingPageTranslation> = {
  "/students/upload-sources": {
    title: "上传学习资料 | Better Memory",
    description:
      "将 PDF、Word 文档、幻灯片、图片、音频、视频字幕、Google Drive 文件或粘贴的文本添加到笔记本，一站式管理全部课程资料。",
    h1: "将所有学习资料集中上传到同一处",
    h1Accent: "集中上传到同一处",
    cardBlurb: "支持 PDF、课件、音频、YouTube、Drive 或粘贴文本。",
    subheadline:
      "把讲义、阅读材料和多媒体内容汇总到笔记本中，让你随时围绕自己的资料检索、对话并生成学习素材。",
    conversionPromise: "免费注册账号，几分钟内即可上传首批资料——无需绑定信用卡。",
    proofBullets: [
      "支持 PDF、Word、PowerPoint、图片和音频文件",
      "支持导入 YouTube、TikTok、Instagram 和 X 的视频字幕",
      "支持连接 Google Drive 或直接粘贴文本",
      "通过笔记本和文件夹清晰整理学习资料",
    ],
    sourceToOutput: {
      source: "一整个文件夹的课程 PDF 和一段 YouTube 课程回顾视频",
      output: "随时可检索、可对话、可生成闪卡和测验的结构化来源",
    },
    faqs: [
      {
        question: "支持上传哪些文件类型？",
        answer:
          "支持上传 PDF、Word 文档、PowerPoint 课件、图片和音频文件。你也可以直接粘贴纯文本，或从支持的视频与社交平台导入字幕内容。",
      },
      {
        question: "可以从 Google Drive 导入文件吗？",
        answer: "可以。连接 Google Drive 后，无需先下载到本地即可直接将文件导入笔记本。",
      },
      {
        question: "可以添加多少个来源？有上限吗？",
        answer:
          "免费账号包含一定数量的笔记本与单笔记本来源上限；Pro 方案会大幅提高上限。当前具体配额请查看定价页。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "上传资料",
  },
  "/students/discover-sources": {
    title: "发现学习用的网页资料 | Better Memory",
    description:
      "查找网页和新闻文章并添加到笔记本。支持全网或财经频道检索，每次最多可导入 20 条结果。",
    h1: "为你的笔记本发现网页与新闻资料",
    h1Accent: "为你的笔记本",
    cardBlurb: "查找网页与新闻文章，与上传资料放在一起学习。",
    subheadline:
      "检索网页或新闻频道，先预览再挑选相关页面加入笔记本，用于阅读、对话和生成学习素材。",
    conversionPromise: "免费注册账号，发起资料发现检索并将网页与上传资料统一保存。",
    proofBullets: [
      "支持检索综合网页或新闻频道",
      "内置财经频道，适合商业与金融主题",
      "加入笔记本前可先预览内容",
      "单次检索最多返回 20 条结果",
    ],
    sourceToOutput: {
      source: "在新闻频道中搜索气候政策相关主题",
      output: "最多 20 篇已导入文章，随时用于总结或出题",
    },
    faqs: [
      {
        question: "一次最多可以导入多少条搜索结果？",
        answer: "每次发现检索最多返回 20 条结果，你可以自由勾选需要的条目加入笔记本。",
      },
      {
        question: "什么是财经频道？",
        answer: "财经频道聚焦商业与市场新闻来源，非常适合经济学和金融学相关课程。",
      },
      {
        question: "发现并导入的网页会变成完整来源吗？",
        answer:
          "是的。选中的结果会作为完整来源加入笔记本，与本地上传文件一样支持阅读、检索、对话和工作室生成。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "发现资料",
  },
  "/students/share-notebooks": {
    title: "与同学共享笔记本 | Better Memory",
    description:
      "通过协作链接让他人查看笔记本，或通过分支链接让他人复制一份独立副本；随时可撤销访问权限。",
    h1: "与同学或学习小组共享笔记本",
    h1Accent: "学习小组",
    cardBlurb: "发给同学一个链接，即可查看或复制你的笔记本。",
    subheadline:
      "发送只读链接方便他人浏览，或分享分支链接让同学复制一份属于自己的版本。访问权限完全由你掌控，随时可撤销。",
    conversionPromise: "免费注册，创建笔记本并生成你的第一个分享链接。",
    proofBullets: [
      "协作查看链接，让他人浏览你的笔记本",
      "分支复制链接，让他人获得可独立编辑的副本",
      "项目或课程结束后可随时撤销分享",
      "访问者可查看你已添加的来源和学习内容",
    ],
    sourceToOutput: {
      source: "整理好课程阅读和笔记的共享笔记本",
      output: "同学点开即可查看或复制到自己账号的分享链接",
    },
    faqs: [
      {
        question: "协作链接和分支链接有什么区别？",
        answer:
          "协作链接允许他人查看你的笔记本；分支链接会在对方账号中创建一份独立副本，对方可自由编辑而不会修改你的原笔记本。",
      },
      {
        question: "以后可以停止分享吗？",
        answer: "可以。你可以随时撤销分享链接，撤销后原链接将立即失效。",
      },
      {
        question: "接收链接的人需要自己的账号吗？",
        answer:
          "查看共享笔记本通常需要登录账号；复制分支则必须登录，以便将副本保存到对方自己的工作区。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "共享笔记本",
  },
  "/students/ai-flashcards": {
    title: "PDF 转 AI 闪卡 — 免费在线生成 | Better Memory",
    description:
      "免费在线将 PDF 转为 AI 闪卡：上传阅读材料，基于原文档生成闪卡草稿、自由编辑，并在笔记本内用间隔重复高效记忆。",
    h1: "几分钟内把你的 PDF 变成 AI 闪卡",
    h1Accent: "你的 PDF",
    cardBlurb: "基于自己的 PDF 进行间隔重复记忆。",
    subheadline:
      "上传 PDF 或课堂笔记，在线生成闪卡草稿并审阅编辑，直接在笔记本中使用间隔重复复习。",
    conversionPromise: "免费创建账号，上传一份 PDF，在线生成你的第一套闪卡。",
    proofBullets: [
      "基于笔记本中的 PDF 和其他来源生成闪卡",
      "免费起步——在线上传、生成并复习",
      "复习前可逐张审阅和编辑卡片内容",
      "内置支持间隔重复的学习视图",
    ],
    sourceToOutput: {
      source: "一章教材 PDF 与配套课程课件",
      output: "包含正反面问答的闪卡草稿卡组",
    },
    heroCrossLink: {
      label: "试试免费的 PDF 转闪卡工具",
      description: "无需注册账号：直接从 PDF 生成闪卡，并导出到 Anki 或 Quizlet。",
      linkLabel: "免费 PDF 转闪卡工具",
    },
    faqs: [
      {
        question: "可以免费从 PDF 生成 AI 闪卡吗？",
        answer:
          "可以。Better Memory 提供免费方案，支持上传 PDF、生成闪卡草稿并在线学习；付费方案会提升笔记本和生成限额。",
      },
      {
        question: "如何在线将 PDF 生成闪卡？",
        answer:
          "创建笔记本后上传 PDF，勾选该来源并运行闪卡工具，Better Memory 会依据文档内容起草卡片，供你编辑后再复习。",
      },
      {
        question: "生成后可以编辑卡片吗？",
        answer: "可以。生成的卡组会以草稿形式打开，你可以修改表述、删除卡片或补充自己的卡片。",
      },
      {
        question: "闪卡内容是否紧扣我上传的资料？",
        answer: "是的。生成过程基于你在笔记本中勾选的来源，内容紧贴你的课程资料而非泛泛而谈。",
      },
      {
        question: "这和其他 AI 闪卡工具有什么不同？",
        answer:
          "Better Memory 将闪卡与测验、思维导图、音频概览和对话整合在同一个笔记本里，共用同一批 PDF，无需在不同工具间反复导入。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "AI 闪卡",
  },
  "/students/ai-quizzes": {
    title: "AI 单选题测验 | Better Memory",
    description:
      "基于你的来源创建单选题测验。支持自定义题量、难度和考查重点。如需简答和论述题练习，请使用书面问答题工具。",
    h1: "基于你的学习资料生成单选题测验",
    h1Accent: "你的学习资料",
    cardBlurb: "每道单选题都附带解析，自测查漏补缺。",
    subheadline:
      "按需配置题量、难度和考查范围，快速生成单选题练习。如要备考简答或论述题，请改用「书面问答题」。",
    heroCrossLink: {
      label: "在准备论述题或简答题考试？",
      description:
        "「书面问答题」会根据你的资料生成简答与论述题，并对你提交的作答给出 AI 批改反馈——不同于单选题。",
      linkLabel: "带反馈的书面问答题",
    },
    conversionPromise: "免费开始，为你的下一份课程阅读快速生成模拟测验。",
    proofBullets: [
      "专注单选题练习",
      "可自定义题量、难度和考查重点",
      "严格基于笔记本中所选来源出题",
      "与专注简答/论述题的「书面问答题」工具各司其职",
    ],
    sourceToOutput: {
      source: "单元笔记与一节教材内容",
      output: "附带参考答案与解析的单选题自测卷",
    },
    faqs: [
      {
        question: "测验工具支持简答题或论述题吗？",
        answer:
          "不支持。测验工具仅生成单选题练习；如需带批改反馈的简答和论述题练习，请在工作室中使用「书面问答题」。",
      },
      {
        question: "可以控制测验的难度吗？",
        answer: "可以。你可以设置题目难度、题目数量，还可以指定想重点考查的知识点。",
      },
      {
        question: "使用测验结果前需要核对答案吗？",
        answer: "是的。尤其是重要考试前，请对照原始教材核实题目与解析，避免个别表述偏差。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "AI 测验",
  },
  "/students/ai-audio-overview": {
    title: "AI 音频概览学习工具 | Better Memory",
    description:
      "随时收听基于你资料生成的 AI 语音概览。支持深度探讨、简报、批判点评与辩论四种风格，并可调整时长和聚焦主题。",
    h1: "随时随地收听的 AI 音频概览",
    h1Accent: "随时随地收听",
    cardBlurb: "把你的学习资料变成随身可听的语音回顾。",
    subheadline: "基于笔记本来源生成语音讲解，可自由选择呈现风格、时长与聚焦方向。",
    conversionPromise: "免费注册账号，为你的下一组课程讲义生成音频概览。",
    proofBullets: [
      "支持深度探讨、简报、批判点评和辩论四种风格",
      "可调节时长与聚焦主题",
      "基于笔记本内的真实来源生成",
      "生成后直接在浏览器中随时播放",
    ],
    sourceToOutput: {
      source: "两篇阅读文章和一份课堂笔记",
      output: "通勤或散步时也能收听的语音概览",
    },
    faqs: [
      {
        question: "有哪些音频风格可选？",
        answer: "你可以按复习需要选择深度探讨、简报、批判点评或辩论风格的音频概览。",
      },
      {
        question: "可以控制音频概览的长度吗？",
        answer: "可以。通过时长和聚焦主题设置，你可以调整语音讲解的详略程度。",
      },
      {
        question: "音频内容是基于我上传的资料生成的吗？",
        answer: "是的。音频概览只依据你在笔记本中勾选的来源生成，紧扣你的学习内容。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "音频概览",
  },
  "/students/ai-mind-maps": {
    title: "基于资料生成 AI 思维导图 | Better Memory",
    description:
      "从上传的资料自动构建可视化思维导图，一眼看清阅读材料和讲义中各个概念之间的脉络关联。",
    h1: "基于你的资料生成可视化思维导图",
    h1Accent: "可视化思维导图",
    cardBlurb: "一眼看清整章核心概念之间的脉络联系。",
    subheadline: "将笔记本材料中的概念与关系整理为交互式导图，方便展开探索并随时微调。",
    conversionPromise: "免费注册，为你的第一份章节或讲义生成思维导图。",
    proofBullets: [
      "基于所选来源自动生成层级化视觉导图",
      "可交互式展开分支、梳理概念关系",
      "适合把握跨篇阅读材料的整体知识脉络",
      "支持在笔记本内直接编辑与完善导图",
    ],
    sourceToOutput: {
      source: "内容密集的一章教材",
      output: "脉络清晰的核心概念分支思维导图",
    },
    faqs: [
      {
        question: "思维导图可以使用哪些来源？",
        answer: "可使用你添加到笔记本中的文档、字幕和文本等各类来源。",
      },
      {
        question: "生成后还能编辑思维导图吗？",
        answer: "可以。生成后可以在思维导图编辑器中自由调整节点和结构。",
      },
      {
        question: "它能替代自己记笔记吗？",
        answer: "它是高效的辅助工具，帮你快速看清知识结构；关键细节仍建议对照原资料核实。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "思维导图",
  },
  "/students/ai-reports": {
    title: "AI 报告与学习指南 | Better Memory",
    description:
      "基于你的来源生成学习指南、摘要、简报、概念解析或自定义报告，内容严格立足所选资料。",
    h1: "基于你的资料生成报告与学习指南",
    h1Accent: "报告与学习指南",
    cardBlurb: "层次清晰的学习指南、摘要与主题简报。",
    subheadline: "在学习指南、摘要、简报、概念解析或自定义模板中任选其一，基于所选来源快速成稿。",
    conversionPromise: "免费创建账号，基于课程阅读起草你的第一份学习指南。",
    proofBullets: [
      "支持学习指南、摘要、简报、概念解析与自定义五种类型",
      "仅基于你在笔记本中勾选的来源生成",
      "成稿可自由编辑，方便进一步打磨与分享",
      "非常适合考前复习提纲和章节梳理",
    ],
    sourceToOutput: {
      source: "某一考试单元的全部课程阅读材料",
      output: "分章节、划重点的结构化学习指南草稿",
    },
    faqs: [
      {
        question: "可以生成哪些类型的报告？",
        answer: "包括学习指南、摘要、简报、概念解析，以及按你自定义要求生成的结构化报告。",
      },
      {
        question: "报告是否只引用我自己的来源？",
        answer: "生成过程立足于你勾选的笔记本来源，但提交正式作业前仍建议核实事实与措辞。",
      },
      {
        question: "可以自定义生成提示词吗？",
        answer: "可以。选择自定义报告类型即可说明你期望的篇幅结构或切入角度。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "学习报告",
  },
  "/students/ai-infographics": {
    title: "基于学习资料生成 AI 信息图 | Better Memory",
    description: "把你的学习资料变成一目了然的信息图，支持自定义视觉风格、横竖版式和信息详略程度。",
    h1: "把你的学习内容变成直观的信息图",
    h1Accent: "直观的信息图",
    cardBlurb: "一页看懂某个流程或主题的视觉总结。",
    subheadline: "将来源中的关键要点提炼为一页信息图，可按需设定风格、版式方向与细节丰富度。",
    conversionPromise: "升级 Pro，为你的下一个主题生成高颜值视觉总结。",
    proofBullets: [
      "基于笔记本来源自动生成视觉信息图",
      "支持风格、版式方向和细节程度设置",
      "适合复习海报、展示配图与快速回顾",
      "正式展示前建议对照原资料核验文字细节",
    ],
    sourceToOutput: {
      source: "两份课程 PDF 中讲解的核心流程",
      output: "提炼关键步骤的一页高清信息图",
    },
    faqs: [
      {
        question: "信息图支持哪些自定义选项？",
        answer: "你可以调整视觉风格、版式方向（竖版或横版）以及内容详略程度。",
      },
      {
        question: "信息图中的文字一定完全准确吗？",
        answer:
          "图片基于你的来源生成，但可能会有所简化或偶发标注偏差，用于正式作业或汇报前请对照原文核验。",
      },
      {
        question: "导出的是什么文件格式？",
        answer: "信息图以图片形式生成，可在笔记本中直接预览和下载。",
      },
      {
        question: "免费版包含信息图功能吗？",
        answer: `不包含。信息图属于 Pro 功能，每天最多可生成 ${PRO_FEATURE_LIMITS.infographic.rate} 张。免费版包含闪卡、测验、报告、思维导图和音频概览。`,
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "信息图",
  },
  "/students/ai-written-questions": {
    title: "带 AI 批改反馈的书面问答题 | Better Memory",
    description:
      "基于课程资料练习简答题与论述题，提交作答即可获得针对性反馈——专为非选择题考试打造。",
    h1: "带作答批改反馈的书面问答题",
    h1Accent: "作答批改反馈",
    cardBlurb: "简答与论述题练习，并获得针对性评分反馈。",
    subheadline:
      "基于来源生成简答与论述题，写下你的答案并提交，即可获得依据原文的 AI 反馈——不再局限单选题。",
    conversionPromise: "免费注册账号，用你的课程资料开始书面作答练习。",
    proofBullets: [
      "支持简答题和论述题两种题型",
      "提交作答后获得详细反馈与改进建议",
      "题目与评分标准均立足你选择的来源",
      "与专注单选题的测验工具清晰区分",
    ],
    sourceToOutput: {
      source: "历史单元的一手课程阅读资料",
      output: "论述题题目以及针对你作答内容的批改反馈",
    },
    faqs: [
      {
        question: "这和测验工具有什么区别？",
        answer: "书面问答题专注简答和论述作答并提供批改反馈；测验工具仅生成单选题练习。",
      },
      {
        question: "AI 反馈可以替代老师评分吗？",
        answer:
          "不能。它是一项高效的学习辅助工具，用来帮你发现知识盲区并打磨作答思路，而非最终成绩。",
      },
      {
        question: "可以选择题目的作答篇幅吗？",
        answer: "可以。在配置工具时可根据需要生成简答题或长篇论述题。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "书面问答题",
  },
  "/students/ai-spreadsheets": {
    title: "基于资料生成 AI 表格 | Better Memory",
    description:
      "将来源中的结构化信息自动提取到表格中，支持数据提取、横向对比、时间线、财务和自定义模式。",
    h1: "把你的资料整理成清晰的结构化表格",
    h1Accent: "结构化表格",
    cardBlurb: "把分散在多份资料里的数据汇总到一张表。",
    subheadline:
      "从阅读材料中提取结构化表格——支持对比表、时间线、财务表或自定义布局，便于分析与复习。",
    conversionPromise: "免费注册，从你的阅读资料中提取第一张数据表格。",
    proofBullets: [
      "支持数据提取、对比、时间线、财务与自定义五种模式",
      "行列内容均立足于所选来源",
      "告别从多份 PDF 中手动抄录数据的繁琐",
      "建议将提取数值与原文档逐项核对",
    ],
    sourceToOutput: {
      source: "分散在三份 PDF 里的案例研究与统计数据",
      output: "汇总各案例关键指标的横向对比表格",
    },
    faqs: [
      {
        question: "支持哪些表格模式？",
        answer: "可根据需要选择数据提取、对比、时间线、财务或自定义布局。",
      },
      {
        question: "提取出来的数字可以直接使用不用核对吗？",
        answer: "不可以。尤其是作业或考试场景下，请务必对照原始文档核验关键数值。",
      },
      {
        question: "生成的表格可以导出吗？",
        answer: "可以在笔记本内直接查看和编辑生成的表格，并按产品支持的格式导出。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "AI 表格",
  },
  "/research/academic-paper-discovery": {
    title: "学术论文发现与检索 | Better Memory",
    description:
      "按年份、引用数、开放获取与学科领域筛选学术文献，一键导入论文记录并按 DOI 和 OpenAlex 自动去重。",
    h1: "为你的科研笔记本发现学术论文",
    h1Accent: "你的科研笔记本",
    cardBlurb: "一站检索 OpenAlex、Semantic Scholar、arXiv 等数据库。",
    subheadline: "在学术频道中按年份、引用数、开放获取与学科筛选文献，一键导入并自动去重。",
    conversionPromise: "免费创建账号，检索学术文献并直接保存到科研笔记本。",
    proofBullets: [
      "专为科研打造的学术检索频道",
      "支持按年份、引用数、开放获取和学科领域筛选",
      "将结构化论文元数据一键导入笔记本",
      "基于 DOI 与 OpenAlex ID 自动去重",
    ],
    sourceToOutput: {
      source: "检索「Transformer 架构在生物学中的应用」相关论文",
      output: "可直接阅读、提问并引用的结构化论文记录",
    },
    faqs: [
      {
        question: "去重机制是如何工作的？",
        answer:
          "导入论文时，系统会自动识别相同的 DOI 或 OpenAlex ID 并去重，保持你的笔记本整洁有序。",
      },
      {
        question: "可以只筛选开放获取（Open Access）论文吗？",
        answer: "可以。在导入前可直接勾选开放获取筛选条件。",
      },
      {
        question: "论文发现功能能替代完整的系统综述检索吗？",
        answer:
          "不能。它能帮你高效发现和收集论文，但正式系统综述仍需要明确的检索协议和穷尽式检索策略。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "论文发现",
  },
  "/research/import-papers": {
    title: "导入科研论文 | Better Memory",
    description:
      "支持通过 DOI、BibTeX、RIS、Zotero、Mendeley 或手动录入导入论文，在科研笔记本中轻松构建文献清单。",
    h1: "通过 DOI、BibTeX 与文献管理软件导入论文",
    h1Accent: "文献管理软件",
    cardBlurb: "通过 DOI、BibTeX 或文献管理软件快速导入论文。",
    subheadline:
      "支持 DOI、BibTeX、RIS、Zotero、Mendeley 导入或手动录入元数据——在同一个笔记本里集中阅读与分析。",
    conversionPromise: "免费开始，通过 DOI 或题录文件导入你的第一批论文。",
    proofBullets: [
      "支持 DOI、BibTeX、RIS、Zotero 与 Mendeley 导入",
      "元数据不完整时支持手动录入补充",
      "导入后自动成为科研笔记本中的可用来源",
      "可与学术发现、文献对话工具无缝衔接",
    ],
    sourceToOutput: {
      source: "某个研究项目的 Zotero 导出题录文件",
      output: "附带完整元数据的笔记本论文来源列表",
    },
    faqs: [
      {
        question: "支持哪些导入方式和格式？",
        answer:
          "支持 DOI 查询、BibTeX、RIS、Zotero 和 Mendeley 导出文件导入，也支持手动录入文献信息。",
      },
      {
        question: "每篇导入的论文都必须有 PDF 吗？",
        answer:
          "不一定。仅导入元数据也可以先建立论文记录；有全文 PDF 时随时附加即可进行全文阅读与对话。",
      },
      {
        question: "可以把手动导入的论文和检索发现的论文混用吗？",
        answer: "可以。导入的论文、检索发现的论文和上传的 PDF 都会共存于同一个笔记本中。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "导入论文",
  },
  "/research/citation-styles": {
    title: "科研引文格式 | Better Memory",
    description:
      "支持 APA、MLA、Chicago、AMA、ACS、IEEE、Vancouver、Harvard 等 12 种引文格式，适用于文献综述、报告和一键引用弹窗。",
    h1: "12 种规范引文格式，助力科研写作输出",
    h1Accent: "12 种规范引文格式",
    cardBlurb: "内置 APA、MLA、Chicago 等 12 种常见格式一键排版。",
    subheadline:
      "在文献综述、研究报告和论文引用弹窗中直接应用 APA、MLA、Chicago、AMA、ACS、IEEE、Vancouver、Harvard 等格式，提交前核验即可。",
    conversionPromise: "免费创建账号，按你所在学科的规范快速格式化参考文献。",
    proofBullets: [
      "内置 12 种格式：APA、MLA、Chicago、AMA、ACS、IEEE、Vancouver、Harvard 等",
      "直接应用于文献综述与研究报告",
      "支持通过「引用论文」弹窗快速复制参考文献",
      "正式投稿前请务必对照官方格式手册核验",
    ],
    sourceToOutput: {
      source: "笔记本中已导入的一组期刊论文",
      output: "按指定规范自动排版好的参考文献条目",
    },
    faqs: [
      {
        question: "具体支持哪些引文格式？",
        answer:
          "支持 12 种常见学术格式，包括 APA、MLA、Chicago、AMA、ACS、IEEE、Vancouver 和 Harvard 等，完整列表可在应用内查看。",
      },
      {
        question: "在哪些地方可以使用引文格式化？",
        answer:
          "文献综述、研究报告输出以及笔记本内引用论文时的「引用论文」弹窗均支持一键切换格式。",
      },
      {
        question: "自动生成的引文格式一定 100% 准确吗？",
        answer:
          "不一定。自动排版可能会遇到特殊文献类型的边界情况，正式提交前请对照目标期刊或学校的格式指南逐条核对。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "引文格式",
  },
  "/research/ai-literature-review": {
    title: "AI 文献综述工具 — 免费生成 | Better Memory",
    description:
      "免费体验 AI 文献综述工具：导入论文、完成筛选与排序，并基于你的文献集合生成综述草稿。高效的科研助手，而非系统综述替代品。",
    h1: "面向你的论文集的 AI 文献综述工具",
    h1Accent: "你的论文集",
    cardBlurb: "围绕一组论文完成检索、筛选与主题综述。",
    subheadline: "导入论文、筛选并排序文献，再由 AI 基于你添加到笔记本的文档起草结构化文献综述。",
    conversionPromise: "免费注册，用你导入的论文运行 AI 文献综述生成器。",
    proofBullets: [
      "基于笔记本内全部所选文献运行 AI 文献综述模式",
      "提供筛选与相关性排序，优先聚焦核心论文",
      "生成梳理核心主题与研究空白的综述草稿",
      "内置 12 种引文格式自动排版参考文献",
      "作为科研辅助草稿，不替代正式系统综述方法学",
    ],
    sourceToOutput: {
      source: "聚焦某一细分研究问题的 20 篇论文",
      output: "提炼主题脉络与研究空白的结构化综述草稿",
    },
    heroCrossLink: {
      label: "需要绘制 PRISMA 流程图？",
      description:
        "输入各阶段文献数量即可绘制标准 PRISMA 2020 流程图，免费下载 SVG 或 PNG，无需注册。",
      linkLabel: "免费 PRISMA 流程图生成器",
    },
    faqs: [
      {
        question: "可以免费使用 AI 文献综述工具吗？",
        answer: `可以。免费版每 30 天包含 1 次基于已导入论文的文献综述，涵盖筛选与综述撰稿；Pro 方案提升至每天 ${PRO_FEATURE_LIMITS.literatureReview.rate} 次，并提供更高的笔记本与生成额度。`,
      },
      {
        question: "AI 文献综述生成器是如何工作的？",
        answer:
          "先将论文加入科研笔记本，再启动文献综述模式，系统会对论文集进行筛选、排序和主题综合。生成的综述属于草稿，请对照原始 PDF 核验。",
      },
      {
        question: "这是一个正式的系统综述工具吗？",
        answer:
          "不是。它能辅助文献筛选、排序与综合，但不能替代预注册的系统综述协议或穷尽式检索要求。",
      },
      {
        question: "文献综述会使用哪些来源？",
        answer: "它会基于你添加到该笔记本中的论文与文档运行，包括手动导入和检索发现的文献。",
      },
      {
        question: "可以直接引用综述生成的内容吗？",
        answer:
          "请将其视为初稿，务必亲自修改、对照原文核验每项论断，并严格遵守所在机构的学术诚信规范。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "文献综述",
  },
  "/research/chat-with-papers": {
    title: "与你的论文对话 | Better Memory",
    description:
      "跨多篇笔记本文献提问，获取附带出处的回答。面向科研精读的溯源式对话，但仍需对照原文核实细节。",
    h1: "在笔记本内跨论文深度对话",
    h1Accent: "跨论文深度对话",
    cardBlurb: "向你的论文提问，每条回答都附带来源引用。",
    subheadline: "围绕你的文献集合自由提问，每条回答都紧密关联你上传和导入的原始材料。",
    conversionPromise: "免费创建账号，开始与你的第一篇论文或文献清单对话。",
    proofBullets: [
      "在同一个笔记本内跨多篇文献联合提问",
      "回答紧密关联并标注所引用的原文材料",
      "非常适合论文精读、比对方法与做批注",
      "关键论断请始终对照原始 PDF 核实",
    ],
    sourceToOutput: {
      source: "撰写研讨课论文所需的 5 篇 PDF",
      output: "附带原文段落定位与出处的精准回答",
    },
    faqs: [
      {
        question: "对话只使用我笔记本里的来源吗？",
        answer:
          "默认情况下，对话仅基于你在该笔记本中勾选纳入上下文的来源作答，不会随意引用外部网页。",
      },
      {
        question: "面对很长的 PDF，对话会不会漏掉细节？",
        answer:
          "有可能。篇幅极长或信息密度极高的论文可能无法在单次检索中覆盖所有细节，关键处请直接打开原文档查阅。",
      },
      {
        question: "可以不核对原文就直接根据对话结果写引用吗？",
        answer: "不可以。在正式引用前，请务必在原始论文中确认原话、页码和上下文含义。",
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "论文对话",
  },
  "/research/deep-research": {
    title: "深度研究报告 | Better Memory",
    description:
      "运行多步骤深度研究流程，结合网页检索与你的笔记本来源，生成可审阅打磨的结构化研究报告草稿。",
    h1: "融合网页检索与你自有资料的深度研究",
    h1Accent: "你自有资料",
    cardBlurb: "结合全网检索与自有资料生成多步骤研究报告。",
    subheadline:
      "通过多步骤流程协同检索网页与你的笔记本来源，整理出结构完整、可编辑核验的研究报告草稿。",
    conversionPromise: "升级 Pro，结合你的笔记本与网页信息对复杂问题开展深度研究。",
    proofBullets: [
      "协同检索全网信息与你的笔记本来源",
      "自动汇总为结构清晰的多章节报告草稿",
      "将外部新发现与你已导入的论文有机结合",
      "对外分享或提交前可自由审阅和修改",
    ],
    sourceToOutput: {
      source: "一个研究问题加上笔记本中的 10 篇核心论文",
      output: "融合网页与自有文献上下文的多章节报告草稿",
    },
    faqs: [
      {
        question: "深度研究和普通对话有什么区别？",
        answer:
          "深度研究会执行更完整的多步骤研究流程——先规划子问题、开展多轮检索，再将发现整合为一份系统化的报告草稿，而非简短问答。",
      },
      {
        question: "深度研究会用到我笔记本里的来源吗？",
        answer: "会的。它可以将网页检索结果与你笔记本中已有的论文和文档结合分析。",
      },
      {
        question: "生成的报告可以直接发表吗？",
        answer: "不可以。请把它当作高质量初稿，在分享或提交前核实事实、引文出处与论述客观性。",
      },
      {
        question: "免费版可以使用深度研究吗？",
        answer: `不可以。深度研究属于 Pro 功能，每天最多可运行 ${PRO_FEATURE_LIMITS.deepResearch.rate} 次。免费版包含基于自有来源的溯源对话，以及每 30 天 1 次文献综述。`,
      },
    ],
    ctaLabel: "免费创建账号",
    navLabel: "深度研究",
  },
};
