import { beforeEach, describe, expect, test, vi } from "vitest";
import { uncachedLlmCall } from "../../_agents/_shared/cachedLlm";
import { generateTitleFromChunk } from "./titleGenerator";

vi.mock("../../_agents/_shared/cachedLlm", () => ({
  uncachedLlmCall: vi.fn(),
}));

vi.mock("../../_agents/_shared/llmGateway", () => ({
  chatViaGateway: () => true,
}));

describe("generateTitleFromChunk", () => {
  beforeEach(() => {
    vi.mocked(uncachedLlmCall).mockReset();
  });

  test("requests Chinese title when language is zh-CN and strips CJK quotes", async () => {
    vi.mocked(uncachedLlmCall).mockResolvedValue({
      content: "《间隔重复与主动回忆》",
    } as never);

    const title = await generateTitleFromChunk("间隔重复是一种学习方法", "zh-CN");
    expect(title).toBe("间隔重复与主动回忆");

    const call = vi.mocked(uncachedLlmCall).mock.calls[0]?.[0];
    expect(call?.messages[0]?.content).toContain("Chinese (Simplified)");
  });

  test("instructs matching content language when language is omitted", async () => {
    vi.mocked(uncachedLlmCall).mockResolvedValue({
      content: "Spaced Repetition Basics",
    } as never);

    const title = await generateTitleFromChunk("Spaced repetition overview");
    expect(title).toBe("Spaced Repetition Basics");

    const call = vi.mocked(uncachedLlmCall).mock.calls[0]?.[0];
    expect(call?.messages[0]?.content).toContain("same language as the content");
  });
});
