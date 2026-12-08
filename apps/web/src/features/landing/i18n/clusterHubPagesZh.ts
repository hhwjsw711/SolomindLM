import type { ClusterHubPageTranslation } from "./localizeLandingPages";

export const CLUSTER_HUB_PAGES_ZH: Record<string, ClusterHubPageTranslation> = {
  "/students": {
    title: "面向学生的 AI 学习工具 — 免费使用 | Better Memory",
    description:
      "面向大学生的 AI 学习工具：上传 PDF 和课程讲义，基于你的课程资料生成闪卡、测验、思维导图、音频概览和学习报告。",
    h1: "围绕你的课程资料打造的 AI 学习工具",
    h1Accent: "你的课程资料",
    subheadline:
      "Better Memory 是一款面向学生的免费 AI 学习工具——将讲义、PDF 和音视频资料汇总到同一个笔记本中，一键转化为可审阅、可编辑的闪卡、测验、报告与多种学习素材。",
    summaryBullets: [
      "支持上传 PDF、课件幻灯片、音频、视频字幕、Google Drive 文件或直接粘贴文本",
      "可发现网页和新闻文章，与上传资料一同放入笔记本",
      "基于所选来源生成闪卡、测验、思维导图、音频概览、报告、信息图、简答论述题和表格",
      "通过只读协作链接或复制分支链接与同学共享笔记本",
    ],
    sections: [
      {
        title: "导入你的学习资料",
        description:
          "先把课程内容添加到笔记本中——上传文件、发现相关文章，或与学习小组共享同一个笔记本。",
      },
      {
        title: "生成各类学习素材",
        description:
          "使用工作室工具，基于你勾选的来源起草学习内容。考前使用前请务必逐项核对并编辑。",
      },
    ],
    guideLinks: [
      {
        label: "带反馈的书面问答练习",
        description: "基于课程资料练习简答题与论述题，并获得评分反馈——与单选题测验互补。",
      },
      {
        label: "如何用 AI 高效学习 PDF 资料",
        description: "手把手教你把阅读材料和课件转化为闪卡、测验、思维导图与学习指南。",
      },
      {
        label: "Better Memory 对比 NotebookLM",
        description: "客观对比两款基于来源的学习工具——产出形式、定价与适用课程场景一目了然。",
      },
    ],
    faqs: [
      {
        question: "Better Memory 提供哪些学习工具？",
        answer:
          "你可以上传和发现学习来源，再基于笔记本中的资料生成闪卡、单选题测验、带反馈的书面问答题、思维导图、音频概览、报告与学习指南、信息图和表格。",
      },
      {
        question: "生成学习材料前必须先上传来源吗？",
        answer:
          "是的。工作室工具均基于你添加到笔记本中的来源运行——包括上传文件、发现的文章或粘贴的文本。每次生成都可以自由勾选要包含的来源。",
      },
      {
        question: "测验工具和书面问答题有什么区别？",
        answer:
          "测验工具仅生成单选题练习；书面问答题则生成简答题和论述题，并对你提交的作答内容给出针对性反馈。",
      },
      {
        question: "学生可以免费使用吗？",
        answer:
          "可以。免费版包含多个笔记本、单笔记本来源上限以及每日 AI 生成额度；Pro 方案可大幅提升限额。具体配额请查看定价页。",
      },
    ],
    ctaLabel: "免费创建账号",
    conversionPromise: "免费注册账号，上传首批课程资料，几分钟内生成你的学习素材。",
  },
  "/research": {
    title: "AI 科研与文献综述工具 | Better Memory",
    description:
      "面向科研人员的 AI 工具：学术论文检索、文献对话、文献综述筛选与综合、引文格式化以及深度研究报告草稿。",
    h1: "专为你的论文打造的 AI 科研与文献综述工具",
    h1Accent: "专为你的论文",
    subheadline:
      "在科研笔记本中汇集论文，跨文献提问，完成筛选与综述，并按规范格式化引文——同时由你牢牢把控严谨性与核验。",
    summaryBullets: [
      "按年份、引用数、开放获取与学科领域筛选学术文献",
      "支持通过 DOI、BibTeX、RIS、Zotero、Mendeley 或手动录入导入论文",
      "支持论文对话、文献综述模式，以及结合网页与笔记本来源的深度研究报告草稿",
      "内置 APA、MLA、Chicago、IEEE、Vancouver 等 12 种引文格式",
    ],
    sections: [
      {
        title: "构建你的文献清单",
        description: "通过学术检索发现新论文，或从文献管理软件和 DOI 查询快速导入。",
      },
      {
        title: "分析、综述与写作",
        description: "通过文献对话、文献综述、深度研究与引文格式化，高效推进你的文献集合。",
      },
    ],
    guideLinks: [
      {
        label: "如何用 AI 完成文献综述",
        description: "从构建论文集、跨文献对话，到运行文献综述模式与格式化引文的完整流程。",
      },
      {
        label: "Better Memory 对比 NotebookLM",
        description: "在选择科研笔记本工具前，全面对比学术导入、文献综述与研究产出能力。",
      },
    ],
    faqs: [
      {
        question: "Better Memory 提供哪些科研工具？",
        answer:
          "你可以检索和导入学术论文、与来源对话、运行包含筛选与综合的文献综述模式、生成结合网页与笔记本来源的深度研究报告草稿，并使用 12 种规范格式排版引文。",
      },
      {
        question: "文献综述模式能替代正式的系统综述工具吗？",
        answer:
          "不能。它可以辅助完成笔记本内论文的筛选、排序与主题综合，但不能替代预注册的系统综述方案或穷尽式检索流程。",
      },
      {
        question: "支持哪些引文格式？",
        answer:
          "支持 12 种常见格式，包括 APA、MLA、Chicago、AMA、ACS、IEEE、Vancouver 和 Harvard。可在文献综述、报告和引用弹窗中直接使用，提交前请对照官方手册核验。",
      },
      {
        question: "可以不查原 PDF 直接信任 AI 回答吗？",
        answer:
          "不可以。对话、文献综述和深度研究的结果均属于草稿。在提交正式论文或报告前，请务必在原始文献中核实引文、论断与出处。",
      },
    ],
    ctaLabel: "免费创建账号",
    conversionPromise: "免费开始——导入首批论文，体验文献对话、文献综述与引文工具。",
  },
};
