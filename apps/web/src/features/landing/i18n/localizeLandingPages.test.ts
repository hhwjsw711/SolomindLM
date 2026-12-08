import { describe, expect, it } from "vitest";
import { CLUSTER_HUB_PAGES } from "../clusterHubPages";
import { INTENT_LANDING_PAGES } from "../intentLandingPages";
import { SEO_CONTENT_PAGES } from "../seoContentPages";
import {
  formatLocalizedSeoDate,
  localizeBreadcrumbs,
  localizeClusterHubPage,
  localizeIntentLandingPage,
  localizeSeoContentPage,
} from "./localizeLandingPages";

describe("localizeLandingPages", () => {
  it("returns original English configs when locale is en", () => {
    for (const page of CLUSTER_HUB_PAGES) {
      expect(localizeClusterHubPage(page, "en")).toBe(page);
    }
    for (const page of INTENT_LANDING_PAGES) {
      expect(localizeIntentLandingPage(page, "en")).toBe(page);
    }
    for (const page of SEO_CONTENT_PAGES) {
      expect(localizeSeoContentPage(page, "en")).toBe(page);
    }
  });

  it("localizes every cluster hub page to zh-CN with valid h1Accent and matching structure", () => {
    for (const page of CLUSTER_HUB_PAGES) {
      const zh = localizeClusterHubPage(page, "zh-CN");
      expect(zh.h1).not.toBe(page.h1);
      if (zh.h1Accent) {
        expect(zh.h1).toContain(zh.h1Accent);
      }
      expect(zh.sections).toHaveLength(page.sections.length);
      expect(zh.guideLinks).toHaveLength(page.guideLinks.length);
      expect(zh.faqs).toHaveLength(page.faqs.length);
      expect(zh.summaryBullets).toHaveLength(page.summaryBullets.length);
    }
  });

  it("localizes every intent landing page to zh-CN with valid h1Accent and matching structure", () => {
    for (const page of INTENT_LANDING_PAGES) {
      const zh = localizeIntentLandingPage(page, "zh-CN");
      expect(zh.h1).not.toBe(page.h1);
      expect(zh.navLabel).not.toBe(page.navLabel);
      if (zh.h1Accent) {
        expect(zh.h1).toContain(zh.h1Accent);
      }
      expect(zh.proofBullets).toHaveLength(page.proofBullets.length);
      expect(zh.faqs).toHaveLength(page.faqs.length);
      if (page.heroCrossLink) {
        expect(zh.heroCrossLink?.path).toBe(page.heroCrossLink.path);
        expect(zh.heroCrossLink?.label).not.toBe(page.heroCrossLink.label);
      }
    }
  });

  it("localizes every SEO content and competitor compare page to zh-CN", () => {
    for (const page of SEO_CONTENT_PAGES) {
      const zh = localizeSeoContentPage(page, "zh-CN");
      expect(zh.h1).not.toBe(page.h1);
      if (zh.h1Accent) {
        expect(zh.h1).toContain(zh.h1Accent);
      }
      expect(zh.sections).toHaveLength(page.sections.length);
      expect(zh.faqs).toHaveLength(page.faqs.length);
      expect(zh.relatedLinks).toHaveLength(page.relatedLinks.length);
      if (page.comparisonTable) {
        expect(zh.comparisonTable).toHaveLength(page.comparisonTable.length);
      }
      if (page.sources) {
        expect(zh.sources).toHaveLength(page.sources.length);
        zh.sources?.forEach((s, idx) => {
          expect(s.url).toBe(page.sources?.[idx]?.url);
        });
      }
    }
  });

  it("localizes static breadcrumb labels and SEO dates in zh-CN", () => {
    const crumbs = localizeBreadcrumbs(
      [
        { name: "Home", path: "/" },
        { name: "Compare", path: "/compare" },
        { name: "Better Memory 对比 Elicit", path: "/compare/better-memory-vs-elicit" },
      ],
      "zh-CN"
    );
    expect(crumbs.map((c) => c.name)).toEqual(["首页", "对比", "Better Memory 对比 Elicit"]);
    expect(formatLocalizedSeoDate("2026-10-07", "en")).toBe("October 7, 2026");
    expect(formatLocalizedSeoDate("2026-10-07", "zh-CN")).toBe("2026年10月7日");
  });
});
