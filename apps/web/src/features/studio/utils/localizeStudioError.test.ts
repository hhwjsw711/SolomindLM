import { ConvexError } from "convex/values";
import { describe, expect, it } from "vitest";
import { localizeStudioError } from "./localizeStudioError";

describe("localizeStudioError", () => {
  it("preserves English error text in en locale", () => {
    expect(localizeStudioError("Custom error detail", "en", "Fallback")).toBe(
      "Custom error detail"
    );
    expect(localizeStudioError({ message: "Object message" }, "en", "Fallback")).toBe(
      "Object message"
    );
  });

  it("localizes structured ConvexErrors and known studio failure patterns in zh-CN", () => {
    const endpointErr = new ConvexError({
      code: "BAD_REQUEST",
      message:
        "Please select at least one source. Content generation uses only your selected sources.",
    });
    expect(localizeStudioError(endpointErr, "zh-CN", "兜底错误")).toBe(
      "请至少选择一个来源。内容生成仅基于你选中的来源。"
    );

    expect(localizeStudioError("Request timed out after 60s", "zh-CN", "兜底错误")).toBe(
      "生成超时，请重试。"
    );
    expect(localizeStudioError("ElevenLabs TTS synthesis failed", "zh-CN", "兜底错误")).toBe(
      "音频合成服务暂时不可用，请稍后重试。"
    );
    expect(localizeStudioError("No completed documents found", "zh-CN", "兜底错误")).toBe(
      "无法从所选来源中提取足够的内容。"
    );
  });

  it("preserves already-Chinese messages and falls back instead of leaking unknown raw English errors in zh-CN", () => {
    expect(localizeStudioError("自定义中文失败提示", "zh-CN", "兜底错误")).toBe(
      "自定义中文失败提示"
    );
    expect(
      localizeStudioError("Unhandled TypeError: cannot read property foo", "zh-CN", "兜底错误")
    ).toBe("兜底错误");
  });
});
