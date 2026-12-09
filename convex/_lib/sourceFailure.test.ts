import { describe, expect, it } from "vitest";
import {
  localizeSourceFailureText,
  sourceFailureMessage,
  UserFacingSourceError,
} from "./sourceFailure";

describe("sourceFailureMessage", () => {
  it("uses the message written for the user when there is one", () => {
    const error = new UserFacingSourceError("We couldn't read the PDF at this link.", "OCR failed");
    expect(sourceFailureMessage(error, "unknown")).toBe("We couldn't read the PDF at this link.");
  });

  it.each(["rate_limit", "llm_timeout"] as const)("asks for a retry later on %s", (type) => {
    expect(sourceFailureMessage(new Error("HTTP 429"), type)).toMatch(/try again/i);
  });

  it("asks for a retry when a wrapped failure was a rate limit", () => {
    const error = new UserFacingSourceError(
      "We couldn't read the PDF at this link.",
      "PDF OCR failed: mistral HTTP 429: rate limited"
    );
    expect(sourceFailureMessage(error, "rate_limit")).toMatch(/try again/i);
  });

  it("never shows internal error text", () => {
    const message = sourceFailureMessage(
      new Error('mistral HTTP 401: {"detail":"Invalid API Key"}'),
      "unknown"
    );
    expect(message).not.toMatch(/mistral|401|API Key/i);
  });

  it("localizes busy, generic, and known UserFacingSourceError messages for zh-CN", () => {
    expect(sourceFailureMessage(new Error("HTTP 429"), "rate_limit", "zh-CN")).toContain(
      "服务暂时繁忙"
    );
    expect(sourceFailureMessage(new Error("boom"), "unknown", "zh-CN")).toBe(
      "处理此资料时发生错误。"
    );

    const pdfErr = new UserFacingSourceError(
      "We couldn't read the PDF at this link. If it needs a sign-in or blocks downloads, download it and upload the file instead.",
      "OCR failed"
    );
    expect(sourceFailureMessage(pdfErr, "unknown", "zh-CN")).toContain("无法读取此链接中的 PDF");
  });

  it("round-trips OCR page-cap and quota notices between en and zh-CN", () => {
    const enNotice =
      "Only the first 30 pages of this file were read (the Free plan limit per file). Split longer files into chapters, or upgrade to Pro to read up to 200 pages per file.";
    const zhNotice = localizeSourceFailureText(enNotice, "zh-CN");
    expect(zhNotice).toContain("前 30 页");
    expect(zhNotice).toContain("200 页");
    expect(localizeSourceFailureText(zhNotice, "en")).toBe(enNotice);

    const enQuota =
      "You've used your 100 pages of PDF, slide, and image reading for this month. It resets next month. Upgrade to Pro for 1500 pages a month.";
    const zhQuota = localizeSourceFailureText(enQuota, "zh-CN");
    expect(zhQuota).toContain("100 页");
    expect(zhQuota).toContain("1500 页");
    expect(localizeSourceFailureText(zhQuota, "en")).toBe(enQuota);
  });
});
