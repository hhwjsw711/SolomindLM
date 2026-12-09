import type { UiLocale } from "@/shared/i18n/locales";
import { CLUSTER_HUB_PAGES } from "./clusterHubPages";
import type { FAQItem } from "./constants";
import { localizeClusterHubPage, localizeIntentLandingPage } from "./i18n/localizeLandingPages";
import { INTENT_LANDING_PAGES } from "./intentLandingPages";

type FaqCategoryId = "getting-started" | "students" | "researchers" | "billing" | "privacy-trust";

export type RegisteredFaq = FAQItem & {
  category: FaqCategoryId;
  learnMorePath?: string;
  learnMoreLabel?: string;
};

export type FaqCategory = {
  id: FaqCategoryId;
  title: string;
  description: string;
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started",
    title: "Getting started",
    description: "Accounts, notebooks, sources, and how Better Memory fits your workflow.",
  },
  {
    id: "students",
    title: "Students & study tools",
    description: "Flashcards, quizzes, audio, mind maps, and other Studio outputs.",
  },
  {
    id: "researchers",
    title: "Researchers",
    description: "Paper discovery, imports, citations, literature review, and deep research.",
  },
  {
    id: "billing",
    title: "Billing & plans",
    description: "Free vs Pro, notebook limits, and daily generation caps.",
  },
  {
    id: "privacy-trust",
    title: "Privacy & trust",
    description: "Data use, AI accuracy, and when to verify outputs yourself.",
  },
];

/** Cross-cutting FAQs shown on the homepage and categorized on /faq. */
const CORE_GENERAL_FAQS: RegisteredFaq[] = [
  {
    category: "privacy-trust",
    question: "How accurate is the AI-generated content?",
    answer:
      "Generated content is based on the sources you add, but it should still be reviewed against the original material before you rely on it for studying or research.",
  },
  {
    category: "getting-started",
    question: "What languages are supported?",
    answer:
      "Set an output language and generated study materials, reports, and chat responses come back in the language you pick—English, Spanish, French, German, Portuguese, Arabic, Hindi, Chinese (Simplified), Japanese, Korean, and several more. Your source material can be in any language.",
  },
  {
    category: "students",
    question: "What can I do with generated study materials?",
    answer:
      "You can create study outputs like flashcards, quizzes, mind maps, and audio overviews from your sources, then review them inside Better Memory.",
    learnMorePath: "/students",
    learnMoreLabel: "Explore student study tools",
  },
  {
    category: "privacy-trust",
    question: "How is my data used and protected?",
    answer:
      "Your content is used to run the product you see—search, chat, and generation—and is handled as described in our Privacy Policy. We use trusted infrastructure and AI providers as subprocessors; we don't sell your personal information. The policy also covers analytics and email-based sign-in.",
    learnMorePath: "/privacy",
    learnMoreLabel: "Read privacy policy",
  },
  {
    category: "billing",
    question: "Is there a limit on how much I can upload?",
    answer:
      "The free plan includes 5 notebooks per account with up to 20 sources per notebook. Pro plans offer 200 notebooks per account with up to 200 sources per notebook. Each plan also includes daily limits on AI-generated content. Check our pricing page for details.",
    learnMorePath: "/pricing",
    learnMoreLabel: "See pricing",
  },
  {
    category: "students",
    question: "What makes Better Memory different from Quizlet or Anki?",
    answer:
      "Better Memory starts from your PDFs, videos, articles, and notes, then helps generate study materials from that source content instead of requiring you to create everything manually.",
  },
  {
    category: "getting-started",
    question: "How long does it take to generate study materials?",
    answer:
      "Processing time depends on the source length, file type, and the output you choose to generate.",
  },
];

/** Question text for the curated homepage FAQ subset (order preserved). */
const HOMEPAGE_FAQ_QUESTIONS: string[] = [
  "How accurate is the AI-generated content?",
  "What languages are supported?",
  "What can I do with generated study materials?",
  "How is my data used and protected?",
  "Is there a limit on how much I can upload?",
  "What makes Better Memory different from Quizlet or Anki?",
  "How long does it take to generate study materials?",
  "Do I need to upload sources before generating study materials?",
  "Is literature review mode a systematic review tool?",
  "Is there a free plan for students?",
];

const HUB_FAQ_CATEGORY: Record<string, FaqCategoryId> = {
  "/students": "getting-started",
  "/research": "researchers",
};

function hubFaqCategory(hubPath: string, question: string): FaqCategoryId {
  if (hubPath === "/students") {
    if (question === "Is there a free plan for students?") return "billing";
    if (question === "How is the Quiz tool different from Written Questions?") return "students";
  }
  if (hubPath === "/research") {
    if (question === "Should I trust AI answers without checking the PDFs?") return "privacy-trust";
  }
  return HUB_FAQ_CATEGORY[hubPath] ?? "getting-started";
}

function hubLearnMoreLabel(hubPath: string): string {
  if (hubPath === "/students") return "Explore student study tools";
  if (hubPath === "/research") return "Explore research tools";
  return "Learn more";
}

function collectRegisteredFaqs(): RegisteredFaq[] {
  const byQuestion = new Map<string, RegisteredFaq>();

  const upsert = (faq: RegisteredFaq, options?: { overrideLearnMore?: boolean }) => {
    const existing = byQuestion.get(faq.question);
    if (!existing) {
      byQuestion.set(faq.question, faq);
      return;
    }

    const learnMore =
      options?.overrideLearnMore && faq.learnMorePath
        ? { learnMorePath: faq.learnMorePath, learnMoreLabel: faq.learnMoreLabel }
        : {
            learnMorePath: existing.learnMorePath ?? faq.learnMorePath,
            learnMoreLabel: existing.learnMoreLabel ?? faq.learnMoreLabel,
          };

    byQuestion.set(faq.question, {
      ...existing,
      category: existing.category,
      ...learnMore,
    });
  };

  for (const faq of CORE_GENERAL_FAQS) {
    upsert(faq);
  }

  for (const hub of CLUSTER_HUB_PAGES) {
    for (const faq of hub.faqs) {
      upsert(
        {
          ...faq,
          category: hubFaqCategory(hub.path, faq.question),
          learnMorePath: hub.path,
          learnMoreLabel: hubLearnMoreLabel(hub.path),
        },
        { overrideLearnMore: true }
      );
    }
  }

  for (const page of INTENT_LANDING_PAGES) {
    const category: FaqCategoryId = page.cluster === "students" ? "students" : "researchers";
    for (const faq of page.faqs) {
      upsert(
        {
          ...faq,
          category,
          learnMorePath: page.path,
          learnMoreLabel: `See ${page.navLabel}`,
        },
        { overrideLearnMore: true }
      );
    }
  }

  return [...byQuestion.values()];
}

function sortFaqsForCategory(faqs: RegisteredFaq[], locale: UiLocale = "en"): RegisteredFaq[] {
  return faqs.toSorted((a, b) =>
    a.question.localeCompare(b.question, locale === "zh-CN" ? "zh-CN" : undefined)
  );
}

/** The billing & plans questions, as the /faq page lists them (the /pricing page repeats them). */
export function getBillingFaqs(): FAQItem[] {
  return sortFaqsForCategory(
    collectRegisteredFaqs().filter((faq) => faq.category === "billing")
  ).map((faq) => ({ question: faq.question, answer: faq.answer }));
}

/** All unique FAQs grouped for the /faq page. */
export function getFaqCategoriesWithItems(): Array<FaqCategory & { faqs: RegisteredFaq[] }> {
  const allFaqs = collectRegisteredFaqs();
  return FAQ_CATEGORIES.map((category) => ({
    ...category,
    faqs: sortFaqsForCategory(allFaqs.filter((faq) => faq.category === category.id)),
  })).filter((category) => category.faqs.length > 0);
}

/** Flat list of all unique FAQs (for SEO structured data on /faq). */
export function getAllFaqs(): FAQItem[] {
  return collectRegisteredFaqs().map(({ question, answer }) => ({ question, answer }));
}

/** Curated subset for the homepage FAQ section (~10 items). */
export function getHomepageFaqs(): FAQItem[] {
  const byQuestion = new Map(collectRegisteredFaqs().map((faq) => [faq.question, faq]));

  return HOMEPAGE_FAQ_QUESTIONS.flatMap((question) => {
    const faq = byQuestion.get(question);
    return faq ? [{ question: faq.question, answer: faq.answer }] : [];
  });
}

/** @deprecated Import from faqRegistry — kept as alias for gradual migration. */
export const LANDING_FAQS: FAQItem[] = getHomepageFaqs();

const FAQ_CATEGORIES_ZH: Record<FaqCategoryId, { title: string; description: string }> = {
  "getting-started": {
    title: "快速上手",
    description: "关于账号、笔记本、资料来源，以及如何将 Better Memory 融入日常学习与研究。",
  },
  students: {
    title: "学生与学习工具",
    description: "闪卡、测验、音频概览、思维导图等 Studio 学习成果的常见疑问。",
  },
  researchers: {
    title: "科研人员",
    description: "学术论文检索、文献导入、引文格式、文献综述与深度研究相关说明。",
  },
  billing: {
    title: "计费与套餐",
    description: "免费版与 Pro 专业版的区别、笔记本数量上限及每日生成额度。",
  },
  "privacy-trust": {
    title: "隐私与可信度",
    description: "数据如何处理与保护、AI 回答准确度，以及何时需要核对原文。",
  },
};

const CORE_GENERAL_FAQS_ZH: Record<
  string,
  { question: string; answer: string; learnMoreLabel?: string }
> = {
  "How accurate is the AI-generated content?": {
    question: "AI 生成的内容准确吗？",
    answer:
      "生成的内容基于你添加的原始资料，但在用于正式备考或学术研究之前，仍建议对照原文核实关键细节。",
  },
  "What languages are supported?": {
    question: "支持哪些语言？",
    answer:
      "Better Memory 界面支持中英文切换，且可独立设置 AI 输出语言——包括简体中文、英语、西班牙语、法语、德语、葡萄牙语、阿拉伯语、印地语、日语、韩语等十余种语言。你上传的原始资料可以是任意语言。",
  },
  "What can I do with generated study materials?": {
    question: "生成的学习材料可以用来做什么？",
    answer:
      "你可以基于自己的来源一键生成闪卡、测验、思维导图和音频概览等学习材料，并直接在 Better Memory 内进行交互式复习。",
    learnMoreLabel: "探索学生学习工具",
  },
  "How is my data used and protected?": {
    question: "我的数据会如何被使用和保护？",
    answer:
      "你的内容仅用于提供你所使用的搜索、对话与生成功能，并严格按照隐私政策处理。我们依托可信的基础设施与 AI 服务子处理方，绝不出售你的个人信息。",
    learnMoreLabel: "阅读隐私政策",
  },
  "Is there a limit on how much I can upload?": {
    question: "可以上传多少资料？有上限吗？",
    answer:
      "免费版包含最多 5 个笔记本，每个笔记本最多 20 个来源；Pro 专业版支持最多 200 个笔记本，每个笔记本最多 200 个来源。各方案均包含每日 AI 生成额度，具体可查看定价页面。",
    learnMoreLabel: "查看定价方案",
  },
  "What makes Better Memory different from Quizlet or Anki?": {
    question: "Better Memory 和 Quizlet 或 Anki 有什么区别？",
    answer:
      "Better Memory 直接从你的 PDF、视频、文章和课堂笔记出发，自动生成基于原文的学习材料，无需像传统闪卡软件那样全部手动录题。",
  },
  "How long does it take to generate study materials?": {
    question: "生成学习材料通常需要多久？",
    answer: "处理时间取决于来源篇幅、文件类型以及你选择生成的成果类型，通常在几秒到一分钟内完成。",
  },
};

function collectLocalizedRegisteredFaqs(locale: UiLocale): RegisteredFaq[] {
  if (locale !== "zh-CN") return collectRegisteredFaqs();

  const byKey = new Map<string, RegisteredFaq>();

  const upsert = (key: string, faq: RegisteredFaq, options?: { overrideLearnMore?: boolean }) => {
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, faq);
      return;
    }
    const learnMore =
      options?.overrideLearnMore && faq.learnMorePath
        ? { learnMorePath: faq.learnMorePath, learnMoreLabel: faq.learnMoreLabel }
        : {
            learnMorePath: existing.learnMorePath ?? faq.learnMorePath,
            learnMoreLabel: existing.learnMoreLabel ?? faq.learnMoreLabel,
          };
    byKey.set(key, {
      ...existing,
      category: existing.category,
      ...learnMore,
    });
  };

  for (const faq of CORE_GENERAL_FAQS) {
    const zh = CORE_GENERAL_FAQS_ZH[faq.question];
    upsert(faq.question, {
      ...faq,
      question: zh?.question ?? faq.question,
      answer: zh?.answer ?? faq.answer,
      learnMoreLabel: zh?.learnMoreLabel ?? faq.learnMoreLabel,
    });
  }

  for (const hub of CLUSTER_HUB_PAGES) {
    const localizedHub = localizeClusterHubPage(hub, "zh-CN");
    const hubLinkLabel =
      hub.path === "/students"
        ? "探索学生学习工具"
        : hub.path === "/research"
          ? "探索科研工具"
          : "了解更多";
    hub.faqs.forEach((enFaq, index) => {
      const zhFaq = localizedHub.faqs[index] ?? enFaq;
      upsert(
        enFaq.question,
        {
          question: zhFaq.question,
          answer: zhFaq.answer,
          category: hubFaqCategory(hub.path, enFaq.question),
          learnMorePath: hub.path,
          learnMoreLabel: hubLinkLabel,
        },
        { overrideLearnMore: true }
      );
    });
  }

  for (const page of INTENT_LANDING_PAGES) {
    const localizedPage = localizeIntentLandingPage(page, "zh-CN");
    const category: FaqCategoryId = page.cluster === "students" ? "students" : "researchers";
    page.faqs.forEach((enFaq, index) => {
      const zhFaq = localizedPage.faqs[index] ?? enFaq;
      upsert(
        enFaq.question,
        {
          question: zhFaq.question,
          answer: zhFaq.answer,
          category,
          learnMorePath: page.path,
          learnMoreLabel: `查看「${localizedPage.navLabel}」`,
        },
        { overrideLearnMore: true }
      );
    });
  }

  return [...byKey.values()];
}

export function getLocalizedBillingFaqs(locale: UiLocale): FAQItem[] {
  if (locale !== "zh-CN") return getBillingFaqs();
  return sortFaqsForCategory(
    collectLocalizedRegisteredFaqs("zh-CN").filter((faq) => faq.category === "billing"),
    "zh-CN"
  ).map((faq) => ({ question: faq.question, answer: faq.answer }));
}

export function getLocalizedFaqCategoriesWithItems(
  locale: UiLocale
): Array<FaqCategory & { faqs: RegisteredFaq[] }> {
  if (locale !== "zh-CN") return getFaqCategoriesWithItems();
  const allFaqs = collectLocalizedRegisteredFaqs("zh-CN");
  return FAQ_CATEGORIES.map((category) => ({
    ...category,
    title: FAQ_CATEGORIES_ZH[category.id].title,
    description: FAQ_CATEGORIES_ZH[category.id].description,
    faqs: sortFaqsForCategory(
      allFaqs.filter((faq) => faq.category === category.id),
      "zh-CN"
    ),
  })).filter((category) => category.faqs.length > 0);
}

export function getLocalizedHomepageFaqs(locale: UiLocale): FAQItem[] {
  if (locale !== "zh-CN") return getHomepageFaqs();
  const enFaqs = collectRegisteredFaqs();
  const zhFaqs = collectLocalizedRegisteredFaqs("zh-CN");
  const zhByEnQuestion = new Map<string, FAQItem>();
  enFaqs.forEach((enFaq, index) => {
    const zhFaq = zhFaqs[index];
    if (zhFaq) {
      zhByEnQuestion.set(enFaq.question, { question: zhFaq.question, answer: zhFaq.answer });
    }
  });
  return HOMEPAGE_FAQ_QUESTIONS.flatMap((question) => {
    const item = zhByEnQuestion.get(question);
    return item ? [item] : [];
  });
}
