import { describe, expect, it } from "vitest";
import {
  localizeActivityDetail,
  localizeGroundingIssue,
  localizeGroundingMessage,
  localizeResearchSourceType,
  localizeRetrievalBadge,
} from "./localizeAgentActivity";

describe("localizeAgentActivity", () => {
  it("localizes backend chat activity status details in zh-CN while preserving English", () => {
    expect(localizeActivityDetail("Generating response...", "en")).toBe("Generating response...");
    expect(localizeActivityDetail("Generating response...", "zh-CN")).toBe("正在生成回答…");
    expect(localizeActivityDetail("Planning searches…", "zh-CN")).toBe("正在规划检索…");
    expect(localizeActivityDetail("Searching your materials…", "zh-CN")).toBe("正在检索你的资料…");
    expect(localizeActivityDetail("Running approved research…", "zh-CN")).toBe(
      "正在执行已批准的研究…"
    );
  });

  it("localizes grounding messages and confidence levels in zh-CN", () => {
    expect(
      localizeGroundingMessage(
        "Note: Automated check suggests the answer may be only loosely aligned with cited passages",
        "zh-CN"
      )
    ).toBe("提示：自动核查显示，该回答与所引用段落的对应程度可能较弱");
    expect(
      localizeGroundingMessage(
        "Note: This response may not be fully grounded in your documents",
        "zh-CN"
      )
    ).toBe("提示：该回答可能未完全基于你的文档内容");
    expect(localizeGroundingMessage("Response confidence: low", "zh-CN")).toBe("回答置信度：较低");
    expect(localizeGroundingMessage("Response confidence: high", "zh-CN")).toBe("回答置信度：较高");
  });

  it("localizes grounding issues including dynamic interpolations in zh-CN", () => {
    expect(localizeGroundingIssue("Low confidence in source coverage", "zh-CN")).toBe(
      "来源覆盖度置信度较低"
    );
    expect(localizeGroundingIssue("No citations found in response", "zh-CN")).toBe(
      "回答中未找到引用标注"
    );
    expect(localizeGroundingIssue("Invalid citation [5] - only 3 sources provided", "zh-CN")).toBe(
      "无效引用 [5] —— 仅提供了 3 个来源"
    );
    expect(
      localizeGroundingIssue('Response contains uncertain language: "probably"', "zh-CN")
    ).toBe("回答包含不确定表述：“probably”");
    expect(localizeGroundingIssue("Note: Only 2 of 6 sources cited", "zh-CN")).toBe(
      "提示：6 个来源中仅引用了 2 个"
    );
    expect(
      localizeGroundingIssue(
        "Response may not be grounded in cited sources (similarity: 0.42, threshold: 0.65)",
        "zh-CN"
      )
    ).toBe("回答可能未充分基于所引用来源（相似度：0.42，阈值：0.65）");
  });

  it("localizes generic research source types while keeping proper names intact", () => {
    expect(localizeResearchSourceType("web", "zh-CN")).toBe("网页");
    expect(localizeResearchSourceType("academic", "zh-CN")).toBe("学术");
    expect(localizeResearchSourceType("notebook", "zh-CN")).toBe("笔记本");
    expect(localizeResearchSourceType("PubMed", "zh-CN")).toBe("PubMed");
    expect(localizeResearchSourceType("arXiv", "zh-CN")).toBe("arXiv");
  });

  it("localizes WEB and TEXT badges in zh-CN while keeping file format badges intact", () => {
    expect(localizeRetrievalBadge("WEB", "zh-CN")).toBe("网页");
    expect(localizeRetrievalBadge("TEXT", "zh-CN")).toBe("文本");
    expect(localizeRetrievalBadge("PDF", "zh-CN")).toBe("PDF");
    expect(localizeRetrievalBadge("WEB", "en")).toBe("WEB");
  });
});
