import { describe, expect, it } from "vitest";
import {
  GETTING_STARTED_GUIDE,
  GETTING_STARTED_GUIDE_TITLE,
  GETTING_STARTED_GUIDE_TITLE_ZH,
  GETTING_STARTED_GUIDE_ZH,
  localizeBuiltInGuideContent,
  localizeBuiltInGuideTitle,
} from "./gettingStartedGuide";

describe("gettingStartedGuide localization", () => {
  it("provides a complete Chinese guide within showcase source length bounds", () => {
    expect(GETTING_STARTED_GUIDE_ZH.length).toBeGreaterThanOrEqual(500);
    expect(GETTING_STARTED_GUIDE_ZH.length).toBeLessThanOrEqual(20_000);
    expect(GETTING_STARTED_GUIDE_ZH).toContain("# Better Memory 快速入门指南");
    expect(GETTING_STARTED_GUIDE_ZH).toContain("## 1. 创建笔记本");
    expect(GETTING_STARTED_GUIDE_ZH).toContain("## 5. 分享笔记本");
  });

  it("localizes only the unmodified built-in guide in zh-CN mode", () => {
    expect(localizeBuiltInGuideContent(GETTING_STARTED_GUIDE, "zh-CN")).toBe(
      GETTING_STARTED_GUIDE_ZH
    );
    expect(localizeBuiltInGuideContent(GETTING_STARTED_GUIDE, "en")).toBe(GETTING_STARTED_GUIDE);
    expect(localizeBuiltInGuideContent("# Custom user note", "zh-CN")).toBe("# Custom user note");
  });

  it("localizes the built-in Getting Started title in zh-CN mode", () => {
    expect(localizeBuiltInGuideTitle(GETTING_STARTED_GUIDE_TITLE, "zh-CN")).toBe(
      GETTING_STARTED_GUIDE_TITLE_ZH
    );
    expect(localizeBuiltInGuideTitle(GETTING_STARTED_GUIDE_TITLE, "en")).toBe(
      GETTING_STARTED_GUIDE_TITLE
    );
    expect(localizeBuiltInGuideTitle("My Research Notebook", "zh-CN")).toBe("My Research Notebook");
  });
});
