import { FREE_FEATURE_LIMITS, PRO_FEATURE_LIMITS } from "@convex/_lib/errors";
import { describe, expect, it } from "vitest";
import { getLocalizedAudiences, getLocalizedPlans } from "./landingHomeContentI18n";

describe("landingHomeContentI18n", () => {
  it("keeps zh-CN Free and Pro plan features aligned with live feature limits", () => {
    const enPlans = getLocalizedPlans("en");
    const zhPlans = getLocalizedPlans("zh-CN");

    const enFree = enPlans.find((p) => p.id === "free");
    const zhFree = zhPlans.find((p) => p.id === "free");
    const enPro = enPlans.find((p) => p.id === "pro");
    const zhPro = zhPlans.find((p) => p.id === "pro");

    expect(zhFree?.features).toHaveLength(enFree?.features.length ?? 0);
    expect(zhPro?.features).toHaveLength(enPro?.features.length ?? 0);

    // Free tier must never falsely promise unlimited usage in Chinese.
    for (const feature of zhFree?.features ?? []) {
      expect(feature).not.toContain("无限");
    }

    const zhFreeText = (zhFree?.features ?? []).join("\n");
    expect(zhFreeText).toContain(String(FREE_FEATURE_LIMITS.chat?.rate));
    expect(zhFreeText).toContain(String(FREE_FEATURE_LIMITS.flashcard?.rate));
    expect(zhFreeText).toContain(String(FREE_FEATURE_LIMITS.audio?.rate));

    const zhProText = (zhPro?.features ?? []).join("\n");
    expect(zhProText).toContain(String(PRO_FEATURE_LIMITS.chat.rate));
    expect(zhProText).toContain(String(PRO_FEATURE_LIMITS.audio.rate));
    expect(zhProText).toContain(String(PRO_FEATURE_LIMITS.deepResearch.rate));
  });

  it("matches all 4 audience tabs' output counts and icons between en and zh-CN", () => {
    const enAudiences = getLocalizedAudiences("en");
    const zhAudiences = getLocalizedAudiences("zh-CN");

    expect(zhAudiences).toHaveLength(enAudiences.length);
    for (let i = 0; i < enAudiences.length; i++) {
      expect(zhAudiences[i]?.id).toBe(enAudiences[i]?.id);
      expect(zhAudiences[i]?.notebook.outputs).toHaveLength(
        enAudiences[i]?.notebook.outputs.length ?? 0
      );
      expect(zhAudiences[i]?.notebook.outputs.map((o) => o.icon)).toEqual(
        enAudiences[i]?.notebook.outputs.map((o) => o.icon)
      );
    }
  });
});
