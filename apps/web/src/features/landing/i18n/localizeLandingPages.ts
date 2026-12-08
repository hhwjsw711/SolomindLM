import type { UiLocale } from "@/shared/i18n/locales";
import { formatSeoDate } from "@/shared/seo/seoDates";
import type { ClusterHubPageConfig } from "../clusterHubPages";
import type { Crumb } from "../components/content/Breadcrumbs";
import type { FAQItem } from "../constants";
import type { IntentLandingPageConfig } from "../intentLandingPages";
import type { SeoContentPageConfig } from "../seoContentPages";
import { CLUSTER_HUB_PAGES_ZH } from "./clusterHubPagesZh";
import { COMPETITOR_COMPARE_PAGES_ZH } from "./competitorComparePagesZh";
import { INTENT_LANDING_PAGES_ZH } from "./intentLandingPagesZh";
import { SEO_CONTENT_PAGES_ZH } from "./seoContentPagesZh";

export type ClusterHubPageTranslation = {
  title: string;
  description: string;
  h1: string;
  h1Accent?: string;
  subheadline: string;
  summaryBullets: string[];
  sections: Array<{ title: string; description: string }>;
  guideLinks: Array<{ label: string; description: string }>;
  faqs: FAQItem[];
  ctaLabel: string;
  conversionPromise: string;
};

export type IntentLandingPageTranslation = {
  title: string;
  description: string;
  h1: string;
  h1Accent?: string;
  cardBlurb: string;
  subheadline: string;
  conversionPromise: string;
  proofBullets: string[];
  sourceToOutput: { source: string; output: string };
  heroCrossLink?: { label: string; description: string; linkLabel: string };
  faqs: FAQItem[];
  ctaLabel: string;
  navLabel: string;
};

export type SeoContentPageTranslation = {
  title: string;
  description: string;
  h1: string;
  h1Accent?: string;
  intro: string;
  quickAnswer?: {
    chooseSolomindlm: string;
    chooseCompetitor?: string;
  };
  comparisonTable?: Array<{
    topic: string;
    solomindlm: string;
    competitor: string;
  }>;
  sections: Array<{
    h2: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  sources?: Array<{ label: string }>;
  faqs: FAQItem[];
  ctaLabel: string;
  conversionPromise: string;
  navLabel: string;
  relatedLinks: Array<{ label: string; description: string }>;
};

const CRUMB_ZH: Record<string, string> = {
  Home: "首页",
  Students: "学生",
  Research: "科研",
  Compare: "对比",
  Guides: "指南",
  Pricing: "定价",
  "Free tools": "免费工具",
};

/** Format YYYY-MM-DD in UTC for the active UI locale. */
export function formatLocalizedSeoDate(isoDate: string, locale: UiLocale): string {
  if (locale !== "zh-CN") {
    return formatSeoDate(isoDate);
  }
  // Validate via formatSeoDate so invalid dates still fail loudly.
  formatSeoDate(isoDate);
  const date = new Date(`${isoDate}T00:00:00Z`);
  return date.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Localize static parent labels in a breadcrumb trail while preserving already-localized page names. */
export function localizeBreadcrumbs(crumbs: Crumb[], locale: UiLocale): Crumb[] {
  if (locale !== "zh-CN") return crumbs;
  return crumbs.map((crumb) => ({
    ...crumb,
    name: CRUMB_ZH[crumb.name] ?? crumb.name,
  }));
}

export function localizeClusterHubPage(
  page: ClusterHubPageConfig,
  locale: UiLocale
): ClusterHubPageConfig {
  if (locale !== "zh-CN") return page;
  const zh = CLUSTER_HUB_PAGES_ZH[page.path];
  if (!zh) return page;

  return {
    ...page,
    title: zh.title,
    description: zh.description,
    h1: zh.h1,
    h1Accent: zh.h1Accent,
    subheadline: zh.subheadline,
    summaryBullets: zh.summaryBullets,
    sections: page.sections.map((section, index) => ({
      ...section,
      title: zh.sections[index]?.title ?? section.title,
      description: zh.sections[index]?.description ?? section.description,
    })),
    guideLinks: page.guideLinks.map((link, index) => ({
      ...link,
      label: zh.guideLinks[index]?.label ?? link.label,
      description: zh.guideLinks[index]?.description ?? link.description,
    })),
    faqs: zh.faqs,
    ctaLabel: zh.ctaLabel,
    conversionPromise: zh.conversionPromise,
  };
}

export function localizeIntentLandingPage(
  page: IntentLandingPageConfig,
  locale: UiLocale
): IntentLandingPageConfig {
  if (locale !== "zh-CN") return page;
  const zh = INTENT_LANDING_PAGES_ZH[page.path];
  if (!zh) return page;

  return {
    ...page,
    title: zh.title,
    description: zh.description,
    h1: zh.h1,
    h1Accent: zh.h1Accent,
    cardBlurb: zh.cardBlurb,
    subheadline: zh.subheadline,
    conversionPromise: zh.conversionPromise,
    proofBullets: zh.proofBullets,
    sourceToOutput: zh.sourceToOutput,
    heroCrossLink:
      page.heroCrossLink && zh.heroCrossLink
        ? {
            ...page.heroCrossLink,
            ...zh.heroCrossLink,
          }
        : page.heroCrossLink,
    faqs: zh.faqs,
    ctaLabel: zh.ctaLabel,
    navLabel: zh.navLabel,
  };
}

const ALL_SEO_CONTENT_ZH: Record<string, SeoContentPageTranslation> = {
  ...SEO_CONTENT_PAGES_ZH,
  ...COMPETITOR_COMPARE_PAGES_ZH,
};

export function localizeSeoContentPage(
  page: SeoContentPageConfig,
  locale: UiLocale
): SeoContentPageConfig {
  if (locale !== "zh-CN") return page;
  const zh = ALL_SEO_CONTENT_ZH[page.path];
  if (!zh) return page;

  return {
    ...page,
    title: zh.title,
    description: zh.description,
    h1: zh.h1,
    h1Accent: zh.h1Accent,
    intro: zh.intro,
    quickAnswer: zh.quickAnswer ?? page.quickAnswer,
    comparisonTable: zh.comparisonTable ?? page.comparisonTable,
    sections: zh.sections,
    sources: page.sources?.map((source, index) => ({
      ...source,
      label: zh.sources?.[index]?.label ?? source.label,
    })),
    faqs: zh.faqs,
    ctaLabel: zh.ctaLabel,
    conversionPromise: zh.conversionPromise,
    navLabel: zh.navLabel,
    relatedLinks: page.relatedLinks.map((link, index) => ({
      ...link,
      label: zh.relatedLinks[index]?.label ?? link.label,
      description: zh.relatedLinks[index]?.description ?? link.description,
    })),
  };
}
